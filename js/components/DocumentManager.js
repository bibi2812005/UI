class DocumentManager {
  constructor() {
    this.uploadModal = document.querySelector("#uploadModal");
    this.uploadForm = document.querySelector("#uploadForm");
    this.closeUploadBtn = document.querySelector("#closeUpload");
    this.globalSearch = document.querySelector("#globalSearch");
    this.filters = document.querySelectorAll("#docFilters .filter");

    this.init();
  }

  init() {
    // Open upload
    document.querySelectorAll("[data-upload], #openUpload, #dashboardUpload, #dropUpload").forEach(btn => {
      btn.addEventListener("click", () => this.openUpload());
    });

    // Close upload
    if (this.closeUploadBtn) {
      this.closeUploadBtn.addEventListener("click", () => this.closeUpload());
    }
    if (this.uploadModal) {
      this.uploadModal.addEventListener("click", (event) => {
        if (event.target.id === "uploadModal") this.closeUpload();
      });
    }

    // Upload form
    if (this.uploadForm) {
      this.uploadForm.addEventListener("submit", (e) => this.handleUpload(e));
    }

    // Search
    if (this.globalSearch) {
      this.globalSearch.addEventListener("input", (e) => this.handleSearch(e));
    }

    // Filters
    this.filters.forEach(btn => {
      btn.addEventListener("click", () => this.handleFilter(btn));
    });

    // Document preview
    document.addEventListener("click", (event) => {
      const preview = event.target.closest("[data-preview]");
      if (preview) {
        UI.showToast(`Preview mở tài liệu: ${preview.dataset.preview}`);
      }
    });

    // Initial renders
    UI.renderDocs("#recentDocs", docs.slice(0, 4));
    UI.renderDocs("#allDocs", docs);
  }

  openUpload() {
    if (!this.uploadModal) return;
    this.uploadModal.classList.remove("hidden");
    const progress = document.querySelector("#uploadProgress");
    const bar = document.querySelector("#uploadBar");
    const pct = document.querySelector("#uploadPct");
    
    if(progress) progress.classList.add("hidden");
    if(bar) bar.style.width = "0%";
    if(pct) pct.textContent = "0%";
  }

  closeUpload() {
    if (!this.uploadModal) return;
    this.uploadModal.classList.add("hidden");
  }

  handleUpload(event) {
    event.preventDefault();
    const progress = document.querySelector("#uploadProgress");
    const bar = document.querySelector("#uploadBar");
    const pct = document.querySelector("#uploadPct");
    
    if (progress) progress.classList.remove("hidden");
    
    let value = 0;
    const timer = setInterval(() => {
      value += 20;
      if (bar) bar.style.width = `${value}%`;
      if (pct) pct.textContent = `${value}%`;
      
      if (value >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          this.closeUpload();
          UI.showToast("Upload thành công: file đã lưu lên cloud và metadata đã lưu DB.");
        }, 450);
      }
    }, 260);
  }

  handleSearch(event) {
    const value = event.target.value.toLowerCase();
    const filtered = docs.filter(doc => doc.title.toLowerCase().includes(value) || doc.type.toLowerCase().includes(value));
    UI.renderDocs("#recentDocs", filtered.slice(0, 4));
    UI.renderDocs("#allDocs", filtered);
  }

  handleFilter(btn) {
    this.filters.forEach(item => item.classList.remove("active"));
    btn.classList.add("active");
    const type = btn.dataset.filter;
    UI.renderDocs("#allDocs", type === "All" ? docs : docs.filter(doc => doc.type === type));
  }
}
