// js/app.js

document.addEventListener("DOMContentLoaded", () => {
  // Initialize UI basic renders
  UI.renderHistory();
  UI.renderAdmin();
  UI.refreshIcons();

  // Initialize components
  const auth = new Auth();
  const navigation = new Navigation();
  const documentManager = new DocumentManager();
  const chat = new Chat();
  const flashcard = new Flashcard();

  // Miscellaneous Event Listeners
  const createGroupBtn = document.querySelector("#createGroup");
  if (createGroupBtn) {
    createGroupBtn.addEventListener("click", () => UI.showToast("Group mới đã tạo: ID random 6 ký tự, password tối thiểu 5 ký tự."));
  }

  const syncStorageBtn = document.querySelector("#syncStorage");
  if (syncStorageBtn) {
    syncStorageBtn.addEventListener("click", () => UI.showToast("Đã đồng bộ usage từ cloud storage và MySQL metadata."));
  }

  const lockUserBtn = document.querySelector("#lockUser");
  if (lockUserBtn) {
    lockUserBtn.addEventListener("click", () => UI.showToast("Admin action recorded: khóa user nghi vấn và lưu lý do khóa."));
  }

  document.querySelectorAll("[data-pay]").forEach(btn => {
    btn.addEventListener("click", () => UI.showToast(`Payment request created: ${btn.dataset.pay}. Quota chỉ cập nhật khi SUCCESS.`));
  });
});
