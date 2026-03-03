const { expect } = require('@playwright/test')

export class ReportsMenuOptions {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async filterNameOrTelephone() {
        await this.p.getByPlaceholder('Nome ou telefone do cliente')
        .first()    
        .fill('Mariana')
    }

    async filterTicketClosureReason() {
        const select = this.p.locator('label:text("Motivo do fechamento")')
            .locator('..')
            .locator('select')
        await select.selectOption('67')
    }

    async filterOriginNumber() {
        const select = this.p.locator('label:text("Número de origem")')
            .locator('..')
            .locator('select')
        await select.selectOption('API LOCAL - 556299416597')
    }

    async filterDepartment() {
        await this.p.locator('span.multiselect__placeholder')
            .nth(1)
            .click()
        await this.p.locator('div.multiselect__content-wrapper >> text=Produto')
            .click()
    }

    async buttonFiltrar() {
        await this.p.getByRole('button', { name : 'Filtrar' })
            .click()
    }

    async allFilters() {
        await this.filterNameOrTelephone()
        await this.filterTicketClosureReason()
        await this.filterOriginNumber()
        await this.filterDepartment()
        await this.buttonFiltrar()
    }
}