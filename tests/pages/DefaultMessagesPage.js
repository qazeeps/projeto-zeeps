const { expect } = require('@playwright/test')

export class DefaultMessagesPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async checkpoint() {
        await this.p.getByText('Mensagens predefinidas').nth(1).click()
    }

    async buttonNewDefaultMessage() {
        await this.p.getByRole('button', { name: 'Nova mensagem predefinida' }).click()
        await this.p.getByText('Inserir Mensagem Padrão').isVisible()
    }

    async fillTitle(title) {
        await this.p.getByPlaceholder('Título')
            .fill(title)
    }

    async selectDepartment(departamento) {
        await this.p.getByText('Todos os Departamentos', { exact: true })
            .click()
        await this.p.getByRole('option', { name: departamento })
            .locator('span')
            .first()
            .click()
    }

    async selectDepartments(departamento1, departamento2, departamento3) {
        await this.p.getByText('Todos os Departamentos', { exact: true })
            .click()
        await this.p.getByRole('option', { name: departamento1 })
            .locator('span')
            .first()
            .click()

        await this.p.getByRole('option', { name: departamento2 })
            .locator('span')
            .first()
            .click()

        await this.p.getByRole('option', { name: departamento3 })
            .locator('span')
            .first()
            .click()
    }

    async fillMessage(mensagem) {
        await this.p.locator('#editor .ql-editor')
            .fill(mensagem)
    }

    async uploadPDF() {
        const path = require('path')

        const fileChooserPromise = this.p.waitForEvent('filechooser')
        await this.p.getByText('Solte o arquivo aqui ou Clique para selecionar').click()
        const fileChooser = await fileChooserPromise
        await fileChooser.setFiles(path.join(__dirname, '/support/files', 'teste.pdf'))
    }

    async uploadImage() {
        const path = require('path')

        const fileChooserPromise = this.p.waitForEvent('filechooser')
        await this.p.getByText('Solte o arquivo aqui ou Clique para selecionar').click()
        const fileChooser = await fileChooserPromise
        await fileChooser.setFiles(path.join(__dirname, '/support/files', 'teste.jpg'))
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

    async alertSuccess() {
        await this.p.click('div.toast.is-success:has-text("Mensagem predefinida inserida com sucesso!")')
    }

    async newMessageAllDepartments(title, mensagem) {
        await this.buttonNewDefaultMessage()
        await this.fillTitle(title)
        await this.fillMessage(mensagem)
        await this.clickSaveButton()
        await this.validateSuccess()
        await this.alertSuccess()
    }

    async newMessageDepartment(title, departamento, mensagem) {
        await this.buttonNewDefaultMessage()
        await this.fillTitle(title)
        await this.selectDepartment(departamento)
        await this.fillMessage(mensagem)
        await this.clickSaveButton()
        await this.validateSuccess()
        await this.alertSuccess()
    }

    async newMessageDepartments(title, departamento1, departamento2, departamento3, mensagem) {
        await this.buttonNewDefaultMessage()
        await this.fillTitle(title)
        await this.selectDepartments(departamento1, departamento2, departamento3)
        await this.fillMessage(mensagem)
        await this.clickSaveButton()
        await this.validateSuccess()
        await this.alertSuccess()
    }

    async newMessageAllDepartmentsFilePDF(title, mensagem) {
        await this.buttonNewDefaultMessage()
        await this.fillTitle(title)
        await this.fillMessage(mensagem)
        await this.uploadPDF()
        await this.clickSaveButton()
        await this.validateSuccess()
        await this.alertSuccess()
    }

    async newMessageDepartmentFilePDF(title, departamento, mensagem) {
        await this.buttonNewDefaultMessage()
        await this.fillTitle(title)
        await this.selectDepartment(departamento)
        await this.fillMessage(mensagem)
        await this.uploadPDF()
        await this.clickSaveButton()
        await this.validateSuccess()
        await this.alertSuccess()
    }

    async newMessageAllDepartmentsFileImage(title, mensagem) {
        await this.buttonNewDefaultMessage()
        await this.fillTitle(title)
        await this.fillMessage(mensagem)
        await this.uploadImage()
        await this.clickSaveButton()
        await this.validateSuccess()
        await this.alertSuccess()
    }

    async newMessageDepartmentFileImage(title, departamento, mensagem) {
        await this.buttonNewDefaultMessage()
        await this.fillTitle(title)
        await this.selectDepartment(departamento)
        await this.fillMessage(mensagem)
        await this.uploadImage()
        await this.clickSaveButton()
        await this.validateSuccess()
        await this.alertSuccess()
    }

    async newMessageOnlyFile(title) {
        await this.buttonNewDefaultMessage()
        await this.fillTitle(title)
        await this.uploadImage()
        await this.clickSaveButton()
        await this.validateSuccess()
        await this.alertSuccess()
    }

    async registerMessageWithoutTitle(mensagem) {
        await this.buttonNewDefaultMessage()
        await this.fillMessage(mensagem)
        await this.clickSaveButton()
        await this.validateHasTitle()
    }

    async registerMessageWithoutMessageOrFile(title) {
        await this.buttonNewDefaultMessage()
        await this.fillTitle(title)
        await this.clickSaveButton()
        await this.validateHasMessageOrFile()
    }

    async registerMessageLongText(title, mensagem) {
        await this.buttonNewDefaultMessage()
        await this.fillTitle(title)
        await this.fillMessage(mensagem)
        await this.clickSaveButton()
        await this.checkCharacterLimitMessage()
    }

    async deleteMessage(title) {
        await this.p.goto('https://qa.zeeps.com.br/#/default-messages')
        const linha = this.p.locator(`tr:has(td[data-label="Título"]:has-text("${title}"))`)
        await linha.locator('span.icon.vac-svg-button.vac-col-messages.dropdown-icon').click()
        await linha.locator('div.dropdown-item-tag:has-text("Excluir")').click()

        await this.p.getByRole('button', { name: 'Excluir Mensagem' }).click()
        await this.p.getByText('Mensagem predefinida excluída com sucesso!').click()
    }

    async deleteMessagesByTitle(title) {
        await this.checkpoint()
        const page = this.page

        while (await page.locator(`tr:has(td[data-label="Título"]:has-text("${title}"))`).count()) {
            const linha = page.locator(`tr:has(td[data-label="Título"]:has-text("${title}"))`).first()
            await linha.locator('span.icon.vac-svg-button.vac-col-messages.dropdown-icon').click()
            await linha.locator('div.dropdown-item-tag:has-text("Excluir")').click()
            await page.getByRole('button', { name: 'Excluir Mensagem' }).click()

            await page.waitForFunction(
                title => [...document.querySelectorAll('tr td[data-label="Título"] span.vac-line-clamp')]
                    .filter(el => el.textContent.includes(title)).length === 0,
                title,
                { timeout: 5000 }
            )
        }
        console.log(`Todas as mensagens com título "${title}" foram excluídas`)

    }

    async validateHasTitle() {
        await this.p.locator('section', { hasText: 'Insira o título da mensagem antes de prosseguir!' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async validateHasMessageOrFile() {
        await this.p.locator('section', { hasText: 'Insira a mensagem ou um arquivo antes de prosseguir!' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async checkCharacterLimitMessage() { // atualmente, não há validação, mas é apresentada mensagem de erro
        await this.p.locator('section', { hasText: 'Ocorreu um erro ao atualizar a mensagem. Recarregue a tela e tente novamente!' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async validateFileStatus(title, possuiArquivo = true) {
        await this.p.goto('https://qa.zeeps.com.br/#/default-messages')
        const status = possuiArquivo ? 'Sim' : 'Não'
        const linha = this.p.locator(
            `tr:has(td[data-label="Título"]:has-text("${title}"))`
        )
        await linha
            .locator('td[data-label="Tem Arquivo?"]')
            .filter({ hasText: status })
            .click()
    }

    async validateSuccess() {
        const createdId = await this.validatePostDefaultMessage()
        await this.getDefaultMessage(createdId)
    }

    async validatePostDefaultMessage() {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/default-messages') &&
            res.request().method() === 'POST' &&
            res.status() === 200
        )

        const data = await response.json()
        console.log("Response JSON bruto:", JSON.stringify(data, null, 2))

        const id = data.id
        console.log("ID da mensagem:", id)

        expect(typeof id).toBe('string')

        return id
    }

    async getDefaultMessage(idCriado) {
        const getResponse = await this.p.waitForResponse(response =>
            response.url().includes('/default-messages/without_file') &&
            response.request().method() === 'GET' &&
            response.status() === 200
        )

        const messages = await getResponse.json()
        const ids = messages.map(message => message.id)
        expect(ids).toContain(idCriado)

        if (ids.includes(idCriado)) {
            console.log('✅ ID encontrado na listagem.', idCriado)
            return true
        } else {
            console.error('❌ ID não encontrado na listagem!')
            throw new Error('ID criado não está presente no GET /default-messages/without_file')
        }
    }
}