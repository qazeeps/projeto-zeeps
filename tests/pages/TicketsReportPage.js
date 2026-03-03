const { expect } = require('@playwright/test')

export class TicketsReportPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async status(option) {
        await this.p.locator('span')
            .filter({ hasText: 'Todos Abertos Abertos sem' })
            .getByRole('combobox')
            .selectOption(option)
    }

    async startDate(date) {
        await this.p.getByPlaceholder('Nome ou telefone do cliente').nth(0).fill(date)
    }

    async endDate(date) {
        await this.p.getByPlaceholder('Nome ou telefone do cliente').nth(1).fill(date)
    }

    async idTicket(id) {
        await this.p.getByPlaceholder('ID do ticket').fill(id)
    }

    async buttonMoreFilters() {
        await this.p.getByRole('button', { name: 'Mais filtros' }).click()
        await expect(this.p.getByText('Apenas tickets sem')).toBeVisible()
    }

    async originNumber(number) {
        await this.p.locator('span')
            .filter({ hasText: /^Número de origem$/ })
            .click()
        await this.p.getByText(number).click()
    }

    async attendant(name) {
        await this.p.locator('span')
            .filter({ hasText: /^Atendentes$/ })
            .nth(4)
            .click()
        await this.p.getByRole('listbox').getByText(name).click()
    }

    async contacts(contact) {
        await this.p.getByText('Contatos', { exact: true }).nth(3).click()
        await this.p.locator('.multiselect__input').nth(2).fill(contact)
        await this.p.getByText(contact, { exact: true }).first().click()
    }

    async closedStartDate(date) {
        await this.p.locator('.row.columns.is-multiline.is-vcentered.m-3 > div:nth-child(4) > .field > .control > .input')
            .fill(date)
    }

    async closedEndDate(date) {
        await this.p.locator('div:nth-child(5) > .field > .control > .input')
            .fill(date)
    }

    async departments(departamento) {
        await this.p.locator('span')
            .filter({ hasText: /^Departamentos$/ })
            .nth(2)
            .click()
        await this.p.getByRole('listbox').getByText(departamento).click()
    }

    async clientName(name) {
        await this.p.getByPlaceholder('Nome ou telefone do cliente')
            .nth(2)
            .fill(name)
    }

    async tags(tag) {
        await this.p.getByText('Tags', { exact: true }).nth(2).click()
        await this.p.getByRole('combobox')
            .filter({ hasText: 'Nenhuma tag encontrada Digite' })
            .getByPlaceholder('Select option')
            .fill(tag)
        await this.p.getByRole('listbox').getByText(tag).click()
    }

    async ticketType(type) {
        await this.p.locator('span')
            .filter({ hasText: 'Grupos e contatos Somente' })
            .getByRole('combobox')
            .selectOption(type)
    }

    async clickFilterButton() {
        await this.p.getByRole('button', { name: 'Filtrar' }).click()
    }

    /*async registerTotal() {
        const uiText = await this.p.getByText(/Quantidade de registros/i).innerText()
        const uiCount = parseInt(uiText.replace(/\D+/g, ''), 10)
    }*/


}