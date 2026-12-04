import { esc, renderEmptyState, renderErrorState, renderSkeleton } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t } from '../core/i18n.js';

/**
 * Render Pagination bar HTML.
 * @param {{ page: number, totalPages: number, totalElements?: number, size?: number }} meta
 * @returns {string}
 */
export function renderPagination(meta) {
  if (!meta || meta.totalPages <= 1) {
    return meta && typeof meta.totalElements === 'number'
      ? `<div class="table-footer"><span class="text-sm text-muted">${esc(t('common.totalRecords', { total: meta.totalElements }))}</span></div>`
      : '';
  }

  const { page = 0, totalPages = 1, totalElements = 0, size = 10 } = meta;
  const start = totalElements === 0 ? 0 : page * size + 1;
  const end = Math.min((page + 1) * size, totalElements);

  const pages = [];
  const maxVisible = 5;
  let from = Math.max(0, page - Math.floor(maxVisible / 2));
  let to = Math.min(totalPages - 1, from + maxVisible - 1);
  from = Math.max(0, to - maxVisible + 1);

  for (let i = from; i <= to; i += 1) {
    pages.push(i);
  }

  return `
    <div class="table-footer">
      <span class="text-sm text-muted">
        ${esc(t('common.showingRecords', { start, end, total: totalElements }))}
      </span>
      <nav class="pagination" aria-label="${esc(t('common.paginationAria'))}">
        <button
          type="button"
          class="page-btn"
          data-page="${page - 1}"
          ${page <= 0 ? 'disabled' : ''}
          aria-label="${esc(t('common.prevPage'))}"
        >
          ${icon('chevronLeft', 'icon-sm')}
        </button>
        ${pages
          .map(
            (p) => `
          <button
            type="button"
            class="page-btn ${p === page ? 'is-active' : ''}"
            data-page="${p}"
            ${p === page ? 'aria-current="page"' : ''}
          >
            ${p + 1}
          </button>
        `
          )
          .join('')}
        <button
          type="button"
          class="page-btn"
          data-page="${page + 1}"
          ${page >= totalPages - 1 ? 'disabled' : ''}
          aria-label="${esc(t('common.nextPage'))}"
        >
          ${icon('chevronRight', 'icon-sm')}
        </button>
      </nav>
    </div>
  `;
}

const paginationBindings = new WeakMap();

/**
 * Render Enterprise DataTable supporting Loading, Error, Empty, and Paginated data states.
 * Supports both:
 *  - renderDataTable(config) -> returns HTML string
 *  - renderDataTable(containerEl, config) -> renders directly into containerEl and binds pagination.onPageChange
 * @param {Element | object} targetOrConfig
 * @param {object} [maybeConfig]
 * @returns {string}
 */
export function renderDataTable(targetOrConfig = {}, maybeConfig) {
  const isElementMount = typeof Element !== 'undefined' && targetOrConfig instanceof Element;
  const containerEl = isElementMount ? targetOrConfig : null;
  const config = isElementMount ? maybeConfig || {} : targetOrConfig || {};

  const {
    columns = [],
    rows = [],
    loading = false,
    error = null,
    empty = {},
    emptyIconName = '',
    emptyTitle = '',
    emptyDescription = '',
    emptyCtaLabel = '',
    emptyCtaAction = '',
    pagination = null,
  } = config;

  const resolvedEmpty = {
    iconName: empty.iconName || emptyIconName || 'inbox',
    title: empty.title || emptyTitle || t('common.emptyTableTitle'),
    description: empty.description || emptyDescription || t('common.emptyTableDesc'),
    ctaLabel: empty.ctaLabel || emptyCtaLabel || '',
    ctaAction: empty.ctaAction || emptyCtaAction || '',
  };

  let html;
  if (loading) {
    html = renderSkeleton({ variant: 'table', count: 5 });
  } else if (error) {
    html = renderErrorState({ message: error, retryAction: 'table-retry' });
  } else if (!rows || rows.length === 0) {
    html = renderEmptyState(resolvedEmpty);
  } else {
    const alignClass = (align) =>
      align === 'right' ? 'table-cell-right' : align === 'center' ? 'table-cell-center' : '';

    html = `
      <div class="table-card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                ${columns
                  .map(
                    (col) =>
                      `<th class="${alignClass(col.align)}" scope="col">${esc(col.label)}</th>`
                  )
                  .join('')}
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (row) => `
                <tr>
                  ${columns
                    .map((col) => {
                      const cellContent =
                        typeof col.render === 'function' ? col.render(row) : esc(row[col.key] ?? '—');
                      return `<td class="${alignClass(col.align)}">${cellContent}</td>`;
                    })
                    .join('')}
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
        ${pagination ? renderPagination(pagination) : ''}
      </div>
    `;
  }

  if (containerEl) {
    const prevUnbind = paginationBindings.get(containerEl);
    if (typeof prevUnbind === 'function') {
      prevUnbind();
      paginationBindings.delete(containerEl);
    }
    containerEl.innerHTML = html;
    if (pagination && typeof pagination.onPageChange === 'function') {
      const unbind = bindTablePagination(containerEl, pagination.onPageChange);
      paginationBindings.set(containerEl, unbind);
    }
  }

  return html;
}

/**
 * Bind click delegation for pagination buttons inside a container.
 * @param {Element} container
 * @param {(nextPage: number) => void} onPageChange
 * @returns {() => void}
 */
export function bindTablePagination(container, onPageChange) {
  const listener = (event) => {
    const target = event.target instanceof Element ? event.target.closest('[data-page]') : null;
    if (!target || target.hasAttribute('disabled')) return;
    const nextPage = Number(target.getAttribute('data-page'));
    if (!Number.isNaN(nextPage) && nextPage >= 0) {
      onPageChange(nextPage);
    }
  };
  container.addEventListener('click', listener);
  return () => container.removeEventListener('click', listener);
}
