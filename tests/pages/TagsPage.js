const { expect } = require('@playwright/test')

export class TagsPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async buttonNewTag() {
        await this.p.getByRole('button', { name: 'Nova tag' }).click()
        await this.p.getByText('Inserir Tag').click()
    }

    async fillTitle(title) {
        await this.p.getByPlaceholder('Título').fill(title)
    }

    async checkVisibleInChat() {
        await this.p.locator('label')
            .filter({ hasText: 'Visível no Chat' })
            .locator('span')
            .first()
            .click()
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

    async alertName() {
        await this.p.getByText('Insira o título da tag antes de prosseguir!')
            .click()
    }

    async validateWithoutName() {
        await this.buttonNewTag()
        await this.clickSaveButton()
        await this.alertName()
    }

    async validateDuplicateTitle() {
        await this.p.getByText('Tag já cadastrada')
            .click()
    }

    async validateLongTitleLength() {
        await this.p.getByText(' ao inserir a tag. Recarregue a tela e tente novamente!').click()
    }

    async addContact(name, contact) {
        await this.p.getByRole('textbox', { name: 'Digite o nome do contato' })
            .click()
        await this.p.getByRole('textbox', { name: 'Digite o nome do contato' })
            .fill(name)
        await this.p.getByRole('button', { name: contact })
            .nth(0)
            .click()
        await this.p.locator('.field-body')
            .getByRole('button')
            .click()
    }

    async confirmContact(name) {
        await this.p.locator('.field')
            .getByRole('cell', { name: name })
            .click()
    }

    async postTag() {
        const response = await this.p.waitForResponse(response =>
            response.url().includes('/tags') &&
            response.request().method() === 'POST' &&
            response.status() === 200
        )

        const data = await response.json()
        const id = data.id

        console.log('ID da tag:', id)
        expect(typeof id).toBe('number')

        return id
    }

    async getTag(idCriado) {
        const getResponse = await this.p.waitForResponse(response =>
            response.url().includes('/tags') &&
            response.request().method() === 'GET' &&
            response.status() === 200
        )

        const tags = await getResponse.json()
        const ids = tags.map(tag => tag.id)
        console.log('IDs retornados no GET:', ids)
        expect(ids).toContain(idCriado)

        if (ids.includes(idCriado)) {
            console.log('✅ ID encontrado na listagem.')
            return true
        } else {
            console.error('❌ ID não encontrado na listagem!')
            throw new Error('ID criado não está presente no GET /tags')
        }
    }

    async newTagWithContact(name, contact, title) {
        await this.buttonNewTag()
        await this.fillTitle(title)
        await this.addContact(name, contact)
        await this.confirmContact(name)
        await this.clickSaveButton()

        const createdId = await this.postTag()
        await this.getTag(createdId)
    }

    async newTagWithCheckVisibleInChat(name, contact, title) {
        await this.buttonNewTag()
        await this.fillTitle(title)
        await this.addContact(name, contact)
        await this.confirmContact(name)
        await this.checkVisibleInChat()
        await this.clickSaveButton()

        //const createdId = await this.postTag()
        //await this.getTag(createdId)

        await this.p.getByRole('navigation')
            .getByRole('button')
            .last()
            .click()

        const linha = this.p.locator('tr', {
            has: this.p.locator('td[data-label="Título"]', { hasText: title })
        })

        const status = linha.locator('td[data-label="Visível no Chat"] .tag')

        await expect(status).toHaveText('Ativo')
    }

    async newTagWithoutContact(titulo) {
        await this.buttonNewTag()
        await this.fillTitle(titulo)
        await this.clickSaveButton()

        const createdId = await this.postTag()
        await this.getTag(createdId)
    }

}