const { expect } = require('@playwright/test')

export class ClosingReasonsPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async buttonNewReason() {
        await this.p.getByRole('button', { name: 'Novo motivo' }).click()
        await this.p.getByText('Insira o motivo de fechamento a ser cadastrado').click()
    }

    async submitForm(description, message) {
        await this.buttonNewReason()
        await this.fillDescription(description)
        await this.selectType()
        await this.selectRedirection()
        await this.fillMessage(message)
        await this.clickSaveButton()        
    }

    async newClosingReasonWithValidatePost(description, message) {
        await this.submitForm(description, message)
        const createdId = await this.validatePostReason(200)
        await this.getReason(createdId)
    }

    async newClosingReasonWithValidateUi(description, message) {
        await this.submitForm(description, message)

        const createdReason = description    
        await this.p.getByRole('navigation').getByRole('button').last().click()    
        await this.p.getByRole('cell', { name: createdReason }).click()
    }

    async newClosingReasonEmpty() {
        await this.buttonNewReason()
        await this.p.getByRole('button', { name: 'Gravar' }).click()

        const response = await this.p.waitForResponse(res =>
            res.url().includes('/reasons') &&
            res.request().method() === 'POST' &&
            res.status() === 400
        )

        const data = await response.json()
        console.log("Response JSON bruto:", JSON.stringify(data, null, 2))

        const message = data.message
        console.log("Mensagem retornada:", message)


        expect(typeof message).toBe('string')
        expect(message).toContain("Título inválido")
    }

    async fillDescription(description) {
        await this.p.getByRole('textbox', { name: 'Descrição do motivo' })
            .fill(description)
    }

    async selectType() {
        await this.p.locator('span')
            .filter({ hasText: 'Atendimento finalizado com' })
            .getByRole('combobox')
            .selectOption('FIN')
    }

    async selectRedirection() {
        await this.p.locator('span')
            .filter({ hasText: 'Seguir o fluxo normal de' })
            .getByRole('combobox')
            .selectOption('NRE')
    }

    async fillMessage(message) {
        await this.p.locator('#editor div').first().fill(message)
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

    async validateDescription() {
        await this.p.getByText('Informe a descrição do motivo!').click()
    }

    async validateType() {
        await this.p.getByText('Selecione um tipo!').click()
    }

    async validateRedirection() {
        await this.p.getByText('Selecione o redirecionamento!').click()
    }

    async validateEmptyFields() {
        await this.buttonNewReason()
        await this.p.getByRole('button', { name: 'Gravar' }).click()

        await this.validateDescription()
        await this.validateType()
        await this.validateRedirection()
    }

    async validatePostReason(code) {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/reasons') &&
            res.request().method() === 'POST' &&
            res.status() === code
        )

        const data = await response.json()
        console.log("Response JSON bruto:", JSON.stringify(data, null, 2))

        const id = data["Motivo de fechamento criado"]?.id
        console.log("ID do motivo:", id)
        expect(typeof id).toBe('number')

        return id
    }

    async validateNotPostReason(code) {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/reasons') &&
            res.request().method() === 'POST' &&
            res.status() === code
        )

        if (!response) {
            throw new Error(`❌ Code esperado: ${code}, mas não houve resposta correspondente`)
        } else {
            console.log(`✅ Code status ${code}`)
        }
    }

    async getReason(idCriado) {
        const getResponse = await this.p.waitForResponse(response =>
            response.url().includes('/reasons') &&
            response.request().method() === 'GET' &&
            response.status() === 200
        )

        const reasons = await getResponse.json()
        const ids = reasons.map(reason => reason.id)
        expect(ids).toContain(idCriado)

        if (ids.includes(idCriado)) {
            console.log('✅ ID encontrado na listagem.', idCriado)
            return true
        } else {
            console.error('❌ ID não encontrado na listagem!')
            throw new Error('ID criado não está presente no GET /reasons')
        }
    }
}