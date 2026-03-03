const { expect } = require('@playwright/test')

export class ContactsPage {

    constructor(page, request) {
        this.page = page
        this.request = request
    }

    get p() {
        return this.page
    }

    async buttonNewContact() {
        await expect(this.p.getByRole('button', { name: 'Novo contato' })).toBeVisible()
        await this.p.getByRole('button', { name: 'Novo contato' }).click()
    }

    async fillName(contactName) {
        await this.p.getByRole('textbox', { name: 'Nome', exact: true })
            .fill(contactName)
    }

    async fillTelephone(contactNumber) {
        await this.p.getByRole('textbox', { name: 'Número de telefone' }).fill(contactNumber)
    }

    async fillSecondTelephone(contactSecondNumber) {
        await this.p.getByRole('textbox', { name: 'Número secundário do contato' }).fill(contactSecondNumber)
    }

    async submitForm(contactName, contactNumber) {
        await this.buttonNewContact()
        await this.fillName(contactName)
        await this.fillTelephone(contactNumber)
        await this.clickSaveButton()
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

    async alertNoInput() {
        await this.p.getByText('Não é possível criar o contato').click()
    }

    async alertTelephone() {
        await this.p.getByText('Tamanho do telefone informado inválido. Deve conter entre 10 e 22 caracteres').click()
    }

    async alertName() {
        await this.p.getByText('Nome inválido, deve conter ao menos 1 caracter').click()
    }

    async alertDuplicateContact() {
        await this.p.getByText('já está cadastrado com o nome').click()
    }

    async messageInternalServerError() {
        await this.p.getByText('Internal server error').click()
    }

    async validateNoInput() {
        await this.buttonNewContact()
        await this.clickSaveButton()
        await this.alertNoInput()
    }

    async validateTelephone(contactName, contactNumber) { // sem telefone ou quantidade inválida
        await this.buttonNewContact()
        await this.fillName(contactName)
        await this.fillTelephone(contactNumber)
        await this.clickSaveButton()
        await this.alertTelephone()
    }

    async validateNameTooLong(contactName, contactNumber) { // com nome muito longo/extenso
        await this.buttonNewContact()
        await this.fillName(contactName)
        await this.fillTelephone(contactNumber)
        await this.clickSaveButton()
        await this.messageInternalServerError()
    }

    async validateSecondNumberTooLong(contactName, contactNumber, contactSecondNumber) { // com telefone secundário muito longo/extenso
        await this.buttonNewContact()
        await this.fillName(contactName)
        await this.fillTelephone(contactNumber)
        await this.fillSecondTelephone(contactSecondNumber)
        await this.clickSaveButton()
        await this.messageInternalServerError()
    }

    async validateName(contactNumber) { // sem nome
        await this.buttonNewContact()
        await this.fillTelephone(contactNumber)
        await this.clickSaveButton()
        await this.alertName()
    }

    async validateDuplicateContact(contactNumber) { // informar telefone repetido
        await this.buttonNewContact()
        await this.fillTelephone(contactNumber)
        await this.clickSaveButton()
        await this.alertDuplicateContact()
    }

    async searchContact(createdContact) {
        await this.p.getByRole('textbox', { name: 'É possível pesquisar por Nome, CPF/CNPJ ou Telefone' }).fill(createdContact)
        await this.p.getByRole('button').nth(2).click()
        await expect(this.p.getByText(createdContact)).toBeVisible()
        await this.p.getByText(createdContact).click()
    }

    async validatePostContact(contactName, contactNumber) {
        await this.submitForm(contactName, contactNumber)

        const response = await this.p.waitForResponse(res =>
            res.url().includes('/contacts') &&
            res.request().method() === 'POST' &&
            res.status() === 200
        )

        const data = await response.json()
        console.log("Response JSON bruto:", JSON.stringify(data, null, 2))

        const id = data.id
        console.log("ID do contato:", id)
        expect(typeof id).toBe("number")
    }

    async filterMyPortfolio() {
        await this.p.waitForSelector('button[title="Filtrar"]', { state: 'visible' })
        await this.p.locator('button[title="Filtrar"]').click()

        await this.p.locator('label')
            .filter({ hasText: 'Encarteirados para mim' })
            .locator('span')
            .first()
            .click()
    }
}