const { expect } = require('@playwright/test')

export class TemplatesPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async buttonNewTemplate() {
        await expect(this.p.getByRole('link', { name: 'Templates' }))
            .toBeVisible()
        await this.p.getByRole('link', { name: 'Templates' }).click() // checkpoint

        await expect(this.p.getByRole('button', { name: 'Novo template' })).toBeVisible()
        await this.p.getByRole('button', { name: 'Novo template' }).click()
    }

    async fillName(nome) {
        const input = this.p.locator('label:text("Nome")')
            .locator('..')
            .locator('input')
        await input.fill(nome)
    }

    async selectCategory(categoria) {
        const combobox = await this.p.locator('span')
            .filter({ hasText: 'MarketingUtilidadeAutenticação' })
            .getByRole('combobox')
        await combobox.selectOption(categoria)
    }

    async textHeader(textoCabecalho) {
        await this.p.getByRole('button', { name : 'Texto'})
            .click()
        await this.p.locator('input[type="input"]')
            .first()
            .fill(textoCabecalho)
    }

    async documentHeader() {
        await this.p.getByRole('button', { name : 'Documento'})
            .click()
    }

    async imageHeader() {
        await this.p.getByRole('button', { name : 'Imagem'})
            .click()
    }

    async videoHeader() {
        await this.p.getByRole('button', { name : 'Vídeo'})
            .click()
    }
    
    async messageBody(corpoDaMensagem) {
        const textarea = this.p.locator('label:text("Corpo da Mensagem")')
            .locator('..')
            .locator('textarea')
        await textarea.fill(corpoDaMensagem)
    }

    async fillFooter(rodape) {
        const input = this.p.locator('label:text("Rodapé")')
            .locator('..')
            .locator('input')
        await input.fill(rodape)
    }

    async addButton() {
        await this.p.getByRole('button', { name: "Adicionar botão" })
            .click()
    }

    async customButton(texto) {
        await this.addButton()
        await this.p.getByText('Personalizado').click()
        await this.p.getByRole('row', { name: '󱗼 Seguir o fluxo normal de' })
            .getByRole('textbox')
            .fill(texto)
    }

    async visitSiteButton(textoDoCampo, url) {
        await this.addButton()
        await this.p.getByText('Acessar site').click()

        const input = this.p.locator('label:text("Texto do Campo")')
            .locator('..')
            .locator('input')
        await input.fill(textoDoCampo)

        const inputSecond = this.p.locator('label:text("URL")')
            .locator('..')
            .locator('input')
        await inputSecond.fill(url)
    }

    async callButton(textoDoCampo, telefone) {
        await this.addButton()
        await this.p.getByText('Ligar').click()

        const input = this.p.locator('label:text("Texto do Campo")')
            .locator('..')
            .locator('input')
        await input.fill(textoDoCampo)

        const inputSecond = this.p.locator('label:text("Telefone")')
            .locator('..')
            .locator('input')
        await inputSecond.fill(telefone)
    }

    async copyOfferCodeButton(textoDoCampo, codigo) {
        await this.addButton()
        await this.p.getByText('Copiar código de oferta').click()

        const input = this.p.locator('label:text("Texto do Campo")')
            .locator('..')
            .locator('input')
        await input.fill(textoDoCampo)

        const inputSecond = this.p.locator('label:text("Exemplo de código")')
            .locator('..')
            .locator('input')
        await inputSecond.fill(codigo)
    }    

     async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

    async validateNameEmpty() {
        await this.p.getByText('O nome do template é obrigatório').click()
    }

    async validateBodyEmpty() {
        await this.p.getByText('O corpo da mensagem é obrigatório').click()
    }

    async validateCategoryEmpty() {
        await this.p.getByText('Não foi possível adicionar o template! Error while validating template: category is a required field, category must be one of the following values: MARKETING, UTILITY, AUTHENTICATION').click()
    }

    async validateInvalidName() {
        await this.p.getByText('Não foi possível adicionar o template! Error while creating template: O formato do nome está incorreto: O nome do modelo de mensagem só pode ter letras minúsculas e sublinhados.').click()
    }

    async newTemplateCustomButton(nome, categoria, corpoDaMensagem, rodape, texto) {
        await this.fillName(nome)
        await this.selectCategory(categoria)
        await this.messageBody(corpoDaMensagem)
        await this.fillFooter(rodape)
        await this.customButton(texto)
    }   

    async newTemplateVisitSiteButton(nome, categoria, textoCabecalho, corpoDaMensagem, rodape, textoDoCampo, url) {
        await this.fillName(nome)
        await this.selectCategory(categoria)
        await this.textHeader(textoCabecalho)
        await this.messageBody(corpoDaMensagem)
        await this.fillFooter(rodape)
        await this.textHeader()
        await this.visitSiteButton(textoDoCampo, url)
    }   

    async newTemplateCallButton(nome, categoria, corpoDaMensagem, rodape, textoDoCampo, telefone) {
        await this.fillName(nome)
        await this.selectCategory(categoria)
        await this.messageBody(corpoDaMensagem)
        await this.fillFooter(rodape)
        await this.callButton(textoDoCampo, telefone)
    }
}