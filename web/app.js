(() => {
  const STORAGE_KEY = 'vxl_study_state_v1';

  const chapters = (window.VXL_CHAPTERS || []).slice().sort((a, b) => a.number - b.number);
  const allQuestions = [];
  const questionMap = new Map();
  chapters.forEach((ch) => {
    ch.questions.forEach((q) => {
      const fullQ = {
        ...q,
        chapterId: ch.id,
        chapterNumber: ch.number,
        chapterTitle: ch.title
      };
      allQuestions.push(fullQ);
      questionMap.set(q.id, fullQ);
    });
  });

  const defaultState = {
    activeView: chapters[0] ? chapters[0].id : 'all',
    mode: 'learn', // 'learn' | 'quiz' | 'flashcard'
    showVi: true,
    topbarCollapsed: null, // null = tự động thu gọn trên màn hình <= 1024px
    search: '',
    filter: 'all', // 'all' | 'unanswered' | 'wrong' | 'starred'
    answers: {},   // { [questionId]: optionIndex }
    starred: {},   // { [questionId]: true }
    openExplanations: {}, // { [questionId]: true }
    shuffledOrder: [],
    flashIndex: 0,
    flashFlipped: false,
    mockTest: {
      items: [], // [{ qid, optionOrder }]
      answers: {}, // { [qid]: origOptionIndex }
      submitted: false,
      openExplanations: {}
    }
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      const validView = parsed.activeView === 'all' || parsed.activeView === 'mock20' || chapters.some((c) => c.id === parsed.activeView);
      const rawMock = parsed.mockTest || {};
      const validMockItems = Array.isArray(rawMock.items)
        ? rawMock.items.filter((it) => it && questionMap.has(it.qid) && Array.isArray(it.optionOrder))
        : [];
      return {
        ...defaultState,
        ...parsed,
        activeView: validView ? parsed.activeView : defaultState.activeView,
        answers: parsed.answers || {},
        starred: parsed.starred || {},
        openExplanations: parsed.openExplanations || {},
        mockTest: {
          items: validMockItems,
          answers: rawMock.answers || {},
          submitted: !!rawMock.submitted,
          openExplanations: rawMock.openExplanations || {}
        }
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        activeView: state.activeView,
        mode: state.mode,
        showVi: state.showVi,
        topbarCollapsed: state.topbarCollapsed,
        filter: state.filter,
        answers: state.answers,
        starred: state.starred,
        mockTest: {
          items: state.mockTest.items,
          answers: state.mockTest.answers,
          submitted: state.mockTest.submitted,
          openExplanations: state.mockTest.openExplanations
        }
      }));
    } catch {
      // Ignore storage quota errors
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function generateMockTest() {
    const picked = shuffleArray(allQuestions).slice(0, Math.min(20, allQuestions.length));
    const items = picked.map((q) => {
      const indices = q.options.map((_, i) => i);
      const lastOpt = q.options[q.options.length - 1] || '';
      const lockLast = /cả\s*(3|ba)|tất\s*cả\s*(đều\s*)?(sai|đúng)/i.test(lastOpt);
      let optionOrder;
      if (lockLast && indices.length > 1) {
        optionOrder = [...shuffleArray(indices.slice(0, -1)), indices[indices.length - 1]];
      } else {
        optionOrder = shuffleArray(indices);
      }
      return { qid: q.id, optionOrder };
    });
    state.mockTest = {
      items,
      answers: {},
      submitted: false,
      openExplanations: {}
    };
    saveState();
  }

  function calcMockStats() {
    const items = state.mockTest.items || [];
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    items.forEach((it) => {
      const q = questionMap.get(it.qid);
      if (!q) return;
      const ans = state.mockTest.answers[it.qid];
      if (ans !== undefined) {
        answered++;
        if (ans === q.correctIndex) correct++;
        else wrong++;
      }
    });
    return {
      total: items.length,
      answered,
      unanswered: items.length - answered,
      correct,
      wrong
    };
  }

  function isTopbarCollapsed() {
    if (state.topbarCollapsed !== null && state.topbarCollapsed !== undefined) {
      return !!state.topbarCollapsed;
    }
    return window.innerWidth <= 1024;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getActiveQuestionsRaw() {
    if (state.activeView === 'all') return allQuestions;
    const found = chapters.find((c) => c.id === state.activeView);
    if (!found) return allQuestions;
    return found.questions.map((q) => ({
      ...q,
      chapterId: found.id,
      chapterNumber: found.number,
      chapterTitle: found.title
    }));
  }

  function getFilteredQuestions() {
    let list = getActiveQuestionsRaw();
    const query = state.search.trim().toLowerCase();

    if (query) {
      list = list.filter((q) => {
        const hay = [
          q.label,
          q.question,
          q.questionVi,
          q.codeAsm,
          q.summary,
          q.cppNote,
          q.examTip,
          ...(q.options || []),
          ...(q.optionsVi || []),
          ...(q.explanation || [])
        ].join(' ').toLowerCase();
        return hay.includes(query);
      });
    }

    if (state.filter === 'unanswered') {
      list = list.filter((q) => state.answers[q.id] === undefined);
    } else if (state.filter === 'wrong') {
      list = list.filter((q) => state.answers[q.id] !== undefined && state.answers[q.id] !== q.correctIndex);
    } else if (state.filter === 'starred') {
      list = list.filter((q) => !!state.starred[q.id]);
    }

    if (state.shuffledOrder.length > 0) {
      const pos = new Map(state.shuffledOrder.map((id, idx) => [id, idx]));
      list = list.slice().sort((a, b) => {
        const ia = pos.has(a.id) ? pos.get(a.id) : 999999;
        const ib = pos.has(b.id) ? pos.get(b.id) : 999999;
        return ia - ib;
      });
    }
    return list;
  }

  function calcStats(list) {
    let correct = 0;
    let wrong = 0;
    list.forEach((q) => {
      const ans = state.answers[q.id];
      if (ans !== undefined) {
        if (ans === q.correctIndex) correct++;
        else wrong++;
      }
    });
    return {
      total: list.length,
      correct,
      wrong,
      unanswered: list.length - correct - wrong
    };
  }

  // DOM Elements
  const sidebarEl = document.getElementById('sidebar');
  const overlayEl = document.getElementById('sidebarOverlay');
  const chapterListEl = document.getElementById('chapterList');
  const topbarEl = document.getElementById('topbar');
  const toggleTopbarBtn = document.getElementById('toggleTopbarBtn');
  const compactStatPillEl = document.getElementById('compactStatPill');
  const currentTitleEl = document.getElementById('currentChapterTitle');
  const currentSubEl = document.getElementById('currentChapterSub');
  const statsStripEl = document.getElementById('statsStrip');
  const searchInputEl = document.getElementById('searchInput');
  const filterSelectEl = document.getElementById('filterSelect');
  const toggleViBtn = document.getElementById('toggleViBtn');
  const contentWrapEl = document.getElementById('contentWrap');
  const modalBackdropEl = document.getElementById('cheatsheetModal');
  const modalBodyEl = document.getElementById('cheatsheetBody');

  function renderSidebar() {
    const allStats = calcStats(allQuestions);
    const allPct = allStats.total ? Math.round((allStats.correct / allStats.total) * 100) : 0;

    let html = '';
    chapters.forEach((ch) => {
      const st = calcStats(ch.questions);
      const pct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
      const activeClass = state.activeView === ch.id ? 'active' : '';
      html += `
        <button class="chapter-btn ${activeClass}" data-view="${escapeHtml(ch.id)}">
          <div class="chapter-btn-top">
            <span class="chapter-btn-title">${escapeHtml(ch.title)}</span>
            <span class="chapter-count">${st.correct}/${st.total}</span>
          </div>
          <div class="chapter-btn-sub">${escapeHtml(ch.subtitle)}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </button>
      `;
    });

    const mockStats = calcMockStats();
    const mockBadge = state.mockTest.items.length
      ? (state.mockTest.submitted ? `${mockStats.correct}/${mockStats.total}` : `${mockStats.answered}/${mockStats.total}`)
      : '20 câu';
    const mockPct = state.mockTest.submitted && mockStats.total
      ? Math.round((mockStats.correct / mockStats.total) * 100)
      : (mockStats.total ? Math.round((mockStats.answered / mockStats.total) * 100) : 0);

    html += `
      <button class="chapter-btn ${state.activeView === 'all' ? 'active' : ''}" data-view="all">
        <div class="chapter-btn-top">
          <span class="chapter-btn-title">Tất cả 4 chương (Tổng ôn)</span>
          <span class="chapter-count">${allStats.correct}/${allStats.total}</span>
        </div>
        <div class="chapter-btn-sub">Tìm kiếm và ôn tập toàn bộ ${allStats.total} câu lý thuyết</div>
        <div class="progress-track"><div class="progress-fill" style="width:${allPct}%"></div></div>
      </button>
      <button class="chapter-btn mock-nav-btn ${state.activeView === 'mock20' ? 'active' : ''}" data-view="mock20">
        <div class="chapter-btn-top">
          <span class="chapter-btn-title">Thi thử 20 câu ngẫu nhiên</span>
          <span class="chapter-count">${mockBadge}</span>
        </div>
        <div class="chapter-btn-sub">Chọn 20 câu bất kỳ &amp; đảo ngẫu nhiên đáp án</div>
        <div class="progress-track"><div class="progress-fill" style="width:${mockPct}%"></div></div>
      </button>
    `;

    chapterListEl.innerHTML = html;
  }

  function renderTopbar(rawList) {
    if (state.activeView === 'mock20') {
      currentTitleEl.textContent = 'Thi thử 20 câu ngẫu nhiên';
      currentSubEl.textContent = '20 câu hỏi & thứ tự đáp án được đảo ngẫu nhiên từ cả 4 chương';
      const ms = calcMockStats();
      if (state.mockTest.submitted) {
        statsStripEl.innerHTML = `
          <span class="stat-pill">Tổng: ${ms.total}</span>
          <span class="stat-pill good">Đúng: ${ms.correct}</span>
          <span class="stat-pill bad">Sai: ${ms.wrong}</span>
          <span class="stat-pill">Bỏ trống: ${ms.unanswered}</span>
        `;
        compactStatPillEl.textContent = `Điểm ${ms.correct}/${ms.total}`;
      } else {
        statsStripEl.innerHTML = `
          <span class="stat-pill">Tổng: ${ms.total}</span>
          <span class="stat-pill">Đã chọn: ${ms.answered}</span>
          <span class="stat-pill">Chưa chọn: ${ms.unanswered}</span>
        `;
        compactStatPillEl.textContent = `Đã chọn ${ms.answered}/${ms.total}`;
      }
    } else {
      if (state.activeView === 'all') {
        currentTitleEl.textContent = 'Tổng ôn toàn bộ 4 chương';
        currentSubEl.textContent = `Hiển thị toàn bộ ${allQuestions.length} câu hỏi Kỹ thuật Vi xử lý x86`;
      } else {
        const ch = chapters.find((c) => c.id === state.activeView) || chapters[0];
        currentTitleEl.textContent = ch.title;
        currentSubEl.textContent = `${ch.subtitle} • Nguồn: ${ch.sourceFile}`;
      }

      const stats = calcStats(rawList);
      statsStripEl.innerHTML = `
        <span class="stat-pill">Tổng: ${stats.total}</span>
        <span class="stat-pill good">Đúng: ${stats.correct}</span>
        <span class="stat-pill bad">Sai: ${stats.wrong}</span>
        <span class="stat-pill">Chưa làm: ${stats.unanswered}</span>
      `;
      compactStatPillEl.textContent = `Đúng ${stats.correct}/${stats.total}`;
    }

    const collapsed = isTopbarCollapsed();
    topbarEl.classList.toggle('collapsed', collapsed);
    toggleTopbarBtn.setAttribute('aria-expanded', String(!collapsed));
    toggleTopbarBtn.textContent = collapsed ? '▼ Mở rộng' : '▲ Thu gọn';

    document.querySelectorAll('.mode-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });

    if (toggleViBtn) {
      toggleViBtn.classList.toggle('active', state.showVi);
      toggleViBtn.textContent = state.showVi ? 'Dịch Tiếng Việt: BẬT' : 'Dịch Tiếng Việt: TẮT';
    }
    filterSelectEl.value = state.filter;
  }

  function renderCodeBlock(title, codeText) {
    if (!codeText) return '';
    return `
      <div class="code-block">
        <div class="code-block-header">
          <span>${escapeHtml(title)}</span>
          <button type="button" class="copy-btn" data-copy="${escapeHtml(codeText)}">Sao chép</button>
        </div>
        <pre><code>${escapeHtml(codeText)}</code></pre>
      </div>
    `;
  }

  function renderExplanationSection(q, displayCorrectIdx) {
    const letters = ['A', 'B', 'C', 'D'];
    const shownIdx = displayCorrectIdx !== undefined ? displayCorrectIdx : q.correctIndex;
    const explainItems = (q.explanation || []).map((line) => `<li>${escapeHtml(line)}</li>`).join('');
    return `
      <div class="explanation-box">
        <div class="summary-callout">
          <strong>Đáp án đúng: ${letters[shownIdx]} — ${escapeHtml(q.options[q.correctIndex])}</strong>
          <div>${escapeHtml(q.summary)}</div>
        </div>
        <div class="explain-panel">
          <h4 class="explain-title">Giải thích chi tiết cho người mới học</h4>
          <ul class="explain-list">${explainItems}</ul>
        </div>
        ${q.cppCode ? `
          <div class="explain-panel">
            <h4 class="explain-title">Minh họa tương đương bằng C++</h4>
            ${renderCodeBlock('Ví dụ C++ (Dễ hiểu hơn Assembly)', q.cppCode)}
            ${q.cppNote ? `<div class="cpp-note-box"><strong>Ghi chú C++ ↔ Assembly:</strong> ${escapeHtml(q.cppNote)}</div>` : ''}
          </div>
        ` : ''}
        ${q.examTip ? `
          <div class="exam-tip-box">
            <strong>Mẹo nhớ khi đi thi:</strong> ${escapeHtml(q.examTip)}
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderQuestionCard(q, forceShowExplanation) {
    const letters = ['A', 'B', 'C', 'D'];
    const userAns = state.answers[q.id];
    const hasAnswered = userAns !== undefined;
    const isCorrect = hasAnswered && userAns === q.correctIndex;
    const isStarred = !!state.starred[q.id];
    const isOpen = forceShowExplanation !== undefined ? forceShowExplanation : !!state.openExplanations[q.id];

    const optionsHtml = q.options.map((opt, idx) => {
      let cls = '';
      if (hasAnswered) {
        if (idx === q.correctIndex) cls = 'correct';
        else if (idx === userAns) cls = 'wrong';
      }
      const viLine = (q.isEnglish && state.showVi && q.optionsVi && q.optionsVi[idx])
        ? `<span class="option-vi">↳ ${escapeHtml(q.optionsVi[idx])}</span>`
        : '';

      return `
        <button type="button" class="option-btn ${cls}" data-qid="${escapeHtml(q.id)}" data-idx="${idx}">
          <span class="option-letter">${letters[idx]}</span>
          <span class="option-text-wrap">
            <span class="option-main">${escapeHtml(opt)}</span>
            ${viLine}
          </span>
        </button>
      `;
    }).join('');

    const viPromptHtml = (q.isEnglish && state.showVi && q.questionVi)
      ? `
        <div class="vi-box">
          <div class="vi-box-title">Bản dịch Tiếng Việt</div>
          <p class="vi-box-text">${escapeHtml(q.questionVi)}</p>
        </div>
      `
      : '';

    let feedbackHtml = '';
    if (hasAnswered) {
      feedbackHtml = isCorrect
        ? `<span class="status-feedback correct">✓ Chính xác (${letters[q.correctIndex]})</span>`
        : `<span class="status-feedback wrong">✗ Bạn chọn ${letters[userAns]} — Đáp án đúng là ${letters[q.correctIndex]}</span>`;
    } else {
      feedbackHtml = `<span class="status-feedback" style="color: var(--text-secondary);">Chọn A, B, C hoặc D để kiểm tra</span>`;
    }

    const showExplain = isOpen;
    const toggleBtnLabel = isOpen ? 'Ẩn lời giải & C++' : 'Xem lời giải & Ví dụ C++';

    return `
      <article class="question-card" data-card-id="${escapeHtml(q.id)}">
        <div class="q-header">
          <div class="q-badges">
            <span class="q-badge">${escapeHtml(q.label)}</span>
            <span class="q-badge-ch">Chương ${q.chapterNumber}</span>
            ${q.isEnglish ? '<span class="q-badge-en">English + Dịch Việt</span>' : ''}
          </div>
          <div class="q-actions-top">
            <button type="button" class="star-btn ${isStarred ? 'starred' : ''}" data-star="${escapeHtml(q.id)}">
              ${isStarred ? '★ Đã đánh dấu' : '☆ Đánh dấu'}
            </button>
          </div>
        </div>
        <div class="q-body">
          <p class="q-prompt">${escapeHtml(q.question)}</p>
          ${viPromptHtml}
          ${q.codeAsm ? renderCodeBlock('Đoạn mã / Dữ liệu đề bài', q.codeAsm) : ''}
          <div class="options-grid">${optionsHtml}</div>
          <div class="q-footer-controls">
            <div>${feedbackHtml}</div>
            ${state.mode !== 'flashcard' ? `
              <button type="button" class="btn btn-sm btn-velvet" data-toggle-explain="${escapeHtml(q.id)}">
                ${toggleBtnLabel}
              </button>
            ` : ''}
          </div>
          ${showExplain ? renderExplanationSection(q) : ''}
        </div>
      </article>
    `;
  }

  function renderBackToTopSection() {
    return `
      <div class="page-bottom-actions">
        <button type="button" class="btn btn-velvet back-to-top-btn" id="backToTopBtn">
          ↑ Trở về đầu trang
        </button>
      </div>
    `;
  }

  function renderMockQuestionCard(item, orderNum) {
    const q = questionMap.get(item.qid);
    if (!q) return '';
    const letters = ['A', 'B', 'C', 'D'];
    const userOrigAns = state.mockTest.answers[q.id];
    const hasAnswered = userOrigAns !== undefined;
    const submitted = state.mockTest.submitted;
    const isCorrect = submitted && hasAnswered && userOrigAns === q.correctIndex;
    const isStarred = !!state.starred[q.id];
    const isOpen = !!state.mockTest.openExplanations[q.id];
    const displayCorrectIdx = item.optionOrder.indexOf(q.correctIndex);
    const displayUserIdx = hasAnswered ? item.optionOrder.indexOf(userOrigAns) : -1;

    const optionsHtml = item.optionOrder.map((origIdx, dispIdx) => {
      let cls = '';
      if (submitted) {
        if (origIdx === q.correctIndex) cls = 'correct';
        else if (origIdx === userOrigAns) cls = 'wrong';
      } else if (origIdx === userOrigAns) {
        cls = 'selected';
      }

      return `
        <button type="button" class="option-btn ${cls}" data-mock-qid="${escapeHtml(q.id)}" data-orig-idx="${origIdx}">
          <span class="option-letter">${letters[dispIdx]}</span>
          <span class="option-text-wrap">
            <span class="option-main">${escapeHtml(q.options[origIdx])}</span>
          </span>
        </button>
      `;
    }).join('');

    let feedbackHtml = '';
    if (!submitted) {
      feedbackHtml = hasAnswered
        ? `<span class="status-feedback" style="color: #ff9eb0;">Đã chọn: ${letters[displayUserIdx]}</span>`
        : `<span class="status-feedback" style="color: var(--text-secondary);">Chọn A, B, C hoặc D</span>`;
    } else if (!hasAnswered) {
      feedbackHtml = `<span class="status-feedback wrong">Chưa chọn — Đáp án đúng là ${letters[displayCorrectIdx]}</span>`;
    } else if (isCorrect) {
      feedbackHtml = `<span class="status-feedback correct">✓ Chính xác (${letters[displayCorrectIdx]})</span>`;
    } else {
      feedbackHtml = `<span class="status-feedback wrong">✗ Bạn chọn ${letters[displayUserIdx]} — Đáp án đúng là ${letters[displayCorrectIdx]}</span>`;
    }

    const toggleBtnLabel = isOpen ? 'Ẩn lời giải & C++' : 'Xem lời giải & Ví dụ C++';

    return `
      <article class="question-card" data-mock-card="${escapeHtml(q.id)}">
        <div class="q-header">
          <div class="q-badges">
            <span class="q-badge">Câu ${orderNum} / ${state.mockTest.items.length}</span>
            <span class="q-badge-ch">Chương ${q.chapterNumber} • ${escapeHtml(q.label)}</span>
          </div>
          <div class="q-actions-top">
            <button type="button" class="star-btn ${isStarred ? 'starred' : ''}" data-star="${escapeHtml(q.id)}">
              ${isStarred ? '★ Đã đánh dấu' : '☆ Đánh dấu'}
            </button>
          </div>
        </div>
        <div class="q-body">
          <p class="q-prompt">${escapeHtml(q.question)}</p>
          ${q.codeAsm ? renderCodeBlock('Đoạn mã / Dữ liệu đề bài', q.codeAsm) : ''}
          <div class="options-grid">${optionsHtml}</div>
          <div class="q-footer-controls">
            <div>${feedbackHtml}</div>
            ${submitted ? `
              <button type="button" class="btn btn-sm btn-velvet" data-mock-toggle-explain="${escapeHtml(q.id)}">
                ${toggleBtnLabel}
              </button>
            ` : ''}
          </div>
          ${submitted && isOpen ? renderExplanationSection(q, displayCorrectIdx) : ''}
        </div>
      </article>
    `;
  }

  function renderMockTestView() {
    if (!state.mockTest.items || state.mockTest.items.length === 0) {
      generateMockTest();
    }
    const ms = calcMockStats();
    const score10 = ms.total ? ((ms.correct / ms.total) * 10).toFixed(1) : '0.0';
    let html = `
      <div class="chapter-action-bar">
        <div class="chapter-action-info">
          ${state.mockTest.submitted
            ? `Đã chấm bài: Đúng <strong>${ms.correct}/${ms.total}</strong> câu (${score10} / 10 điểm)`
            : `Đang làm bài: Đã chọn <strong>${ms.answered}/${ms.total}</strong> câu`}
        </div>
        <div class="chapter-action-btns">
          ${!state.mockTest.submitted ? `
            <button type="button" class="btn btn-sm btn-velvet" id="submitMockBtn">Nộp bài &amp; Chấm điểm</button>
          ` : `
            <button type="button" class="btn btn-sm" id="retrySameMockBtn">Làm lại đề này</button>
          `}
          <button type="button" class="btn btn-sm" id="newMockBtn">Tạo đề 20 câu mới</button>
        </div>
      </div>
    `;

    if (state.mockTest.submitted) {
      html += `
        <div class="mock-result-card">
          <div>
            <div class="mock-score-big">Kết quả: ${ms.correct} / ${ms.total} câu đúng (${score10} điểm)</div>
            <div class="mock-score-sub">Đúng: ${ms.correct} • Sai: ${ms.wrong} • Bỏ trống: ${ms.unanswered} — Bấm "Xem lời giải &amp; Ví dụ C++" ở từng câu để ôn lại.</div>
          </div>
          <div class="chapter-action-btns">
            <button type="button" class="btn btn-sm" id="retrySameMockBtnTop">Làm lại đề này</button>
            <button type="button" class="btn btn-sm btn-velvet" id="newMockBtnTop">Đề 20 câu mới</button>
          </div>
        </div>
      `;
    }

    html += state.mockTest.items.map((item, i) => renderMockQuestionCard(item, i + 1)).join('');

    html += `
      <div class="mock-bottom-bar">
        <div class="chapter-action-info">
          ${state.mockTest.submitted
            ? `Hoàn thành: <strong>${ms.correct}/${ms.total}</strong> câu đúng`
            : `Đã chọn <strong>${ms.answered}/${ms.total}</strong> câu`}
        </div>
        <div class="chapter-action-btns">
          ${!state.mockTest.submitted ? `
            <button type="button" class="btn btn-velvet" id="submitMockBtnBottom">Nộp bài &amp; Chấm điểm</button>
          ` : `
            <button type="button" class="btn" id="retrySameMockBtnBottom">Làm lại đề này</button>
          `}
          <button type="button" class="btn" id="newMockBtnBottom">Tạo đề 20 câu mới</button>
        </div>
      </div>
      ${renderBackToTopSection()}
    `;

    contentWrapEl.innerHTML = html;
  }

  function renderMain() {
    if (state.activeView === 'mock20') {
      if (!state.mockTest.items || state.mockTest.items.length === 0) {
        generateMockTest();
      }
      renderTopbar([]);
      renderSidebar();
      renderMockTestView();
      return;
    }

    const rawList = getActiveQuestionsRaw();
    renderTopbar(rawList);
    renderSidebar();

    const filtered = getFilteredQuestions();

    let html = `
      <div class="chapter-action-bar">
        <div class="chapter-action-info">
          Đang hiển thị <strong>${filtered.length}</strong> / ${rawList.length} câu hỏi
          ${state.shuffledOrder.length ? ' (đã đảo thứ tự)' : ''}
        </div>
        <div class="chapter-action-btns">
          ${state.mode === 'learn' ? `
            <button type="button" class="btn btn-sm" id="expandAllBtn">Mở tất cả lời giải</button>
            <button type="button" class="btn btn-sm" id="collapseAllBtn">Thu gọn lời giải</button>
          ` : ''}
          <button type="button" class="btn btn-sm" id="shuffleBtn">Đảo thứ tự câu hỏi</button>
          <button type="button" class="btn btn-sm btn-velvet" id="resetChapterBtn">Làm lại chương này</button>
        </div>
      </div>
    `;

    if (filtered.length === 0) {
      html += `
        <div class="empty-state">
          <h3>Không tìm thấy câu hỏi phù hợp</h3>
          <p>Hãy thử xóa từ khóa tìm kiếm hoặc chuyển bộ lọc về "Tất cả câu hỏi".</p>
          <button type="button" class="btn btn-velvet" id="clearFiltersBtn">Xóa bộ lọc</button>
        </div>
      `;
      contentWrapEl.innerHTML = html;
      return;
    }

    if (state.mode === 'flashcard') {
      if (state.flashIndex >= filtered.length) state.flashIndex = 0;
      if (state.flashIndex < 0) state.flashIndex = 0;
      const q = filtered[state.flashIndex];

      html += `
        <div class="flashcard-stage">
          <div class="flashcard-nav">
            <button type="button" class="btn btn-sm" id="flashPrevBtn" ${state.flashIndex === 0 ? 'disabled' : ''}>← Câu trước</button>
            <div>
              <span class="flashcard-counter">Thẻ ${state.flashIndex + 1} / ${filtered.length}</span>
              <span class="flashcard-hint"> • Phím ← / → chuyển thẻ, Space để lật đáp án</span>
            </div>
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn btn-sm btn-velvet" id="flashFlipBtn">
                ${state.flashFlipped ? 'Úp lại (Ẩn lời giải)' : 'Lật thẻ xem đáp án & C++'}
              </button>
              <button type="button" class="btn btn-sm" id="flashNextBtn" ${state.flashIndex >= filtered.length - 1 ? 'disabled' : ''}>Câu sau →</button>
            </div>
          </div>
          ${renderQuestionCard(q, state.flashFlipped)}
        </div>
      `;
    } else {
      html += filtered.map((q) => renderQuestionCard(q)).join('');
    }

    html += renderBackToTopSection();
    contentWrapEl.innerHTML = html;
  }

  function renderCheatsheetModal() {
    const items = window.VXL_CHEATSHEET || [];
    modalBodyEl.innerHTML = items.map((sec) => {
      const rowsHtml = (sec.rows || []).map((r) => `
        <tr>
          <td><code>${escapeHtml(r.asm)}</code></td>
          <td><code>${escapeHtml(r.cpp)}</code></td>
          <td>${escapeHtml(r.meaning)}</td>
        </tr>
      `).join('');

      return `
        <section class="cheat-card">
          <h3>${escapeHtml(sec.title)}</h3>
          <p>${escapeHtml(sec.description)}</p>
          ${sec.cppCode ? renderCodeBlock('Ví dụ C++ minh họa', sec.cppCode) : ''}
          ${rowsHtml ? `
            <div class="cheat-table-wrap" style="margin-top: 12px;">
              <table class="cheat-table">
                <thead>
                  <tr>
                    <th>Assembly</th>
                    <th>Tương đương C++</th>
                    <th>Ý nghĩa cho người mới</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
          ` : ''}
        </section>
      `;
    }).join('');
  }

  // Event Listeners
  chapterListEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.chapter-btn');
    if (!btn) return;
    state.activeView = btn.dataset.view;
    state.shuffledOrder = [];
    state.flashIndex = 0;
    state.flashFlipped = false;
    saveState();
    sidebarEl.classList.remove('open');
    overlayEl.classList.remove('open');
    renderMain();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.querySelectorAll('.mode-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.mode = tab.dataset.mode;
      state.flashIndex = 0;
      state.flashFlipped = false;
      saveState();
      renderMain();
    });
  });

  if (toggleViBtn) {
    toggleViBtn.addEventListener('click', () => {
      state.showVi = !state.showVi;
      saveState();
      renderMain();
    });
  }

  searchInputEl.addEventListener('input', (e) => {
    state.search = e.target.value;
    state.flashIndex = 0;
    renderMain();
  });

  filterSelectEl.addEventListener('change', (e) => {
    state.filter = e.target.value;
    state.flashIndex = 0;
    saveState();
    renderMain();
  });

  contentWrapEl.addEventListener('click', (e) => {
    const mockOptBtn = e.target.closest('[data-mock-qid]');
    if (mockOptBtn) {
      if (state.mockTest.submitted) return;
      const qid = mockOptBtn.dataset.mockQid;
      const origIdx = Number(mockOptBtn.dataset.origIdx);
      state.mockTest.answers[qid] = origIdx;
      saveState();
      renderMain();
      return;
    }

    const mockExplainBtn = e.target.closest('[data-mock-toggle-explain]');
    if (mockExplainBtn) {
      const qid = mockExplainBtn.dataset.mockToggleExplain;
      state.mockTest.openExplanations[qid] = !state.mockTest.openExplanations[qid];
      saveState();
      renderMain();
      return;
    }

    const optBtn = e.target.closest('.option-btn');
    if (optBtn && optBtn.dataset.qid) {
      const qid = optBtn.dataset.qid;
      const idx = Number(optBtn.dataset.idx);
      state.answers[qid] = idx;
      saveState();
      renderMain();
      return;
    }

    const explainBtn = e.target.closest('[data-toggle-explain]');
    if (explainBtn) {
      const qid = explainBtn.dataset.toggleExplain;
      state.openExplanations[qid] = !state.openExplanations[qid];
      renderMain();
      return;
    }

    const starBtn = e.target.closest('[data-star]');
    if (starBtn) {
      const qid = starBtn.dataset.star;
      if (state.starred[qid]) delete state.starred[qid];
      else state.starred[qid] = true;
      saveState();
      renderMain();
      return;
    }

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      const txt = copyBtn.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => {
          const old = copyBtn.textContent;
          copyBtn.textContent = 'Đã chép!';
          setTimeout(() => { copyBtn.textContent = old; }, 1200);
        });
      }
      return;
    }

    if (e.target.id === 'expandAllBtn') {
      getFilteredQuestions().forEach((q) => { state.openExplanations[q.id] = true; });
      renderMain();
    } else if (e.target.id === 'collapseAllBtn') {
      getFilteredQuestions().forEach((q) => { delete state.openExplanations[q.id]; });
      renderMain();
    } else if (e.target.id === 'shuffleBtn') {
      const ids = getActiveQuestionsRaw().map((q) => q.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      state.shuffledOrder = ids;
      state.flashIndex = 0;
      renderMain();
    } else if (e.target.id === 'resetChapterBtn') {
      getActiveQuestionsRaw().forEach((q) => {
        delete state.answers[q.id];
        delete state.openExplanations[q.id];
      });
      state.flashFlipped = false;
      saveState();
      renderMain();
    } else if (e.target.id === 'clearFiltersBtn') {
      state.search = '';
      state.filter = 'all';
      searchInputEl.value = '';
      saveState();
      renderMain();
    } else if (e.target.id === 'flashPrevBtn') {
      if (state.flashIndex > 0) {
        state.flashIndex--;
        state.flashFlipped = false;
        renderMain();
      }
    } else if (e.target.id === 'flashNextBtn') {
      const len = getFilteredQuestions().length;
      if (state.flashIndex < len - 1) {
        state.flashIndex++;
        state.flashFlipped = false;
        renderMain();
      }
    } else if (e.target.id === 'flashFlipBtn') {
      state.flashFlipped = !state.flashFlipped;
      renderMain();
    } else if (e.target.id === 'submitMockBtn' || e.target.id === 'submitMockBtnBottom') {
      state.mockTest.submitted = true;
      saveState();
      renderMain();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (e.target.id === 'newMockBtn' || e.target.id === 'newMockBtnTop' || e.target.id === 'newMockBtnBottom') {
      generateMockTest();
      renderMain();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (e.target.id === 'retrySameMockBtn' || e.target.id === 'retrySameMockBtnTop' || e.target.id === 'retrySameMockBtnBottom') {
      state.mockTest.answers = {};
      state.mockTest.submitted = false;
      state.mockTest.openExplanations = {};
      saveState();
      renderMain();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (e.target.id === 'backToTopBtn') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Cheatsheet Modal
  document.getElementById('openCheatsheetBtn').addEventListener('click', () => {
    renderCheatsheetModal();
    modalBackdropEl.classList.add('open');
  });

  document.getElementById('closeCheatsheetBtn').addEventListener('click', () => {
    modalBackdropEl.classList.remove('open');
  });

  modalBackdropEl.addEventListener('click', (e) => {
    if (e.target === modalBackdropEl) modalBackdropEl.classList.remove('open');
  });

  modalBodyEl.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(copyBtn.dataset.copy).then(() => {
        const old = copyBtn.textContent;
        copyBtn.textContent = 'Đã chép!';
        setTimeout(() => { copyBtn.textContent = old; }, 1200);
      });
    }
  });

  // Mobile Menu & Collapsible Topbar
  toggleTopbarBtn.addEventListener('click', () => {
    state.topbarCollapsed = !isTopbarCollapsed();
    saveState();
    renderMain();
  });

  let lastAutoCollapsed = window.innerWidth <= 1024;
  window.addEventListener('resize', () => {
    if (state.topbarCollapsed !== null && state.topbarCollapsed !== undefined) return;
    const nowCollapsed = window.innerWidth <= 1024;
    if (nowCollapsed !== lastAutoCollapsed) {
      lastAutoCollapsed = nowCollapsed;
      renderMain();
    }
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    sidebarEl.classList.add('open');
    overlayEl.classList.add('open');
  });

  overlayEl.addEventListener('click', () => {
    sidebarEl.classList.remove('open');
    overlayEl.classList.remove('open');
  });

  // Keyboard shortcuts for Flashcard & Modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdropEl.classList.contains('open')) {
      modalBackdropEl.classList.remove('open');
      return;
    }
    if (state.mode !== 'flashcard') return;
    if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

    const len = getFilteredQuestions().length;
    if (!len) return;

    if (e.key === 'ArrowRight') {
      if (state.flashIndex < len - 1) {
        state.flashIndex++;
        state.flashFlipped = false;
        renderMain();
      }
    } else if (e.key === 'ArrowLeft') {
      if (state.flashIndex > 0) {
        state.flashIndex--;
        state.flashFlipped = false;
        renderMain();
      }
    } else if (e.code === 'Space') {
      e.preventDefault();
      state.flashFlipped = !state.flashFlipped;
      renderMain();
    }
  });

  // Initial Render
  renderMain();
})();
