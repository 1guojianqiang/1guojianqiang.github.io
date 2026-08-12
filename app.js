const STORAGE_KEY = "project-dashboard-v3";

const defaultData = {
  modules: [
    {
      id: crypto.randomUUID(),
      title: "Lenovo AiPresenter项目落地",
      description: "围绕模板、市场化推广与上线运维保障的业务交付模块。",
      cards: [
        {
          id: crypto.randomUUID(),
          title: "Lenovo AiPresenter内容模板搭建与迭代优化",
          owner: "",
          dueDate: "2026-10-01",
          work: "负责AI Presenter核心人物模板的设计制作、版本迭代与内容丰富工作，所有模板内容留痕可追溯。期间与法务同步交涉，保证软件内容相关权益。同步持续接受用户反馈更新人物模板库。",
          deliverable: "完成10套及以上留痕人物模板，同步完善人物配套属性参数、场景适配、功能配置等全套内容。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
        {
          id: crypto.randomUUID(),
          title: "产品市场化宣传与精准推广运营",
          owner: "",
          dueDate: "2026-12-31",
          work: "依托AIGC技术自主完成产品宣传海报、推广短视频等营销物料的创意构思与落地制作；深耕行业先进推广模式与运营技巧，整合联想中国区渠道资源、GEO厂商推广能力，搭建多元化产品推广体系，实现产品高效、精准曝光。",
          deliverable: "落地GEO新型推广运营方案，完成豆包等主流平台产品推广运营，达成核心指标：产品可见度>=60%、平台TOP3推荐率>=30%，输出完整的推广效果评估报告；全程参与产品官方宣传视频的创意策划、内容打磨与落地制作工作。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
        {
          id: crypto.randomUUID(),
          title: "项目上线支撑与常态化运维保障",
          owner: "",
          dueDate: "2026-12-31",
          work: "统筹推进产品上线前全流程筹备工作，涵盖域名注册申请、产品商标申报、云端服务资源部署与搭建；辅助一部分的安全审核、资质核验等工作，落实上线后服务器资源日常监控、运维管理、问题排查等常态化保障工作，保障产品稳定运行。",
          deliverable: "完成有效产品域名备案、商标申请全套材料提交及审核跟进包括参与复审等，获取官方审核通过公告；搭建完成云端服务资源，交付可用的服务器运维账号及配套运维服务，保障产品常态化稳定运行。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
      ],
    },
    {
      id: crypto.randomUUID(),
      title: "全息仓项目",
      description: "聚焦硬件落地与Demo展示内容支撑。",
      cards: [
        {
          id: crypto.randomUUID(),
          title: "硬件方案调研、选型与落地搭建",
          owner: "",
          dueDate: "2027-03-31",
          work: "围绕全息仓产品落地需求，开展硬件方案调研，结合展示效果、项目成本、落地可行性等核心维度完成标准化硬件方案搭建，以及相关硬件选型工作，持续对接硬件供应商（ID vender）同步方案细节、对齐落地标准，保障硬件方案可落地、可量产。",
          deliverable: "输出完整的DeskCo产品ID结构需求文档、全套标准化硬件实施方案；分阶段完成全息仓Demo手板制作、调试与落地，满足项目展示及迭代测试需求。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
        {
          id: crypto.randomUUID(),
          title: "产品场景讨论、Demo落地与内容支撑",
          owner: "",
          dueDate: "2027-03-31",
          work: "深度参与全息仓产品应用场景研讨与方案打磨，梳理适配产品定位的展示场景；配合团队完成软件Demo版本搭建、调试工作，全程提供内容适配、场景优化等配套支撑，保障Demo展示效果。",
          deliverable: "产品展示效果与场景视频。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
      ],
    },
    {
      id: crypto.randomUUID(),
      title: "AI应用及相关技术积累",
      description: "AI能力建设、GEO核心技术深度研究与专利沉淀。",
      cards: [
        {
          id: crypto.randomUUID(),
          title: "AI新技术学习与能力认证",
          owner: "",
          dueDate: "2026-10-30",
          work: "系统学习前沿AIGC及AI应用技术，参与BU的AI Literacy Training，将AI工具、方法论落地应用于日常工作提效、项目内容制作、方案优化等核心场景，持续提升业务智能化落地能力。主动参与专项AI培训及技能考核，完成系统化能力认证。",
          deliverable: "完成AI应用专项培训并通过考核，取得AI应用工程师相关资质证书，形成可落地的AI提效工作方法。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
        {
          id: crypto.randomUUID(),
          title: "大模型与GEO核心技术深度研究",
          owner: "",
          dueDate: "2027-02-20",
          work: "基于前期RAG技术研究基础，深度迭代技术体系，重点攻坚知识图谱RAG、GEO智能化技术；深耕GEO底层RAG核心逻辑，完成结构化内容大纲梳理、FAQ标准化Schema标记等核心技术优化工作。持续迭代优化技术方案，保障业务指标稳定达标。",
          deliverable: "基于专业GEO厂商优化后指标，提供后续持续维稳技术支持，输出联想裁判系统专项评测报告。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
        {
          id: crypto.randomUUID(),
          title: "创新技术探索与专利成果沉淀",
          owner: "",
          dueDate: "2027-03-31",
          work: "结合全息仓项目、AI智能化业务场景，挖掘技术创新点，开展前瞻性技术探索与落地验证，梳理可沉淀、可复用的创新技术成果。",
          deliverable: "提交一项与项目和业务相关的专利。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
      ],
    },
    {
      id: crypto.randomUUID(),
      title: "AIIA Meta",
      description: "视频内容与音频分析能力建设模块。",
      cards: [
        {
          id: crypto.randomUUID(),
          title: "场景与视频思考制作",
          owner: "",
          dueDate: "2026-04-30",
          work: "结合产品场景应用需求，统筹策划、构思视频内容方案，完成相关场景视频的制作、打磨与输出，适配产品展示及业务落地需求。",
          deliverable: "场景化视频方案、制作成片与展示素材归档。",
          note: "原文档目标时间为 2026.04.31，系统按 2026-04-30 处理。",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
        {
          id: crypto.randomUUID(),
          title: "音频分析部分",
          owner: "",
          dueDate: "2026-12-31",
          work: "搭建双路径音频分析能力体系，适配各类演讲场景。依托多模态大模型实现音频智能化分析，同时搭建专属演讲场景音频分析系统，丰富分析维度，提升音频解析的专业性、精准度与场景适配性。",
          deliverable: "双路径音频分析能力方案与演示验证结果。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
      ],
    },
    {
      id: crypto.randomUUID(),
      title: "NEO",
      description: "数字人内容制作与RAG优化模块。",
      cards: [
        {
          id: crypto.randomUUID(),
          title: "数字人内容制作",
          owner: "",
          dueDate: "2026-08-10",
          work: "持续迭代更新年度素材PPT内容，基于最新资料批量制作数字人宣讲视频，完成视频审核、优化，保障数字人内容的时效性与完整性。",
          deliverable: "批量数字人宣讲视频、审核记录与优化结果。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
        {
          id: crypto.randomUUID(),
          title: "RAG部分优化",
          owner: "",
          dueDate: "2026-10-31",
          work: "基于现有RAG模型应用效果进行深度迭代优化，梳理规整结构化知识库，引入WIKI、Graph RAG图谱逻辑等多元能力，完成多维度技术逻辑整合升级，提升模型检索精度与问答输出质量。",
          deliverable: "结构化知识库、融合逻辑方案与检索质量提升结果。",
          note: "",
          subtasks: createDefaultSubtasks(false),
          memos: [],
          attachments: [],
        },
      ],
    },
    {
      id: crypto.randomUUID(),
      title: "AI Presenter智教（已完成）",
      description: "已完成阶段任务，持续归档经验与用户反馈。",
      cards: [
        {
          id: crypto.randomUUID(),
          title: "场景构建与初版UI制作",
          owner: "",
          dueDate: "2025-05-30",
          work: "梳理产品应用场景与核心功能模块，完成产品初版UI功能界面设计与制作，为后续供应商对接、功能开发落地提供标准化界面依据。",
          deliverable: "初版UI功能界面与场景规范。",
          note: "",
          subtasks: createDefaultSubtasks(true),
          memos: [],
          attachments: [],
        },
        {
          id: crypto.randomUUID(),
          title: "持续跟踪功能与体验",
          owner: "",
          dueDate: "2025-10-30",
          work: "持续开展软件全功能测试，梳理汇总BUG问题清单并跟进闭环修复，迭代优化产品功能逻辑、操作流程及整体用户使用体验，保障产品稳定性与实用性。",
          deliverable: "BUG闭环清单、迭代优化记录与体验改进结果。",
          note: "",
          subtasks: createDefaultSubtasks(true),
          memos: [],
          attachments: [],
        },
        {
          id: crypto.randomUUID(),
          title: "上线联想天禧跟踪用户体验",
          owner: "",
          dueDate: "2026-03-30",
          work: "跟进产品联想天禧平台上线全流程，上线后持续监测产品运行状态，收集用户使用反馈，动态跟踪、优化用户体验，保障产品线上稳定运行。",
          deliverable: "上线流程记录、运行监控结果与用户反馈闭环。",
          note: "",
          subtasks: createDefaultSubtasks(true),
          memos: [],
          attachments: [],
        },
      ],
    },
  ],
};

const uiState = {
  openCards: new Set(),
};

const summaryEl = document.getElementById("summary");
const modulesEl = document.getElementById("modulesContainer");
const searchInput = document.getElementById("searchInput");
const resetBtn = document.getElementById("resetBtn");
const cardTemplate = document.getElementById("cardTemplate");

let state = loadState();

function createDefaultSubtasks(isDone) {
  return [
    { id: crypto.randomUUID(), text: "工作内容已完成", done: isDone },
    { id: crypto.randomUUID(), text: "交付物已完成", done: isDone },
    { id: crypto.randomUUID(), text: "复盘归档已完成", done: isDone },
  ];
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(defaultData);
  try {
    const parsed = JSON.parse(raw);
    return normalizeState(parsed);
  } catch {
    return structuredClone(defaultData);
  }
}

function normalizeState(input) {
  if (!input || !Array.isArray(input.modules)) {
    return structuredClone(defaultData);
  }
  return {
    modules: input.modules.map((module) => ({
      id: module.id || crypto.randomUUID(),
      title: module.title || "未命名模块",
      description: module.description || "",
      cards: Array.isArray(module.cards)
        ? module.cards.map((card) => ({
            id: card.id || crypto.randomUUID(),
            title: card.title || "未命名项目",
            owner: card.owner || "",
            dueDate: normalizeDate(card.dueDate),
            work: card.work || "",
            deliverable: card.deliverable || "",
            note: card.note || "",
            subtasks: normalizeSubtasks(card.subtasks),
            memos: normalizeMemos(card.memos),
            attachments: normalizeAttachments(card.attachments),
          }))
        : [],
    })),
  };
}

function normalizeDate(dateStr) {
  if (!dateStr) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  if (/^\d{4}\.\d{2}\.\d{2}$/.test(dateStr)) {
    return dateStr.replaceAll(".", "-");
  }
  return "";
}

function normalizeSubtasks(subtasks) {
  if (!Array.isArray(subtasks) || subtasks.length === 0) {
    return createDefaultSubtasks(false);
  }
  return subtasks.map((task) => ({
    id: task.id || crypto.randomUUID(),
    text: task.text || "未命名支项",
    done: Boolean(task.done),
  }));
}

function normalizeMemos(memos) {
  if (!Array.isArray(memos)) return [];
  return memos
    .map((memo) => ({
      id: memo.id || crypto.randomUUID(),
      date: normalizeDate(memo.date) || today(),
      text: memo.text || "",
    }))
    .filter((memo) => memo.text.trim() !== "");
}

function normalizeAttachments(attachments) {
  if (!Array.isArray(attachments)) return [];
  return attachments
    .map((item) => ({
      id: item.id || crypto.randomUUID(),
      name: item.name || "未命名附件",
      type: item.type || "",
      dataUrl: item.dataUrl || "",
      link: item.link || "",
      uploadedAt: item.uploadedAt || new Date().toISOString(),
      size: Number(item.size || 0),
    }))
    .filter((item) => item.dataUrl || item.link);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function getAllCards() {
  return state.modules.flatMap((module) => module.cards);
}

function calcProgress(card) {
  const total = card.subtasks.length;
  if (!total) return 0;
  const done = card.subtasks.filter((task) => task.done).length;
  return Math.round((done / total) * 100);
}

function parseDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(`${dateStr}T00:00:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function getRisk(card) {
  const progress = calcProgress(card);
  if (progress >= 100) {
    return { level: "low", label: "风险已关闭" };
  }

  const due = parseDate(card.dueDate);
  if (!due) {
    return { level: "medium", label: "日期待确认" };
  }

  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const diffDays = Math.floor((due.getTime() - now.getTime()) / 86400000);

  if (diffDays < 0) {
    return { level: "high", label: "已逾期" };
  }
  if (diffDays <= 7) {
    return { level: "high", label: `临近到期 ${diffDays} 天` };
  }
  if (diffDays <= 15) {
    return { level: "medium", label: `关注 ${diffDays} 天` };
  }
  return { level: "low", label: "风险可控" };
}

function getRecentMemos(card, recentDays = 14) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return card.memos
    .filter((memo) => {
      const d = parseDate(memo.date);
      if (!d) return false;
      const diff = Math.floor((now.getTime() - d.getTime()) / 86400000);
      return diff >= 0 && diff <= recentDays;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

function getFilteredModules() {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) return state.modules;

  return state.modules
    .map((module) => ({
      ...module,
      cards: module.cards.filter((card) => {
        const text = [
          module.title,
          card.title,
          card.owner,
          card.work,
          card.deliverable,
          card.note,
          ...card.memos.map((memo) => memo.text),
          ...card.attachments.map((att) => `${att.name} ${att.link}`),
        ]
          .join(" ")
          .toLowerCase();
        return text.includes(q);
      }),
    }))
    .filter((module) => module.cards.length > 0);
}

function renderSummary() {
  const cards = getAllCards();
  const done = cards.filter((c) => calcProgress(c) >= 100).length;
  const highRisk = cards.filter((c) => getRisk(c).level === "high").length;
  const nearDue = cards.filter((c) => {
    const d = parseDate(c.dueDate);
    if (!d || calcProgress(c) >= 100) return false;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const diff = Math.floor((d.getTime() - now.getTime()) / 86400000);
    return diff >= 0 && diff <= 7;
  }).length;

  summaryEl.innerHTML = `
    <div class="summary-item"><strong>${cards.length}</strong><span>总项目卡片</span></div>
    <div class="summary-item"><strong>${done}</strong><span>已完成卡片</span></div>
    <div class="summary-item"><strong>${highRisk}</strong><span>高风险项</span></div>
    <div class="summary-item"><strong>${nearDue}</strong><span>7天内到期</span></div>
  `;
}

function renderModules() {
  const modules = getFilteredModules();
  modulesEl.innerHTML = "";

  modules.forEach((module) => {
    const section = document.createElement("section");
    section.className = "module";

    section.innerHTML = `
      <div class="module-head">
        <div>
          <h2>${escapeHtml(module.title)}</h2>
          <p>${escapeHtml(module.description)}（${module.cards.length} 项）</p>
        </div>
      </div>
      <div class="module-grid"></div>
    `;

    const grid = section.querySelector(".module-grid");
    module.cards.forEach((card) => {
      const cardNode = cardTemplate.content.firstElementChild.cloneNode(true);
      fillCard(cardNode, module.id, card);
      grid.appendChild(cardNode);
    });

    modulesEl.appendChild(section);
  });
}

function fillCard(node, moduleId, card) {
  node.dataset.cardId = card.id;
  node.dataset.moduleId = moduleId;

  const progress = calcProgress(card);
  const risk = getRisk(card);
  const recent = getRecentMemos(card);

  node.querySelector(".card-title").textContent = card.title;
  node.querySelector(".card-meta").textContent = `目标日期：${card.dueDate || "未设置"}`;
  node.querySelector(".progress-badge").textContent = `进度 ${progress}%`;

  const riskBadge = node.querySelector(".risk-badge");
  riskBadge.textContent = risk.label;
  riskBadge.classList.add(`risk-${risk.level}`);

  const recentEl = node.querySelector(".recent-memo");
  if (recent.length === 0) {
    recentEl.textContent = "近期备忘录：暂无";
  } else {
    const lines = recent.slice(0, 2).map((memo) => `${memo.date} · ${memo.text}`);
    recentEl.textContent = `近期备忘录：${lines.join(" ｜ ")}`;
  }

  const detail = node.querySelector("details");
  detail.open = uiState.openCards.has(card.id);

  detail.querySelector(".field-title").value = card.title;
  detail.querySelector(".field-due").value = card.dueDate;
  detail.querySelector(".field-work").value = card.work;
  detail.querySelector(".field-deliverable").value = card.deliverable;
  detail.querySelector(".field-note").value = card.note;
  detail.querySelector(".memo-date").value = today();

  renderSubtasks(detail, card);
  renderMemos(detail, card);
  renderAttachments(detail, card);
}

function renderSubtasks(detail, card) {
  const ul = detail.querySelector(".subtasks");
  ul.innerHTML = card.subtasks
    .map(
      (task) => `
      <li class="item-row" data-subtask-id="${task.id}">
        <div class="item-main">
          <input type="checkbox" class="toggle-subtask" ${task.done ? "checked" : ""} />
          <span class="${task.done ? "done-text" : ""}">${escapeHtml(task.text)}</span>
        </div>
        <button class="btn btn-mini remove-subtask" type="button">删除</button>
      </li>
    `,
    )
    .join("");
}

function renderMemos(detail, card) {
  const ul = detail.querySelector(".memos");
  if (card.memos.length === 0) {
    ul.innerHTML = "<li class='item-row'><span>暂无备忘录</span></li>";
    return;
  }

  const sorted = [...card.memos].sort((a, b) => (a.date < b.date ? 1 : -1));
  ul.innerHTML = sorted
    .map(
      (memo) => `
      <li class="item-row" data-memo-id="${memo.id}">
        <div>
          <strong>${memo.date}</strong>
          <div>${escapeHtml(memo.text)}</div>
        </div>
        <button class="btn btn-mini remove-memo" type="button">删除</button>
      </li>
    `,
    )
    .join("");
}

function renderAttachments(detail, card) {
  const ul = detail.querySelector(".attachments");
  if (card.attachments.length === 0) {
    ul.innerHTML = "<li class='item-row'><span>暂无附件</span></li>";
    return;
  }

  ul.innerHTML = card.attachments
    .map((att) => {
      const href = att.dataUrl || att.link;
      const sizeLabel = att.size ? ` (${Math.round(att.size / 1024)}KB)` : "";
      return `
        <li class="item-row" data-attachment-id="${att.id}">
          <div>
            <a class="attach-link" href="${escapeHtml(href)}" target="_blank" rel="noreferrer">${escapeHtml(att.name)}</a>
            <div class="hint">${escapeHtml(att.type || "link")}${sizeLabel}</div>
          </div>
          <button class="btn btn-mini remove-attachment" type="button">删除</button>
        </li>
      `;
    })
    .join("");
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function rerender() {
  renderSummary();
  renderModules();
}

function findCard(moduleId, cardId) {
  const module = state.modules.find((m) => m.id === moduleId);
  if (!module) return null;
  const card = module.cards.find((c) => c.id === cardId);
  if (!card) return null;
  return { module, card };
}

modulesEl.addEventListener("toggle", (event) => {
  if (event.target.matches("details.card-detail")) {
    const cardEl = event.target.closest(".project-card");
    if (!cardEl) return;
    const cardId = cardEl.dataset.cardId;
    if (event.target.open) {
      uiState.openCards.add(cardId);
    } else {
      uiState.openCards.delete(cardId);
    }
  }
});

modulesEl.addEventListener("click", async (event) => {
  const cardEl = event.target.closest(".project-card");
  if (!cardEl) return;

  const moduleId = cardEl.dataset.moduleId;
  const cardId = cardEl.dataset.cardId;
  const found = findCard(moduleId, cardId);
  if (!found) return;
  const { card } = found;
  const detail = cardEl.querySelector("details");

  if (event.target.classList.contains("save-card")) {
    card.title = detail.querySelector(".field-title").value.trim() || "未命名项目";
    card.dueDate = normalizeDate(detail.querySelector(".field-due").value);
    card.work = detail.querySelector(".field-work").value.trim();
    card.deliverable = detail.querySelector(".field-deliverable").value.trim();
    card.note = detail.querySelector(".field-note").value.trim();
    saveState();
    rerender();
  }

  if (event.target.classList.contains("toggle-subtask")) {
    const row = event.target.closest("[data-subtask-id]");
    const task = card.subtasks.find((item) => item.id === row?.dataset.subtaskId);
    if (!task) return;
    task.done = event.target.checked;
    saveState();
    rerender();
  }

  if (event.target.classList.contains("add-subtask")) {
    detail.querySelector(".subtask-adder").classList.toggle("hidden");
  }

  if (event.target.classList.contains("confirm-subtask")) {
    const input = detail.querySelector(".new-subtask-input");
    const text = input.value.trim();
    if (!text) return;
    card.subtasks.push({ id: crypto.randomUUID(), text, done: false });
    input.value = "";
    saveState();
    rerender();
  }

  if (event.target.classList.contains("remove-subtask")) {
    const row = event.target.closest("[data-subtask-id]");
    card.subtasks = card.subtasks.filter((task) => task.id !== row?.dataset.subtaskId);
    saveState();
    rerender();
  }

  if (event.target.classList.contains("add-memo")) {
    const date = normalizeDate(detail.querySelector(".memo-date").value) || today();
    const text = detail.querySelector(".memo-text").value.trim();
    if (!text) return;
    card.memos.push({ id: crypto.randomUUID(), date, text });
    detail.querySelector(".memo-text").value = "";
    saveState();
    rerender();
  }

  if (event.target.classList.contains("remove-memo")) {
    const row = event.target.closest("[data-memo-id]");
    card.memos = card.memos.filter((memo) => memo.id !== row?.dataset.memoId);
    saveState();
    rerender();
  }

  if (event.target.classList.contains("add-link")) {
    const nameInput = detail.querySelector(".attach-name");
    const urlInput = detail.querySelector(".attach-url");
    const name = nameInput.value.trim();
    const link = urlInput.value.trim();
    if (!name || !link) return;
    card.attachments.push({
      id: crypto.randomUUID(),
      name,
      type: "manual-link",
      link,
      dataUrl: "",
      size: 0,
      uploadedAt: new Date().toISOString(),
    });
    nameInput.value = "";
    urlInput.value = "";
    saveState();
    rerender();
  }

  if (event.target.classList.contains("remove-attachment")) {
    const row = event.target.closest("[data-attachment-id]");
    card.attachments = card.attachments.filter((att) => att.id !== row?.dataset.attachmentId);
    saveState();
    rerender();
  }
});

modulesEl.addEventListener("change", async (event) => {
  if (!event.target.classList.contains("upload-input")) return;

  const cardEl = event.target.closest(".project-card");
  if (!cardEl) return;
  const moduleId = cardEl.dataset.moduleId;
  const cardId = cardEl.dataset.cardId;
  const found = findCard(moduleId, cardId);
  if (!found) return;

  const files = Array.from(event.target.files || []);
  if (files.length === 0) return;

  for (const file of files) {
    if (file.size > 1.5 * 1024 * 1024) {
      alert(`附件 ${file.name} 超过 1.5MB，未加入本地缓存。`);
      continue;
    }

    const dataUrl = await fileToDataUrl(file);
    found.card.attachments.push({
      id: crypto.randomUUID(),
      name: file.name,
      type: file.type || "file",
      size: file.size,
      uploadedAt: new Date().toISOString(),
      dataUrl,
      link: "",
    });
  }

  event.target.value = "";
  saveState();
  rerender();
});

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("file read failed"));
    reader.readAsDataURL(file);
  });
}

searchInput.addEventListener("input", rerender);

resetBtn.addEventListener("click", () => {
  const ok = confirm("将覆盖当前所有编辑内容，恢复为原文档初始内容。是否继续？");
  if (!ok) return;
  state = structuredClone(defaultData);
  uiState.openCards.clear();
  saveState();
  rerender();
});

saveState();
rerender();
