import { expect } from '@playwright/test';

export class LoginPage {
    constructor(page) {
        this.page = page;
    }
    async visit() {
        await this.page.goto('/admin/login');
        const loginFormm = this.page.locator('.login-form')
        await expect(loginFormm).toBeVisible();
    }

    async submitLoginForm(email, password) {
        await this.page.getByPlaceholder('E-mail').fill(email);
        await this.page.getByPlaceholder('Senha').fill(password);
        await this.page.getByText('Entrar').click();
    }
    
    async alertEmailHaveText(text){
        const alert = this.page.locator('.email-alert')
        await expect(alert).toHaveText(text)
    }
     async alertHaveText(text){
        const alert = this.page.locator('span[class$=alert]')
        await expect(alert).toHaveText(text)
    }

}