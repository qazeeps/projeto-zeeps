const { expect } = require('@playwright/test')

export class HolidaysPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async checkpoint() {
        await this.p.getByText('Feriados').nth(0).click()
    }

    async newHoliday() {
        await this.p.getByRole('button', { name: 'Adicionar Feriado' }).click()
    }

    async checkpointModal() {
        await this.p.locator('p.modal-card-title', { hasText: 'Adicionar feriado' }).click()
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Salvar' }).click()
    }

    async clickHolidayDate() {
        await this.p.getByPlaceholder('Data do feriado').click()
    }

    async validateNameEmpty() {
        await this.p.getByText('O nome do feriado é obrigatório').click()
    }

    async validateDateEmpty() {
        await this.p.getByText('A data do feriado é obrigatória').click()
    }

    async validateSuccess() {
        await this.p.getByText('Feriado salvo com sucesso').click()
    }

    async fillName(nome) {
        await this.p.getByPlaceholder('Nome do feriado').fill(nome)
    }

    async fillDay(day) {
        await this.p.locator('.datepicker-row').getByRole('button', { name: day }).nth(0).click()
    }

    async fillDate(day) {
        await this.clickHolidayDate()
        await this.fillDay(day)
    }

    async toastFailed() {
        await this.p.getByText('Internal server error').click()
    }

    async createWithoutName() {
        await this.checkpoint()
        await this.newHoliday()
        await this.checkpointModal()
        await this.clickSaveButton()
        await this.validateNameEmpty()
    }

    async createWithoutDate(nome) {
        await this.checkpoint()
        await this.newHoliday()
        await this.checkpointModal()
        await this.fillName(nome)
        await this.clickSaveButton()
        await this.validateDateEmpty()
    }

    async validateSuccessID() {
        const createdId = await this.validatePostHoliday()
        await this.getHoliday(createdId)
    }

    async validatePostHoliday() {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/holidays') &&
            res.request().method() === 'POST' &&
            [200, 201].includes(res.status())
        )

        const data = await response.json()
        console.log("Response JSON bruto:", JSON.stringify(data, null, 2))

        const id = data.id
        console.log("ID do feriado:", id)

        expect(typeof id).toBe('number')

        return id
    }

    async getHoliday(idCriado) {
        const getResponse = await this.p.waitForResponse(response =>
            response.url().includes('/holidays') &&
            response.request().method() === 'GET' &&
            response.status() === 200
        )

        const feriado = await getResponse.json()
        const ids = feriado.map(feriado => feriado.id)
        expect(ids).toContain(idCriado)

        if (ids.includes(idCriado)) {
            console.log('✅ ID encontrado na listagem.', idCriado)
            return true
        } else {
            console.error('❌ ID não encontrado na listagem!')
            throw new Error('ID criado não está presente no GET /holidays')
        }
    }
}