const { expect } = require('@playwright/test')

export class AgentsPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async buttonNewAgent() {
        await this.p.getByRole('button', { name: 'Novo agente' }).click()
        await this.p.getByText('Cadastrar Novo Agente de IA').click()
    }

    async fillName(name) {
        await this.p.getByPlaceholder('Nome do agente').fill(name)
    }

    async fillDescription(description) {
        await this.p.getByPlaceholder('Descrição do agente').fill(description)
    }

    async selectDepartment(department) {
        await this.p.locator('span')
            .filter({ hasText: 'NenhumComercialSuporteProduto' })
            .getByRole('combobox')
            .selectOption(department)
    }

    async promptTab() {
        await this.p.getByText('Prompt').click()
        await this.p.getByText('Prompt do Agente').click()
    }

    async fillPrompt(prompt) {
        await this.p.locator('#editor div').first().fill(prompt)
    }

    async submitForm(name, description, department, prompt) {
        await this.buttonNewAgent()
        await this.fillName(name)
        await this.fillDescription(description)
        await this.selectDepartment(department)
        await this.promptTab()
        await this.fillPrompt(prompt)
        await this.clickSaveButton()
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Salvar Agente' }).click()
    }

    async alertError(error) {
        await this.p.getByText(error).click()
    }

    async alertSuccess() {
        await this.p.getByText('Agente criado com sucesso!').click()
    }

    async validatePostAgent(code) {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/agents') &&
            res.request().method() === 'POST' &&
            res.status() === code
        )

        if (!response) {
            throw new Error(`❌ Code esperado: ${code}, mas não houve resposta correspondente`)
        } else {
            console.log(`✅ Code status ${code}`)
        }
    }



}