(() => {
  "use strict";
  const rows = window.ASSESSMENT_ROWS;
  const titles = {
    "4":"Context of the Organization","5":"Leadership","6":"Planning","7":"Support",
    "8":"Operation","9":"Performance Evaluation","10":"Improvement",
    "A.2":"Policies Related to AI","A.3":"Internal Organization","A.4":"Resources for AI Systems",
    "A.5":"Assessing Impacts of AI Systems","A.6":"AI System Life Cycle","A.7":"Data for AI Systems",
    "A.8":"Information for Interested Parties","A.9":"Use of AI Systems","A.10":"Third-Party and Customer Relationships"
  };
  const labels = {unrated:"Unrated",yes:"Yes",partial:"Partial",no:"No",na:"N/A"};
  const key = "aims-42001-assessment-v1";
  const byId = id => document.getElementById(id);
  byId("progress").max = rows.length;
  const groupKey = ref => ref.startsWith("A.") ? ref.split(".").slice(0,2).join(".") : ref.split(".")[0];
  const groups = [...new Set(rows.map(r => groupKey(r.ref)))];
  let saved = {};
  try {
    const value = JSON.parse(localStorage.getItem(key) || "{}");
    for (const r of rows) {
      const entry = value[r.ref];
      if (entry && typeof entry === "object") saved[r.ref] = {
        rating: Object.hasOwn(labels, entry.rating) ? entry.rating : "unrated",
        note: typeof entry.note === "string" ? entry.note : ""
      };
    }
  } catch {}
  const entryFor = ref => saved[ref] || {rating:"unrated",note:""};
  const persist = () => {
    try { localStorage.setItem(key, JSON.stringify(saved)); }
    catch { byId("storageNotice").textContent = "Browser storage is unavailable. Export your work before leaving."; }
  };
  const element = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const option = (value, text) => {
    const el = element("option", "", text); el.value = value; return el;
  };
  for (const g of groups) byId("section").append(option(g, g + " · " + titles[g]));
  function updateScore() {
    const counts = {unrated:0,yes:0,partial:0,no:0,na:0};
    for (const r of rows) counts[entryFor(r.ref).rating]++;
    const reviewed = rows.length - counts.unrated;
    const applicable = rows.length - counts.na;
    const percent = applicable && reviewed ? Math.round((2*counts.yes + counts.partial)/(2*applicable)*100) : null;
    byId("score").textContent = percent === null ? "—" : percent + "%";
    byId("band").textContent = percent === null ? "No applicable ratings yet" :
      (percent < 50 ? "Initial" : percent < 75 ? "Developing" : percent < 90 ? "Established" : "High score") + (counts.unrated ? " · Provisional" : "");
    byId("progress").value = reviewed;
    byId("progressText").textContent = reviewed + " of " + rows.length + " reviewed";
    byId("totals").replaceChildren(...Object.keys(labels).map(k => element("span","total",labels[k] + " " + counts[k])));
  }
  function render() {
    const search = byId("search").value.trim().toLowerCase();
    const section = byId("section").value, status = byId("status").value;
    const filtered = rows.filter(r =>
      (!section || groupKey(r.ref) === section) &&
      (!status || entryFor(r.ref).rating === status) &&
      (!search || [r.ref,r.question,r.evidence,titles[groupKey(r.ref)]].join(" ").toLowerCase().includes(search))
    );
    const host = byId("items"); host.replaceChildren();
    byId("resultCount").textContent = filtered.length + " of " + rows.length + " items shown";
    if (!filtered.length) { host.append(element("p","","No items match your filters.")); return; }
    for (const g of groups) {
      const list = filtered.filter(r => groupKey(r.ref) === g);
      if (!list.length) continue;
      const group = element("details","group");
      group.open = Boolean(search || section || status) && g === groupKey(filtered[0].ref);
      group.addEventListener("toggle", () => {
        if (!group.open) return;
        for (const other of host.querySelectorAll("details.group[open]")) {
          if (other !== group) other.open = false;
        }
      });
      const heading = element("summary");
      heading.append(element("span","group-code",g),element("span","",titles[g]),element("span","group-count",list.length + " items"));
      group.append(heading);
      for (const r of list) {
        const state = entryFor(r.ref);
        const item = element("div","item"); item.dataset.rating = state.rating;
        const content = element("div");
        content.append(element("span","ref",r.ref),element("p","question",r.question),element("p","evidence","Evidence examples: " + r.evidence));
        const rating = element("div","rating"), label = element("label","","Rating");
        const select = element("select");
        select.setAttribute("aria-label","Rating for " + r.ref);
        for (const [k,v] of Object.entries(labels)) select.append(option(k,v));
        select.value = state.rating; label.append(select); rating.append(label);
        const notes = element("details","notes"), noteSummary = element("summary","","Evidence notes / justification");
        const field = element("textarea"); field.value = state.note;
        field.placeholder = "Record an evidence reference or justification. Avoid personal or confidential data.";
        field.setAttribute("aria-label","Evidence notes for " + r.ref);
        const warning = element("p","warning","N/A requires a justification.");
        warning.hidden = state.rating !== "na" || Boolean(state.note.trim());
        notes.open = !warning.hidden; notes.append(noteSummary,field,warning);
        const saveItem = () => {
          saved[r.ref] = {rating:select.value,note:field.value};
          item.dataset.rating = select.value; persist(); updateScore();
          warning.hidden = select.value !== "na" || Boolean(field.value.trim());
        };
        select.addEventListener("change", () => {
          saveItem();
          if (select.value === "na") notes.open = true;
          if (status) render();
        });
        field.addEventListener("input",saveItem);
        item.append(content,rating,notes); group.append(item);
      }
      host.append(group);
    }
  }
  byId("search").addEventListener("input",render);
  byId("section").addEventListener("change",render);
  byId("status").addEventListener("change",render);
  byId("reset").addEventListener("click",() => {
    if (!confirm("Clear all ratings and notes saved in this browser?")) return;
    saved = {}; persist(); updateScore(); render();
  });
  byId("export").addEventListener("click",() => {
    const cell = value => {
      let s = String(value ?? "");
      if (/^[\s]*[=+@-]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g,'""') + '"';
    };
    const data = [["Reference","Section","Question","Evidence examples","Rating","Notes"],
      ...rows.map(r => [r.ref,titles[groupKey(r.ref)],r.question,r.evidence,labels[entryFor(r.ref).rating],entryFor(r.ref).note])];
    const blob = new Blob(["\ufeff" + data.map(row => row.map(cell).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"});
    const url = URL.createObjectURL(blob), link = element("a");
    link.href = url; link.download = "ai-management-assessment.csv"; link.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  });
  updateScore(); render();
})();
