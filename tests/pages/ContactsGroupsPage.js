const { expect } = require('@playwright/test')

export class ContactsGroupsPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async buttonNewGroup() {
        await this.p.getByRole('button', { name: 'Novo grupo' }).click()
        await this.p.getByText('Informe os dados do grupo').isVisible()
    }

    async fillTitle(name) {
        await this.p.getByRole('textbox', { name: 'Nome', exact: true }).fill(name)
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

     async registerGroup(name) {
        await this.buttonNewGroup()
        await this.fillTitle(name)
        await this.clickSaveButton()
    }

    async validateUI(createdReason) {
        await this.p.getByText(createdReason).click()
    }
    
    async validatePostGroup(code) {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/groups') &&
            res.request().method() === 'POST' &&
            res.status() === code
        )

        if (!response) {
            throw new Error(`❌ Code esperado: ${code}, mas não houve resposta correspondente`)
        } else {
            console.log(`✅ Code status ${code}`)
        }
    }

    async validateWithMessage() {
        await this.p.getByText('O nome informado é inválido.').click()
    }   

}