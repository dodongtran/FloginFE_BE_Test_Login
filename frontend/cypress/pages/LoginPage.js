class LoginPage {
    // --- 1. Selectors (Khai báo phần tử UI) ---
    get usernameInput() { return cy.get('[data-testid="username-input"]'); }
    get passwordInput() { return cy.get('[data-testid="password-input"]'); }
    get loginButton() { return cy.get('[data-testid="login-button"]'); }
    
    // Các thông báo (Messages/Errors)
    get successMessage() { return cy.get('[data-testid="login-message"]'); }
    get usernameError() { return cy.get('[data-testid="username-error"]'); }
    get generalError() { return cy.get('[data-testid="error-message"]'); } // Ví dụ cho lỗi chung

    // --- 2. Methods (Hành động) ---
    visit() {
        cy.visit('/'); // Dùng baseUrl đã config
    }

    // Hàm điền form và submit
    submitLogin(username, password) {
        if (username) this.usernameInput.type(username);
        if (password) this.passwordInput.type(password);
        this.loginButton.click();
    }
}

export default new LoginPage();