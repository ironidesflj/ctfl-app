(() => {
  const host = location.hostname;
  const app = {
    "ctfl-app.vercel.app": "synapse",
    "ranvier-seven.vercel.app": "ranvier",
    "noos.study": "hub",
  }[host];
  if (!app || window.__noosMetrics) return;
  window.__noosMetrics = true;
  const key = "noos.metrics.v1",
    url = "https://cortex.noos.study/events";
  const params = new URLSearchParams(location.search);
  const source = params.get("utm_source");
  const content = params.get("utm_content") || "";
  const formats = new Map([
    ["linkedin", ["organic_social", "texto"]],
    ["instagram", ["organic_social", "carrossel", "quiz"]],
    ["reddit", ["organic_social", "texto"]],
    ["youtube", ["video", "video"]],
    ["tiktok", ["video", "video"]],
    ["telegram", ["messaging", "quiz", "texto"]],
    ["newsletter", ["email", "email"]],
    ["google", ["referral", "pagina"]],
  ]);
  const [medium, ...allowed] = formats.get(source) || [];
  const legacy = source === "linkedin";
  const match = legacy ? null : /^v2_([a-z]+)_(.+)$/.exec(content);
  const topic = legacy ? content : match && allowed.includes(match[1]) ? match[2] : "";
  const variant = legacy ? content : source + "_" + content;
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const tagged =
    medium &&
    params.get("utm_medium") === medium &&
    keys.every((k) => params.getAll(k).length === 1);
  const marked =
    tagged &&
    app === "synapse" &&
    params.get("utm_campaign") === "ctfl_fundamentos" &&
    /^(desafio|explicacao)_ctfl_(00001|00006|00010|00019)(_direto)?$/.test(topic);
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch {
      return null;
    }
  };
  const save = (x) => {
    try {
      if (x) localStorage.setItem(key, JSON.stringify(x));
      else localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  };
  const uuid = () => crypto.randomUUID();
  let busy = false,
    timer;
  async function flush() {
    const s = read();
    if (!s || busy || !navigator.onLine) return;
    const events = s.events.filter((e) => Date.now() - e.at < 86340000);
    if (!events.length && !s.erase) return;
    busy = true;
    try {
      const r = await fetch(url, {
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        keepalive: true,
        signal: AbortSignal.timeout(12000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          schema: 1,
          installation: s.installation,
          ...(s.erase ? { erase: true } : { events }),
        }),
      });
      const current = read();
      if (!r.ok || current?.installation !== s.installation) return;
      if (s.erase) {
        save(null);
        display();
      } else if (!current.erase) {
        current.events = current.events.filter(
          (e) => !events.some((x) => x.id === e.id) && Date.now() - e.at < 86340000
        );
        save(current);
      }
    } catch {
      /* A falha de coleta não interrompe o estudo. */
    } finally {
      busy = false;
      const next = read();
      if (next && (next.erase || next.events.length)) schedule(60000);
    }
  }
  function schedule(delay) {
    if (!timer)
      timer = setTimeout(() => {
        timer = null;
        void flush();
      }, delay);
  }
  function track(type, detail = {}) {
    try {
      const s = read();
      if (!s || s.erase) return;
      const e = { type, id: uuid(), at: Date.now() };
      if (type === "open" && marked && !s.originSet && !s.first && s.campaignConsent) {
        s.campaign = variant;
        s.acquired = e.at;
      }
      if (type === "open") s.originSet = true;
      if (s.campaign && e.at >= s.acquired && e.at - s.acquired < 35 * 86400000)
        e.campaign = s.campaign;
      if (type === "answer") {
        if (!detail.q) return;
        e.q = detail.q;
        e.ok = detail.ok;
        s.first ??= e.at;
        e.first = s.first;
      }
      if (type === "click") e.target = detail.target;
      if (type === "start") {
        s.attempt = uuid();
        e.attempt = s.attempt;
      }
      if (type === "finish") {
        if (!s.attempt) return;
        e.attempt = s.attempt;
        delete s.attempt;
      }
      s.events = [...s.events.filter((x) => e.at - x.at < 86340000), e].slice(-50);
      if (save(s)) schedule(15000);
    } catch {
      /* Armazenamento opcional. */
    }
  }
  function display() {
    const s = read();
    for (const btn of document.querySelectorAll("[data-noos-metrics]")) {
      const pt = btn.lang === "pt";
      btn.textContent = s?.erase
        ? pt
          ? "Exclusão pendente · tentar novamente"
          : "Deletion pending · retry"
        : s
          ? pt
            ? "Desativar e apagar dados"
            : "Turn off and erase data"
          : pt
            ? "Ativar métricas opcionais"
            : "Enable optional metrics";
      btn.setAttribute("aria-pressed", String(!!s && !s.erase));
    }
  }
  window.addEventListener("noos:metrics", (e) => track(e.detail.type, e.detail));
  document.addEventListener("click", (event) => {
    const btn = event.target.closest?.("[data-noos-metrics]");
    if (btn) {
      const s = read();
      if (s) {
        save({ installation: s.installation, events: [], erase: true });
        void flush();
      } else if (save({ installation: uuid(), events: [], campaignConsent: true })) track("open");
      display();
      return;
    }
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    if (app === "hub") {
      const target = { "ctfl-app.vercel.app": "synapse", "ranvier-seven.vercel.app": "ranvier" }[
        link.hostname
      ];
      if (target) track("click", { target });
    } else if (link.hostname === "noos.study" && link.pathname.includes("/q/")) track("community");
    else if (
      ["learn.microsoft.com", "docs.databricks.com", "istqb.org", "www.istqb.org"].includes(
        link.hostname
      )
    )
      track("reference");
  });
  window.addEventListener("noos:settings", display);
  window.addEventListener("storage", display);
  window.addEventListener("online", flush);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) void flush();
  });
  display();
  if (read()?.erase) void flush();
  else track("open");
})();
