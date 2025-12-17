import loginPage from '../pages/LoginPage';

describe('Login Feature E2E Tests', () => {
    
    // Chạy trước mỗi test case
    beforeEach(() => {
        loginPage.visit();
    });

    // --- Yêu cầu (d): Test UI elements interactions (0.5 điểm) 
    it('REQ-d: Should display all UI elements correctly on load', () => {
        loginPage.usernameInput.should('be.visible').and('be.empty');
        loginPage.passwordInput.should('be.visible').and('be.empty');
        loginPage.loginButton.should('be.visible').and('not.be.disabled');
    });
    // --- Yêu cầu (a): Test complete login flow  (1 điểm)
    it('REQ-a & REQ-c: Should login successfully with valid credentials', () => {
        // Nhập đúng thông tin
        loginPage.submitLogin('testuser', 'Test123456');

        // Kiểm tra thông báo thành công (nếu có)
        loginPage.successMessage.should('be.visible')
            .and('contain', 'Đăng nhập thành công');

        // Kiểm tra chuyển hướng URL (Quan trọng nhất của flow)
        cy.url().should('include', '/dashboard');

        // (Optional): Kiểm tra session/cookie đã được lưu
        cy.window().its('localStorage.token').should('exist');
    });
    // Yêu cầu (b): Test validation messages (0.5 điểm) 
    it('REQ-b: Should show validation error when username is invalid (too short)', () => {
        // Giả sử logic validation: username phải > 3 ký tự
        loginPage.usernameInput.type('ab'); 
        loginPage.passwordInput.type('123');
        loginPage.loginButton.click();

        // Kiểm tra message lỗi hiển thị
        loginPage.usernameError.should('be.visible')
            .and('contain', 'Username too short'); // Text tùy chỉnh theo app của bạn
    });

    it('REQ-b: Should handle empty fields submission', () => {
        loginPage.loginButton.click();
        
        // Kiểm tra input có state invalid hoặc hiển thị lỗi bắt buộc
        loginPage.usernameInput.should('have.class', 'error'); // Hoặc check message lỗi
    });

    //  Yêu cầu (c): Test error flows (0.5 điểm)
    it('REQ-c: Should show error message with invalid credentials', () => {
        // Nhập user đúng nhưng sai pass
        loginPage.submitLogin('testuser', 'WrongPass123');

        // Không chuyển trang và hiện lỗi
        cy.url().should('not.include', '/dashboard');
        // Giả sử app hiện lỗi chung hoặc lỗi username/pass
        cy.get('body').should('contain', 'Sai tên đăng nhập hoặc mật khẩu'); 
    });

});