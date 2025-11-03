import { expect } from '@playwright/test';

// Page Object da LandingPage: encapsula ações de UI e validações do fluxo de leads.
// Observação: o arquivo se chama "LendingPage.js" mas a classe exportada é "LandingPage". Considere padronizar para evitar confusão.
export class LandingPage {
    constructor(page) {
        this.page = page;
    }

    async visit() {
        await this.page.goto('/');
    }

    async openLeadModal() {
        await this.page.getByRole('button', { name: /Aperte o play/ }).click()
        await expect(
            this.page.getByTestId('modal').getByRole('heading')
        ).toHaveText('Fila de espera ')
    }

    async submitLeadForm(name, email) {
        await this.page.locator('#name').fill(name)
        await this.page.getByPlaceholder('Informe seu email').fill(email)
        await this.page.getByTestId('modal')    
            .getByText('Quero entrar na fila').click()
    }

    async alertHaveText(target) {
        await expect(this.page.locator('.alert')).toHaveText(target)
    }
}