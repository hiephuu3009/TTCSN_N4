import { apiClient } from '../core/apiClient.js';
import { getAuthState, ROLES, subscribeAuth } from '../core/authStore.js';
import { delegate, esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { getLocale, subscribeLocale, t, tCategory } from '../core/i18n.js';
import { formatSalary } from '../pages/public/jobFormatters.js';

const MAX_HISTORY_SEND = 8;

/**
 * XSS-safe lightweight Markdown renderer for AI replies.
 * Escapes all raw HTML first, then formats **bold**, bullet lines, and paragraphs.
 * @param {string} rawText
 * @returns {string}
 */
function formatSafeReplyHtml(rawText) {
  const safe = esc(String(rawText || '').trim());
  if (!safe) return '';

  const applyInline = (line) =>
    line.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  const lines = safe.split(/\r?\n/);
  const blocks = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push(`<ul>${listItems.map((item) => `<li>${applyInline(item)}</li>`).join('')}</ul>`);
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }
    const bulletMatch = line.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
    } else {
      flushList();
      blocks.push(`<p>${applyInline(line)}</p>`);
    }
  }
  flushList();

  return blocks.join('');
}

function buildFilterQueryUrl(filters) {
  const params = new URLSearchParams();
  if (filters?.keyword) params.set('keyword', filters.keyword);
  if (filters?.location) params.set('location', filters.location);
  if (filters?.industry) params.set('industry', filters.industry);
  if (filters?.workType) params.set('workType', filters.workType);
  if (filters?.experienceReq) params.set('experienceReq', filters.experienceReq);
  if (filters?.salaryText) params.set('salaryText', filters.salaryText);
  if (filters?.sort && filters.sort !== 'newest') params.set('sort', filters.sort);
  const qs = params.toString();
  return qs ? `/?${qs}` : '/';
}

function renderInlineJobCard(job) {
  const jobId = Number(job?.id);
  if (!Number.isInteger(jobId) || jobId <= 0) return '';

  return `
    <div class="chatbot-job-card">
      <div class="chatbot-job-title">${esc(job.title)}</div>
      <div class="chatbot-job-company">
        <span class="truncate">${esc(job.companyName || '')}</span>
        ${
          job.companyVerified
            ? `<span class="chatbot-job-verified" title="${esc(t('home.verifiedCompanyTitle'))}">${icon('checkCircle', 'icon-sm')}</span>`
            : ''
        }
      </div>
      <div class="chatbot-job-meta">
        <span class="chatbot-job-tag is-salary">${esc(formatSalary(job.salaryMin, job.salaryMax))}</span>
        ${
          job.location
            ? `<span class="chatbot-job-tag">${icon('mapPin', 'icon-sm')}<span>${esc(tCategory(job.location))}</span></span>`
            : ''
        }
        ${
          job.workType
            ? `<span class="chatbot-job-tag">${icon('briefcase', 'icon-sm')}<span>${esc(tCategory(job.workType))}</span></span>`
            : ''
        }
      </div>
      <div class="chatbot-job-actions">
        <button
          type="button"
          class="btn btn-soft btn-sm"
          data-chat-action="open-job"
          data-chat-job-id="${jobId}"
        >
          <span>${esc(t('chatbot.viewDetail'))}</span>
          ${icon('externalLink', 'icon-sm')}
        </button>
      </div>
    </div>
  `;
}

/**
 * Mount the global Floating AI Chatbot Widget (in-memory state, event delegation,
 * and authenticated DB history support).
 *
 * @param {{
 *   onNavigate: (path: string) => void,
 *   onOpenJobDetail: (jobId: number) => void
 * }} options
 * @returns {{ cleanup: () => void }}
 */
