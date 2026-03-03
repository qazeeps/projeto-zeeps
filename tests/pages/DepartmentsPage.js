const { expect } = require('@playwright/test')

export class DepartmentsPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async buttonNewDepartment() {
        await this.p.getByRole('button', { name: 'Novo departamento' }).click()
        await this.p.getByText('Insira o departamento a ser cadastrado').click()
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

    async alertName() {
        await this.p.getByText('O nome informado é inválido. O nome do departamento deve ter no mínimo 3 caracteres!')
            .click()
    }

    async validateWithoutName() {
        await this.buttonNewDepartment()
        await this.clickSaveButton()
        await this.alertName()
    }

    async validateNameTooSmall(departamento) {
        await this.buttonNewDepartment()
        await this.p.getByRole('textbox', { name: 'Nome' })
            .fill(departamento)
        await this.clickSaveButton()
        await this.alertName()
    }

    async validateNameTooLong(departamento) {
        await this.buttonNewDepartment()
        await this.p.getByRole('textbox', { name: 'Nome' })
            .fill(departamento)
        await this.clickSaveButton()
        await this.p.getByText('Não foi possível adicionar o departamento. Detalhes: Internal server error').click()
    }

    async messageSuccess() {
        await this.p.getByText('Departamento adicionado com sucesso!').click()
    }

    async newDepartment(departamento) {
        await this.buttonNewDepartment()
        await this.p.getByRole('textbox', { name: 'Nome' })
            .fill(departamento)
        await this.p.locator('span').filter({ hasText: 'Selecione um horário Remover' })
            .getByRole('combobox')
            .selectOption('1')
        await this.clickSaveButton()
        await this.validateSuccess()
    }

    async validateSuccess() {
        await this.p.getByText('Departamento adicionado com sucesso!').click()
        /*  await this.messageSuccess()
        const createdId = await this.validatePostDepartment()
        await this.getDepartment(createdId) */
    }

    /* async validatePostDepartment() {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/departments') &&
            res.request().method() === 'POST' &&
            res.status() === 200
        )

        const data = await response.json()
        console.log("Response JSON bruto:", JSON.stringify(data, null, 2))

        const id = data.id
        console.log("ID do departamento:", id)

        expect(typeof id).toBe('number')

        return id
    } */

    async getDepartment(idCriado) {
        const getResponse = await this.p.waitForResponse(response =>
            response.url().includes('/departments') &&
            response.request().method() === 'GET' &&
            response.status() === 200
        )

        const dpto = await getResponse.json()
        const ids = dpto.map(departamento => departamento.id)
        expect(ids).toContain(idCriado)

        if (ids.includes(idCriado)) {
            console.log('✅ ID encontrado na listagem.', idCriado)
            return true
        } else {
            console.error('❌ ID não encontrado na listagem!')
            throw new Error('ID criado não está presente no GET /departments')
        }
    }

    async automaticClosureTab() {        
        await this.p.locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Fechamento Automático' }).click()
        await this.p.locator('label')
            .filter({ hasText: /^Ativar$/ })
            .locator('span')
            .first()
            .click()
    }

    async questionsTab() {
        await this.p.locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Questões' }).click()
    }

    async validateAutomaticClosureTab(departamento) {
        await this.buttonNewDepartment()
        await this.p.getByRole('textbox', { name: 'Nome' })
            .fill(departamento)
        await this.automaticClosureTab()
        await this.p.getByText('Campo obrigatório').first().click()
        await this.p.getByText('Campo obrigatório').nth(1).click()
        await this.clickSaveButton()
        await this.p.getByText('Em departamentos com fechamento automático personalizado selecionado, devem ser informados os parâmetros na aba específica.').click()
    }

    async validateMissingInfoBehavior(departamento) {
        await this.buttonNewDepartment()
        await this.p.getByRole('textbox', { name: 'Nome' })
            .fill(departamento)
        await this.questionsTab()
        await this.p.locator('.control-label')
            .getByText('Solicitar informações para prosseguir atendimento')
            .click()
        await this.clickSaveButton()
        await this.p.getByText('Em departamentos que solicitam informações para atendimento é necessário informar O que fazer caso as informações não sejam passadas.')
            .click()
    }

}