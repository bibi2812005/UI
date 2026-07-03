class UI {
  static icon(name) {
    return `<i data-lucide="${name}"></i>`;
  }

  static showToast(message) {
    const toast = document.querySelector("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  }

  static refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  static renderDocs(target, items) {
    const el = document.querySelector(target);
    if (!el) return;
    el.innerHTML = items.map(doc => `
      <div class="doc-row">
        <span class="file-icon">${UI.icon(doc.icon)}</span>
        <div class="doc-title">
          <strong>${doc.title}</strong>
          <span>${doc.date} · Owner: ThangDND</span>
        </div>
        <span class="badge ${doc.status === "Trash" ? "red" : doc.status === "Ready" ? "green" : ""} hide-sm">${doc.type}</span>
        <span class="muted hide-sm">${doc.size}</span>
        <button class="ghost-btn hide-sm" data-preview="${doc.title}">${UI.icon("eye")}Preview</button>
      </div>
    `).join("");
    UI.refreshIcons();
  }

  static renderHistory() {
    const el = document.querySelector("#historyRows");
    if (!el) return;
    el.innerHTML = histories.map(row => `
      <div class="doc-row">
        <span class="file-icon">${UI.icon("activity")}</span>
        <div class="doc-title"><strong>${row[0]}</strong><span>${row[1]}</span></div>
        <span class="muted hide-sm">${row[2]}</span>
        <span class="badge green hide-sm">${row[3]}</span>
        <button class="ghost-btn hide-sm">${UI.icon("list-filter")}Detail</button>
      </div>
    `).join("");
    UI.refreshIcons();
  }

  static renderAdmin() {
    const el = document.querySelector("#adminRows");
    if (!el) return;
    el.innerHTML = users.map(row => `
      <div class="doc-row">
        <span class="file-icon">${UI.icon("user")}</span>
        <div class="doc-title"><strong>${row[0]}</strong><span>${row[1]}</span></div>
        <span class="badge ${row[2] === "Locked" ? "red" : "green"} hide-sm">${row[2]}</span>
        <span class="muted hide-sm">${row[3]}</span>
        <button class="ghost-btn hide-sm">${UI.icon(row[2] === "Locked" ? "unlock" : "lock")}Toggle</button>
      </div>
    `).join("");
    UI.refreshIcons();
  }
}
