const { expect } = require('@playwright/test')

export class BusinessHoursPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async checkpoint() {
        await this.p.getByText('Horário de Funcionamento').nth(0).click()
    }

    async newHour() {
        await this.p.getByRole('button', { name: 'Novo Horário' }).click()
    }

    async checkpointModal() {
        await this.p.locator('p.modal-card-title', { hasText: 'Inserir Horário de Funcionamento' }).click()
    }

    async fillName(name) {
        await this.p.getByPlaceholder('Descrição').fill(name)
    }

    async fillHours(hour_1, hour_2) {
        /*await this.p.locator('span')
            .filter({ hasText: '01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26' })
            .locator('select')
            .first()
            .selectOption(hour_1)

        await this.p.locator('span')
            .filter({ hasText: '01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26' })
            .locator('select')
            .nth(4)
            .selectOption(hour_2) */

        await this.p.locator('select').first().selectOption(hour_1)
        await this.p.locator('select').nth(2).selectOption(hour_2)
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

    async messageError() {
        await this.p.getByText(
            'Ocorreu um erro ao inserir o horário. Recarregue a tela e tente novamente! Insira um intervalo de horário válido'
        ).click()
    }

    async validateNameTooLong(name, hour_1, hour_2) {
        await this.fillName(name)
        await this.fillHours(hour_1, hour_2)
        await this.clickSaveButton()
        await this.p.getByText('Internal server error').click()
    }

    async validateWithoutHour(name) {
        await this.fillName(name)
        await this.clickSaveButton()
        await this.p.getByText('Os horários em um intervalo devem ser diferentes um do outro!').click()
    }

    async validateDuplicateName(name) {
        await this.fillName(name)
        await this.p.getByText('Descrição já utilizada').click()
    }    

    async validateInvalidHour(name) {
        await this.fillName(name)

        await this.p.locator('span')
            .filter({ hasText: '01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26' })
            .locator('select')
            .first()
            .selectOption('20')

        await this.clickSaveButton()
        await this.messageError()
    }

    async validatePostHour() {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/business-hours') &&
            res.request().method() === 'POST' &&
            res.status() === 200
        )

        if(!response) {
            throw new Error('❌ Não foi cadastrado corretamente // Code status diferente de 200')
        } else {
            console.log('✅ Horário cadastrado com sucesso!')
        }
    }

    async validateHourCreatedOnUI(createdHour) {
        await this.p.getByText(createdHour).click()
    }
}