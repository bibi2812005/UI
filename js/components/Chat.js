class Chat {
  constructor() {
    this.chatForm = document.querySelector("#chatForm");
    this.chatText = document.querySelector("#chatText");
    this.messages = document.querySelector("#messages");
    this.summarizeBtn = document.querySelector("#summarizeBtn");

    this.init();
  }

  init() {
    if (this.chatForm) {
      this.chatForm.addEventListener("submit", (e) => this.handleChat(e));
    }
    if (this.summarizeBtn) {
      this.summarizeBtn.addEventListener("click", () => this.handleSummarize());
    }
  }

  handleChat(event) {
    event.preventDefault();
    if (!this.chatText || !this.messages) return;
    
    const text = this.chatText.value.trim();
    if (!text) return;
    
    this.messages.insertAdjacentHTML("beforeend", `<div class="msg user">${text}</div>`);
    this.chatText.value = "";
    
    setTimeout(() => {
      this.messages.insertAdjacentHTML("beforeend", `<div class="msg ai">Mình đã tìm context trong tài liệu được chọn. Kết quả demo: nội dung liên quan nhất nằm ở phần kiến trúc backend, storage policy và business rule về JWT/Redis.</div>`);
      this.messages.scrollTop = this.messages.scrollHeight;
    }, 500);
  }

  handleSummarize() {
    if (!this.messages) return;
    this.messages.insertAdjacentHTML("beforeend", `<div class="msg ai">Bản tóm tắt demo: tài liệu mô tả mục tiêu lưu trữ tập trung, quản lý tài liệu, AI RAG, group collaboration, storage quota và payment upgrade.</div>`);
    UI.showToast("AI summary đã được lưu vào chat history.");
  }
}
