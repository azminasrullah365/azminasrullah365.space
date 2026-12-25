(() => {
  "use strict";
  const config = JSON.parse(document.getElementById("study-data").textContent);
  const {key, groups} = config;
  const byId = id => document.getElementById(id);
  const labels = {unrated:"Not reviewed", yes:"Yes", partial:"Partial", no:"No", na:"N/A"};
  const all = groups.flatMap(group => group.items.map(item => ({...item, group:group.title})));
  let saved = {};
  try {
    const data = JSON.parse(localStorage.getItem(key) || "{}");
    for (const item of all) {
      const value = data[item.ref];
      if (value && typeof value === "object") saved[item.ref] = {
        rating: Object.hasOwn(labels,value.rating) ? value.rating : "unrated",
        note: typeof value.note === "string" ? value.note : ""
      };
    }
  } catch {}
  const state = ref => saved[ref] || {rating:"unrated",note:""};
  const persist = () => {
    try { localStorage.setItem(key,JSON.stringify(saved)); }
    catch { byId("storageNotice").textContent = "Browser storage is unavailable. Your changes will last only while this page is open."; }
  };
  const el = (tag,cls,text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  function updateProgress() {
    const counts = {unrated:0,yes:0,partial:0,no:0,na:0};
    for (const item of all) counts[state(item.ref).rating]++;
    const reviewed = all.length - counts.unrated;
    byId("progress").max = all.length;
    byId("progress").value = reviewed;
    byId("progressText").textContent = reviewed + " of " + all.length + " reviewed";
    byId("totals").replaceChildren(...Object.entries(labels).map(([k,v]) => el("span","total",v + " " + counts[k])));
  }
  function render() {
    const query = byId("search").value.trim().toLowerCase();
    const host = byId("items");
    host.replaceChildren();
    let shown = 0;
    for (const group of groups) {
      const matches = group.items.filter(item => [group.title,item.ref,item.question,item.hint].join(" ").toLowerCase().includes(query));
      if (!matches.length) continue;
      shown += matches.length;
      const details = el("details","group");
      const summary = el("summary");
      summary.append(el("span","group-code",group.code),el("span","",group.title),el("span","group-count",matches.length + " items"));
      details.append(summary);
      details.open = Boolean(query);
      details.addEventListener("toggle", () => {
        if (!details.open || query) return;
        for (const other of host.querySelectorAll("details.group[open]")) if (other !== details) other.open = false;
      });
      for (const item of matches) {
        const value = state(item.ref);
        const row = el("div","item");
        row.dataset.rating = value.rating;
        const text = el("div");
        text.append(el("span","ref",item.ref),el("p","question",item.question),el("p","evidence",item.hint));
        const label = el("label","","Assessment");
        const select = el("select");
        select.setAttribute("aria-label","Assessment for " + item.ref);
        for (const [k,v] of Object.entries(labels)) {
          const option = el("option","",v); option.value = k; select.append(option);
        }
        select.value = value.rating;
        label.append(select);
        const notes = el("details","notes");
        const noteLabel = el("summary","","Study notes");
        const field = el("textarea");
        field.value = value.note;
        field.placeholder = "Add a short explanation or a topic to revisit.";
        field.setAttribute("aria-label","Study notes for " + item.ref);
        notes.append(noteLabel,field);
        const save = () => {
          saved[item.ref] = {rating:select.value,note:field.value};
          row.dataset.rating = select.value;
          persist(); updateProgress();
        };
        select.addEventListener("change",save);
        field.addEventListener("input",save);
        row.append(text,label,notes); details.append(row);
      }
      host.append(details);
    }
    byId("resultCount").textContent = shown + " of " + all.length + " questions shown";
    if (!shown) host.append(el("p","","No questions match your search."));
  }
  byId("search").addEventListener("input",render);
  byId("reset").addEventListener("click",() => {
    if (!confirm("Clear the study ratings and notes saved for this guide?")) return;
    saved = {}; persist(); updateProgress(); render();
  });
  updateProgress(); render();
})();