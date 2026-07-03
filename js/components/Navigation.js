class Navigation {
  constructor() {
    this.navButtons = document.querySelectorAll(".nav-btn");
    this.jumpButtons = document.querySelectorAll("[data-page-jump]");
    
    this.init();
  }

  init() {
    this.navButtons.forEach(btn => {
      btn.addEventListener("click", () => this.setPage(btn.dataset.page));
    });
    this.jumpButtons.forEach(btn => {
      btn.addEventListener("click", () => this.setPage(btn.dataset.pageJump));
    });

    // Special quick actions
    const openChatQuick = document.querySelector("#openChatQuick");
    if (openChatQuick) {
      openChatQuick.addEventListener("click", () => this.setPage("ai"));
    }
  }

  setPage(page) {
    document.querySelectorAll(".page").forEach(item => item.classList.remove("active"));
    const targetPage = document.querySelector(`#page-${page}`);
    if (targetPage) {
      targetPage.classList.add("active");
    }
    
    this.navButtons.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.page === page);
    });
    
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