export function mountChatbotWidget({ onNavigate, onOpenJobDetail }) {
  const existing = document.getElementById('jobweb-chatbot-root');
  if (existing) existing.remove();

  const root = document.createElement('div');
  root.id = 'jobweb-chatbot-root';
  root.className = 'chatbot-root';
  document.body.appendChild(root);

  let isOpen = false;
  let isSending = false;
  let showHistory = false;
  let isLoadingHistory = false;
  let sessionId = null;
  let fallbackMode = false;
  let lastAuthUserId = getAuthState().user?.id || null;
  /** @type {Array<{ id: string, title: string }>} */
  let sessions = [];
  /** @type {Array<{ role: 'user' | 'assistant', text: string, jobs?: any[], appliedFilters?: any, suggestions?: string[], isError?: boolean }>} */
  let messages = [];

  const getQuickPrompts = () => {
    const { role } = getAuthState();
    const key = role === ROLES.SEEKER ? 'chatbot.seekerQuickPrompts' : 'chatbot.quickPrompts';
    const prompts = t(key);
    return Array.isArray(prompts) ? prompts : [];
  };

  const renderHistoryBarHtml = () => {
    if (!showHistory || !getAuthState().isAuthenticated) return '';

    if (isLoadingHistory) {
      return `
        <div class="chatbot-history-bar">
          <div class="chatbot-history-head"><span>${esc(t('chatbot.historyTitle'))}</span></div>
          <div class="chatbot-history-empty">${esc(t('chatbot.historyLoading'))}</div>
        </div>
      `;
    }

    return `
      <div class="chatbot-history-bar">
        <div class="chatbot-history-head">
          <span>${esc(t('chatbot.historyTitle'))}</span>
        </div>
        ${
          sessions.length === 0
            ? `<div class="chatbot-history-empty">${esc(t('chatbot.historyEmpty'))}</div>`
            : `
          <div class="chatbot-history-list">
            ${sessions
              .map(
                (s) => `
              <div class="chatbot-history-item ${s.id === sessionId ? 'is-active' : ''}">
                <button
                  type="button"
                  class="chatbot-history-open"
                  data-chat-action="open-session"
                  data-chat-session-id="${esc(s.id)}"
                  title="${esc(s.title)}"
                >
                  ${esc(s.title)}
                </button>
                <button
                  type="button"
                  class="chatbot-history-del"
                  data-chat-action="delete-session"
                  data-chat-session-id="${esc(s.id)}"
                  aria-label="${esc(t('chatbot.deleteSession'))}"
                  title="${esc(t('chatbot.deleteSession'))}"
                >
                  ${icon('trash', 'icon-sm')}
                </button>
              </div>
            `
              )
              .join('')}
          </div>
        `
        }
      </div>
    `;
  };

  const renderMessagesHtml = () => {
    const parts = [];

    if (messages.length === 0) {
      const quickPrompts = getQuickPrompts();
      parts.push(`
        <div class="chatbot-welcome">
          <div class="chatbot-welcome-head">
            ${icon('sparkles', 'icon-sm')}
            <span>${esc(t('chatbot.welcomeTitle'))}</span>
          </div>
          <p class="chatbot-welcome-desc">${esc(t('chatbot.welcomeDesc'))}</p>
          <div class="chatbot-chips">
            ${quickPrompts
              .map(
                (prompt) => `
              <button
                type="button"
                class="chatbot-chip"
                data-chat-action="quick-prompt"
                data-chat-prompt="${esc(prompt)}"
              >
                ${esc(prompt)}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `);
    }

    messages.forEach((msg, idx) => {
      if (msg.role === 'user') {
        parts.push(`
          <div class="chatbot-msg is-user">
            <div class="chatbot-bubble">${esc(msg.text)}</div>
          </div>
        `);
        return;
      }

      const jobs = Array.isArray(msg.jobs) ? msg.jobs : [];
      const filters = msg.appliedFilters || null;
      const showViewAll =
        filters &&
        ((Number(filters.totalMatches) > jobs.length && jobs.length > 0) ||
          Boolean(filters.keyword || filters.location || filters.industry || filters.workType || filters.salaryText));
      const isLast = idx === messages.length - 1;
      const suggestions = isLast && Array.isArray(msg.suggestions) ? msg.suggestions : [];

      parts.push(`
        <div class="chatbot-msg is-assistant ${msg.isError ? 'is-error' : ''}">
          <div class="chatbot-bubble">${formatSafeReplyHtml(msg.text)}</div>
          ${
            jobs.length > 0
              ? `
            <div class="chatbot-job-list">
              ${jobs.map((job) => renderInlineJobCard(job)).join('')}
              ${
                showViewAll
                  ? `
                <button
                  type="button"
                  class="btn btn-secondary btn-sm chatbot-view-all-btn"
                  data-chat-action="apply-filters"
                  data-chat-msg-index="${idx}"
                >
                  ${icon('filter', 'icon-sm')}
                  <span>${esc(
                    Number(filters.totalMatches) > jobs.length
                      ? t('chatbot.viewAllMatches', { count: filters.totalMatches })
                      : t('chatbot.applyFiltersBtn')
                  )}</span>
                </button>
              `
                  : ''
              }
            </div>
          `
              : ''
          }
          ${
            suggestions.length > 0 && !isSending
              ? `
            <div class="chatbot-chips">
              ${suggestions
                .slice(0, 3)
                .map(
                  (prompt) => `
                <button
                  type="button"
                  class="chatbot-chip"
                  data-chat-action="quick-prompt"
                  data-chat-prompt="${esc(prompt)}"
                >
                  ${esc(prompt)}
                </button>
              `
                )
                .join('')}
            </div>
          `
              : ''
          }
        </div>
      `);
    });

    if (isSending) {
      parts.push(`
        <div class="chatbot-msg is-assistant">
          <div class="chatbot-bubble">
            <div class="chatbot-typing">
              <span class="chatbot-dots"><span></span><span></span><span></span></span>
              <span>${esc(t('chatbot.thinking'))}</span>
            </div>
          </div>
        </div>
      `);
    }

    return parts.join('');
  };

  const scrollToBottom = () => {
    const listEl = root.querySelector('[data-chat-messages]');
    if (listEl) {
      listEl.scrollTop = listEl.scrollHeight;
    }
  };

  const render = ({ focusInput = false } = {}) => {
    const { isAuthenticated } = getAuthState();
    const prevInput = root.querySelector('[data-chat-input]');
    const draftText = prevInput && 'value' in prevInput ? prevInput.value : '';

    root.innerHTML = `
      <section
        class="chatbot-panel ${isOpen ? 'is-open' : ''}"
        role="dialog"
        aria-label="${esc(t('chatbot.title'))}"
        aria-hidden="${String(!isOpen)}"
        data-chat-panel
      >
        <header class="chatbot-header">
          <div class="chatbot-header-info">
            <span class="chatbot-header-avatar">${icon('bot')}</span>
            <div class="min-w-0">
              <div class="chatbot-header-title">${esc(t('chatbot.title'))}</div>
              <div class="chatbot-header-status">
                <span class="chatbot-status-dot"></span>
                <span>${esc(fallbackMode ? t('chatbot.statusFallback') : t('chatbot.statusOnline'))}</span>
              </div>
            </div>
          </div>
          <div class="chatbot-header-actions">
            ${
              isAuthenticated
                ? `
              <button
                type="button"
                class="chatbot-icon-btn"
                data-chat-action="toggle-history"
                aria-label="${esc(t('chatbot.historyTitle'))}"
                title="${esc(t('chatbot.historyTitle'))}"
              >
                ${icon('clock', 'icon-sm')}
              </button>
            `
                : ''
            }
            <button
              type="button"
              class="chatbot-icon-btn"
              data-chat-action="new-chat"
              aria-label="${esc(t('chatbot.newChat'))}"
              title="${esc(t('chatbot.newChat'))}"
            >
              ${icon('refreshCw', 'icon-sm')}
            </button>
            <button
              type="button"
              class="chatbot-icon-btn"
              data-chat-action="close"
              aria-label="${esc(t('chatbot.close'))}"
              title="${esc(t('chatbot.close'))}"
            >
              ${icon('x', 'icon-sm')}
            </button>
          </div>
        </header>

        ${renderHistoryBarHtml()}

        <div class="chatbot-messages" data-chat-messages aria-live="polite">
          ${renderMessagesHtml()}
        </div>

        <form class="chatbot-form" data-chat-form>
          <textarea
            class="chatbot-input"
            rows="1"
            maxlength="1000"
            placeholder="${esc(t('chatbot.inputPlaceholder'))}"
            data-chat-input
            ${isSending ? 'disabled' : ''}
          >${esc(draftText)}</textarea>
          <button
            type="submit"
            class="chatbot-send-btn"
            aria-label="${esc(t('chatbot.sendAria'))}"
            title="${esc(t('chatbot.sendAria'))}"
            ${isSending ? 'disabled' : ''}
          >
            ${icon('send', 'icon-sm')}
          </button>
        </form>
      </section>

      <button
        type="button"
        class="chatbot-fab"
        data-chat-action="toggle"
        aria-expanded="${String(isOpen)}"
        aria-label="${esc(t('chatbot.fabLabel'))}"
        title="${esc(t('chatbot.fabLabel'))}"
      >
        <span class="chatbot-fab-icon">${isOpen ? icon('x') : icon('bot')}</span>
        <span class="chatbot-fab-text">${esc(t('chatbot.fabLabel'))}</span>
      </button>
    `;

    scrollToBottom();
    if (focusInput && isOpen) {
      const inputEl = root.querySelector('[data-chat-input]');
      if (inputEl instanceof HTMLTextAreaElement && !inputEl.disabled) {
        inputEl.focus();
      }
    }
  };

  const loadSessions = async () => {
    if (!getAuthState().isAuthenticated) return;
    isLoadingHistory = true;
    render();
    try {
      const { data } = await apiClient.get('/chatbot/sessions');
      sessions = Array.isArray(data) ? data : [];
    } catch {
      sessions = [];
    } finally {
      isLoadingHistory = false;
      render();
    }
  };

  const openSession = async (targetSessionId) => {
    if (!targetSessionId || !getAuthState().isAuthenticated) return;
    isSending = true;
    showHistory = false;
    render();
    try {
      const { data } = await apiClient.get(`/chatbot/sessions/${encodeURIComponent(targetSessionId)}/messages`);
      sessionId = data?.id || targetSessionId;
      const loaded = Array.isArray(data?.messages) ? data.messages : [];
      messages = loaded.map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        text: m.content || '',
        jobs: Array.isArray(m.jobs) ? m.jobs : [],
        appliedFilters: m.appliedFilters || null,
        suggestions: Array.isArray(m.suggestedPrompts) ? m.suggestedPrompts : [],
      }));
      const lastAssistant = [...loaded].reverse().find((m) => m.role !== 'user');
      fallbackMode = Boolean(lastAssistant?.fallbackUsed);
    } catch {
      // Keep current state if loading fails
    } finally {
      isSending = false;
      render({ focusInput: true });
    }
  };

  const deleteSession = async (targetSessionId) => {
    if (!targetSessionId || !getAuthState().isAuthenticated) return;
    try {
      await apiClient.delete(`/chatbot/sessions/${encodeURIComponent(targetSessionId)}`);
      sessions = sessions.filter((s) => s.id !== targetSessionId);
      if (sessionId === targetSessionId) {
        sessionId = null;
        messages = [];
      }
      render();
    } catch {
      // Ignore silently
    }
  };

  const streamFromServer = async (payload, onChunk, onDone) => {
    const { accessToken } = getAuthState();
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream',
      'Accept-Language': getLocale(),
    };
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }

    const response = await fetch('/api/v1/chatbot/stream', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      credentials: 'include',
    });

    if (!response.ok || !response.body) {
      const err = new Error(t('chatbot.errorDefault'));
      err.status = response.status;
      throw err;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let receivedDone = false;

    const processEventBlock = (block) => {
      const lines = block.split(/\r?\n/);
      let eventName = 'message';
      const dataLines = [];
      for (const line of lines) {
        if (line.startsWith('event:')) {
          eventName = line.slice(6).trim();
        } else if (line.startsWith('data:')) {
          dataLines.push(line.slice(5).trim());
        }
      }
      if (dataLines.length === 0) return;
      const rawData = dataLines.join('\n');
      let parsed = null;
      try {
        parsed = JSON.parse(rawData);
      } catch {
        return;
      }

      if (eventName === 'chunk' && parsed?.delta) {
        onChunk(parsed.delta);
      } else if (eventName === 'done' && parsed) {
        receivedDone = true;
        onDone(parsed);
      } else if (eventName === 'error') {
        const err = new Error(parsed?.message || t('chatbot.errorDefault'));
        err.status = parsed?.status || 500;
        throw err;
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const blocks = buffer.split(/\r?\n\r?\n/);
      buffer = blocks.pop() || '';
      for (const block of blocks) {
        if (block.trim()) processEventBlock(block);
      }
    }
    if (buffer.trim()) {
      processEventBlock(buffer);
    }

    if (!receivedDone) {
      throw new Error('SSE stream ended without done event');
    }
  };

  const sendMessage = async (rawText) => {
    const text = String(rawText || '').trim();
    if (!text || isSending) return;

    const historyPayload = messages
      .filter((m) => !m.isError && m.text)
      .slice(-MAX_HISTORY_SEND)
      .map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        text: m.text.slice(0, 1500),
      }));

    messages.push({ role: 'user', text });
    showHistory = false;
    isSending = true;

    const inputEl = root.querySelector('[data-chat-input]');
    if (inputEl instanceof HTMLTextAreaElement) {
      inputEl.value = '';
    }
    render();

    const payload = {
      sessionId,
      message: text,
      history: historyPayload,
    };

    let streamingMsgIndex = -1;

    try {
      await streamFromServer(
        payload,
        (delta) => {
          if (streamingMsgIndex < 0) {
            streamingMsgIndex = messages.length;
            messages.push({ role: 'assistant', text: delta, jobs: [], suggestions: [] });
          } else {
            messages[streamingMsgIndex].text += delta;
          }
          render();
        },
        (data) => {
          if (data?.sessionId) {
            sessionId = data.sessionId;
          }
          fallbackMode = Boolean(data?.fallbackUsed);
          const finalMsg = {
            role: 'assistant',
            text: data?.reply || t('chatbot.errorDefault'),
            jobs: Array.isArray(data?.jobs) ? data.jobs : [],
            appliedFilters: data?.appliedFilters || null,
            suggestions: Array.isArray(data?.suggestedPrompts) ? data.suggestedPrompts : [],
          };
          if (streamingMsgIndex >= 0) {
            messages[streamingMsgIndex] = finalMsg;
          } else {
            messages.push(finalMsg);
          }
        }
      );
    } catch (streamErr) {
      // If rate limited (429), show immediately; otherwise fallback to standard JSON endpoint
      if (streamErr?.status === 429) {
        if (streamingMsgIndex >= 0) messages.splice(streamingMsgIndex, 1);
        messages.push({
          role: 'assistant',
          text: streamErr.message || t('chatbot.rateLimited'),
          isError: true,
        });
      } else {
        try {
          const { data } = await apiClient.post('/chatbot/message', payload);
          if (data?.sessionId) {
            sessionId = data.sessionId;
          }
          fallbackMode = Boolean(data?.fallbackUsed);
          const finalMsg = {
            role: 'assistant',
            text: data?.reply || t('chatbot.errorDefault'),
            jobs: Array.isArray(data?.jobs) ? data.jobs : [],
            appliedFilters: data?.appliedFilters || null,
            suggestions: Array.isArray(data?.suggestedPrompts) ? data.suggestedPrompts : [],
          };
          if (streamingMsgIndex >= 0) {
            messages[streamingMsgIndex] = finalMsg;
          } else {
            messages.push(finalMsg);
          }
        } catch (err) {
          if (streamingMsgIndex >= 0) messages.splice(streamingMsgIndex, 1);
          const errMsg =
            err?.status === 429
              ? err.message || t('chatbot.rateLimited')
              : err?.message || t('chatbot.errorDefault');
          messages.push({
            role: 'assistant',
            text: errMsg,
            isError: true,
          });
        }
      }
    } finally {
      isSending = false;
      render({ focusInput: true });
    }
  };

  const unbindClick = delegate(root, 'click', '[data-chat-action]', (event, target) => {
    const action = target.getAttribute('data-chat-action');

    if (action === 'toggle') {
      isOpen = !isOpen;
      render({ focusInput: isOpen });
      return;
    }

    if (action === 'close') {
      isOpen = false;
      showHistory = false;
      render();
      return;
    }

    if (action === 'toggle-history') {
      showHistory = !showHistory;
      if (showHistory) {
        loadSessions();
      } else {
        render();
      }
      return;
    }

    if (action === 'open-session') {
      const targetId = target.getAttribute('data-chat-session-id');
      if (targetId) openSession(targetId);
      return;
    }

    if (action === 'delete-session') {
      const targetId = target.getAttribute('data-chat-session-id');
      if (targetId) deleteSession(targetId);
      return;
    }

    if (action === 'new-chat') {
      sessionId = null;
      fallbackMode = false;
      showHistory = false;
      messages = [];
      render({ focusInput: true });
      return;
    }

    if (action === 'quick-prompt') {
      const prompt = target.getAttribute('data-chat-prompt');
      if (prompt) sendMessage(prompt);
      return;
    }

    if (action === 'open-job') {
      const jobId = Number(target.getAttribute('data-chat-job-id'));
      if (Number.isInteger(jobId) && jobId > 0 && onOpenJobDetail) {
        onOpenJobDetail(jobId);
      }
      return;
    }

    if (action === 'apply-filters') {
      const idx = Number(target.getAttribute('data-chat-msg-index'));
      const msg = Number.isInteger(idx) ? messages[idx] : null;
      if (msg?.appliedFilters && onNavigate) {
        const url = buildFilterQueryUrl(msg.appliedFilters);
        isOpen = false;
        render();
        onNavigate(url);
      }
    }
  });

  const onSubmit = (event) => {
    const form = event.target instanceof Element ? event.target.closest('[data-chat-form]') : null;
    if (!form) return;
    event.preventDefault();
    const inputEl = root.querySelector('[data-chat-input]');
    if (inputEl instanceof HTMLTextAreaElement) {
      sendMessage(inputEl.value);
    }
  };

  const onKeydown = (event) => {
    if (event.key === 'Escape' && isOpen) {
      isOpen = false;
      showHistory = false;
      render();
      return;
    }

    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      event.target instanceof HTMLTextAreaElement &&
      event.target.matches('[data-chat-input]')
    ) {
      event.preventDefault();
      sendMessage(event.target.value);
    }
  };

  root.addEventListener('submit', onSubmit);
  document.addEventListener('keydown', onKeydown);

  const unsubscribeLocale = subscribeLocale(() => {
    if (getLocale()) {
      render();
    }
  });

  const unsubscribeAuth = subscribeAuth((authState) => {
    const nextUserId = authState.user?.id || null;
    if (nextUserId !== lastAuthUserId) {
      // Clear chat state when logging in/out or switching accounts (Anti-leakage)
      lastAuthUserId = nextUserId;
      sessionId = null;
      sessions = [];
      messages = [];
      showHistory = false;
      fallbackMode = false;
      render();
    }
  });

  render();

  return {
    cleanup: () => {
      unsubscribeLocale();
      unsubscribeAuth();
      unbindClick();
      root.removeEventListener('submit', onSubmit);
      document.removeEventListener('keydown', onKeydown);
      root.remove();
    },
  };
}
