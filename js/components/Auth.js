class Auth {
  constructor() {
    this.loginForm = document.querySelector("#loginForm");
    this.registerDemoBtn = document.querySelector("#registerDemo");
    this.logoutBtn = document.querySelector("#logout");
    this.loginSection = document.querySelector("#login");
    this.appSection = document.querySelector("#app");

    this.init();
  }

  init() {
    if (this.loginForm) {
      this.loginForm.addEventListener("submit", (e) => this.handleLogin(e));
    }
    if (this.registerDemoBtn) {
      this.registerDemoBtn.addEventListener("click", () => this.handleRegisterDemo());
    }
    if (this.logoutBtn) {
      this.logoutBtn.addEventListener("click", () => this.handleLogout());
    }
  }

  handleLogin(event) {
    event.preventDefault();
    if (this.loginSection && this.appSection) {
      this.loginSection.classList.add("hidden");
      this.appSection.classList.remove("hidden");
    }
    UI.showToast("Đăng nhập thành công. JWT đã được cấp trong prototype.");
    UI.refreshIcons();
  }

  handleRegisterDemo() {
    UI.showToast("OTP 6 chữ số đã được gửi demo. Rule: hết hạn sau 5 phút, resend sau 60 giây.");
  }

  handleLogout() {
    if (this.loginSection && this.appSection) {
      this.appSection.classList.add("hidden");
      this.loginSection.classList.remove("hidden");
    }
    UI.showToast("Đăng xuất thành công. JWT demo đã đưa vào Redis blacklist.");
  }
}
