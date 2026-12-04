import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t } from '../core/i18n.js';

/**
 * Strip Vietnamese diacritics and lowercase for accent-insensitive suggestion matching.
 * @param {string} value
 * @returns {string}
 */
export function normalizeForSearch(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

/**
 * Render an accessible filter Combobox (type freely + pick from filtered suggestions).
 * @param {{
 *   id: string,
 *   name: string,
 *   label: string,
 *   placeholder?: string,
 *   value?: string,
 * }} options
 * @returns {string}
 */
export function renderCombobox({
  id,
  name,
  label,
  placeholder = '',
  value = '',
} = {}) {
  const hasValue = Boolean(String(value || '').trim());
  return `
    <div class="filter-field">
      <label for="${esc(id)}">${esc(label)}</label>
      <div class="combo-wrap" data-combo="${esc(name)}">
        <input
          type="text"
          id="${esc(id)}"
          name="${esc(name)}"
          class="form-control combo-input"
          value="${esc(value)}"
          placeholder="${esc(placeholder)}"
          autocomplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="false"
          aria-controls="${esc(id)}-listbox"
        />
        <button
          type="button"
          class="combo-clear"
          data-combo-clear
          aria-label="${esc(t('common.clearFilter'))}"
          title="${esc(t('common.clearFilter'))}"
          ${hasValue ? '' : 'hidden'}
        >
          ${icon('x', 'icon-sm')}
        </button>
        <button
          type="button"
          class="combo-chev-btn"
          data-combo-toggle
          tabindex="-1"
          aria-label="${esc(t('common.openOptions'))}"
        >
          ${icon('chevronDown', 'icon-sm')}
        </button>
        <div class="combo-dropdown" id="${esc(id)}-listbox" role="listbox" hidden></div>
      </div>
    </div>
  `;
}

/**
 * Bind interactive behavior for all comboboxes inside `container`.
 * @param {Element} container
 * @param {{
 *   onSelect?: (name: string, option: { value: string, label: string } | null) => void,
 *   onInputChange?: (name: string, rawText: string) => void,
 * }} [callbacks]
 * @returns {{ setOptions: (name: string, opts: Array<{ value: string, label: string, searchText?: string }>) => void, syncValue: (name: string, displayText: string) => void, cleanup: () => void }}
 */
export function bindComboboxes(container, { onSelect, onInputChange } = {}) {
  const optionsMap = new Map();
  let highlightedIdx = -1;

  const getWrap = (name) =>
    container?.querySelector(`[data-combo="${CSS.escape(String(name))}"]`) || null;

  const closeWrap = (wrap) => {
    if (!wrap) return;
    wrap.classList.remove('is-open');
    const input = wrap.querySelector('.combo-input');
    const dd = wrap.querySelector('.combo-dropdown');
    if (input) input.setAttribute('aria-expanded', 'false');
    if (dd) dd.hidden = true;
    highlightedIdx = -1;
  };

  const closeAll = (exceptWrap = null) => {
    container?.querySelectorAll('.combo-wrap.is-open').forEach((w) => {
      if (w !== exceptWrap) closeWrap(w);
    });
  };

  const renderDropdown = (wrap, filterText = '') => {
    if (!wrap) return;
    const name = wrap.getAttribute('data-combo') || '';
    const dd = wrap.querySelector('.combo-dropdown');
    const input = wrap.querySelector('.combo-input');
    if (!dd || !(input instanceof HTMLInputElement)) return;

    const list = optionsMap.get(name) || [];
    const normFilter = normalizeForSearch(filterText);
    const normCur = normalizeForSearch(input.value);

    const matched = normFilter
      ? list.filter((opt) => {
          const haystack = normalizeForSearch(
            `${opt.label || ''} ${opt.value || ''} ${opt.searchText || ''}`
          );
          return haystack.includes(normFilter);
        })
      : list;

    highlightedIdx = -1;
    if (matched.length === 0) {
      dd.innerHTML = `<div class="combo-empty">${esc(t('common.noMatchingOptions'))}</div>`;
    } else {
      dd.innerHTML = matched
        .map((opt) => {
          const isSelected = Boolean(normCur) && normalizeForSearch(opt.label) === normCur;
          return `
            <button
              type="button"
              class="combo-opt ${isSelected ? 'is-selected' : ''}"
              role="option"
              aria-selected="${isSelected ? 'true' : 'false'}"
              data-combo-opt
              data-value="${esc(opt.value)}"
              data-label="${esc(opt.label)}"
            >
              ${esc(opt.label)}
            </button>
          `;
        })
        .join('');
    }

    dd.hidden = false;
    wrap.classList.add('is-open');
    input.setAttribute('aria-expanded', 'true');
  };

  const updateHighlight = (wrap, nextIdx) => {
    const opts = Array.from(wrap?.querySelectorAll('[data-combo-opt]') || []);
    if (opts.length === 0) {
      highlightedIdx = -1;
      return;
    }
    highlightedIdx = ((nextIdx % opts.length) + opts.length) % opts.length;
    opts.forEach((el, idx) => {
      el.classList.toggle('is-highlighted', idx === highlightedIdx);
    });
    opts[highlightedIdx]?.scrollIntoView({ block: 'nearest' });
  };

  const pickOptionEl = (wrap, optEl) => {
    if (!wrap || !optEl) return;
    const name = wrap.getAttribute('data-combo') || '';
    const value = optEl.getAttribute('data-value') ?? '';
    const label = optEl.getAttribute('data-label') ?? value;
    const input = wrap.querySelector('.combo-input');
    const clearBtn = wrap.querySelector('[data-combo-clear]');

    if (input instanceof HTMLInputElement) {
      input.value = label;
    }
    if (clearBtn instanceof HTMLElement) {
      clearBtn.hidden = !label.trim();
    }
    closeWrap(wrap);
    if (typeof onSelect === 'function') {
      onSelect(name, { value, label });
    }
  };

  const onFocusIn = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const input = target?.closest('.combo-input');
    if (!input || !container.contains(input)) return;
    const wrap = input.closest('.combo-wrap');
    closeAll(wrap);
    renderDropdown(wrap, '');
  };

  const onInput = (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !target.classList.contains('combo-input')) return;
    const wrap = target.closest('.combo-wrap');
    if (!wrap) return;
    const name = wrap.getAttribute('data-combo') || '';
    const clearBtn = wrap.querySelector('[data-combo-clear]');
    if (clearBtn instanceof HTMLElement) {
      clearBtn.hidden = !target.value.trim();
    }
    closeAll(wrap);
    renderDropdown(wrap, target.value);
    if (typeof onInputChange === 'function') {
      onInputChange(name, target.value);
    }
  };

  const onMouseDown = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const optEl = target?.closest('[data-combo-opt]');
    if (optEl && container.contains(optEl)) {
      event.preventDefault();
      pickOptionEl(optEl.closest('.combo-wrap'), optEl);
    }
  };

  const onClick = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target || !container.contains(target)) return;

    const clearBtn = target.closest('[data-combo-clear]');
    if (clearBtn) {
      const wrap = clearBtn.closest('.combo-wrap');
      const name = wrap?.getAttribute('data-combo') || '';
      const input = wrap?.querySelector('.combo-input');
      if (input instanceof HTMLInputElement) {
        input.value = '';
        input.focus();
      }
      if (clearBtn instanceof HTMLElement) {
        clearBtn.hidden = true;
      }
      closeWrap(wrap);
      if (typeof onSelect === 'function') {
        onSelect(name, null);
      }
      return;
    }

    const toggleBtn = target.closest('[data-combo-toggle]');
    if (toggleBtn) {
      const wrap = toggleBtn.closest('.combo-wrap');
      const wasOpen = wrap?.classList.contains('is-open');
      closeAll();
      if (wrap && !wasOpen) {
        const input = wrap.querySelector('.combo-input');
        if (input instanceof HTMLElement) input.focus();
        renderDropdown(wrap, '');
      }
      return;
    }

    const input = target.closest('.combo-input');
    if (input) {
      const wrap = input.closest('.combo-wrap');
      if (wrap && !wrap.classList.contains('is-open')) {
        closeAll(wrap);
        renderDropdown(wrap, '');
      }
    }
  };

  const onKeydown = (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !target.classList.contains('combo-input')) return;
    const wrap = target.closest('.combo-wrap');
    if (!wrap) return;

    if (event.key === 'Escape') {
      closeWrap(wrap);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!wrap.classList.contains('is-open')) {
        renderDropdown(wrap, target.value);
      }
      updateHighlight(wrap, highlightedIdx + 1);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!wrap.classList.contains('is-open')) {
        renderDropdown(wrap, target.value);
      }
      updateHighlight(wrap, highlightedIdx <= 0 ? -1 : highlightedIdx - 1);
      return;
    }

    if (event.key === 'Enter' && wrap.classList.contains('is-open')) {
      const opts = wrap.querySelectorAll('[data-combo-opt]');
      if (highlightedIdx >= 0 && opts[highlightedIdx]) {
        event.preventDefault();
        pickOptionEl(wrap, opts[highlightedIdx]);
      } else {
        closeWrap(wrap);
      }
    }
  };

  const onDocumentClick = (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target || !target.closest('.combo-wrap')) {
      closeAll();
    }
  };

  container?.addEventListener('focusin', onFocusIn);
  container?.addEventListener('input', onInput);
  container?.addEventListener('mousedown', onMouseDown);
  container?.addEventListener('click', onClick);
  container?.addEventListener('keydown', onKeydown);
  document.addEventListener('click', onDocumentClick);

  return {
    setOptions: (name, opts) => {
      optionsMap.set(name, Array.isArray(opts) ? opts : []);
    },
    syncValue: (name, displayText) => {
      const wrap = getWrap(name);
      if (!wrap) return;
      const input = wrap.querySelector('.combo-input');
      const clearBtn = wrap.querySelector('[data-combo-clear]');
      if (input instanceof HTMLInputElement) {
        input.value = displayText || '';
      }
      if (clearBtn instanceof HTMLElement) {
        clearBtn.hidden = !String(displayText || '').trim();
      }
    },
    cleanup: () => {
      container?.removeEventListener('focusin', onFocusIn);
      container?.removeEventListener('input', onInput);
      container?.removeEventListener('mousedown', onMouseDown);
      container?.removeEventListener('click', onClick);
      container?.removeEventListener('keydown', onKeydown);
      document.removeEventListener('click', onDocumentClick);
    },
  };
}
