const { expect } = require('@playwright/test')

export class SatisfactionSurveysPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async isLoggedIn() {
        await this.p.waitForLoadState('networkidle')
        await expect(this.page).toHaveURL('https://qa.zeeps.com.br/#/satisfaction-surveys')
    }

    async buttonNewSurvey() {
        await this.p.getByRole('button', { name: 'Nova Pesquisa' }).click()
        await this.p.getByText(' Insira a pesquisa de satisfação a ser cadastrada ').isVisible()
    }

    async fillSurveyName(nomePesquisa) {
        await this.p.getByPlaceholder('Nome da pesquisa').fill(nomePesquisa)
    }

    async selectSurveyType(tipoDePesquisa) {
        await this.p.locator(`label:has-text("${tipoDePesquisa}") span.check`).click()
    }

    async fillSurvey(pesquisa) {
        await this.p.getByPlaceholder('Pergunta').fill(pesquisa)
    }

    async requestInvalidMessage() {
        await this.p.getByPlaceholder('Resposta inválida.')
            .fill('Resposta inválida, por favor, informe uma resposta válida.')
    }

    async requestContactJustification() {
        await this.p.locator('label')
            .filter({ hasText: 'Solicitar a justificativa do contato?' })
            .locator('span')
            .first()
            .click()
    }

    async validateHasJustificationRequestMessage() {
        await this.p.locator('section', { hasText: 'É necessário informar a mensagem de solicitação da justificativa!' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async registerSurvey(nomePesquisa, tipoDePesquisa, pesquisa) { // NPS ou CSAT
        await this.buttonNewSurvey()
        await this.fillSurveyName(nomePesquisa)
        await this.selectSurveyType(tipoDePesquisa)
        await this.fillSurvey(pesquisa)
    }

    async registerCustomSurvey(nomePesquisa, tipoDePesquisa, pesquisa) { // Customizada
        await this.registerSurvey(nomePesquisa, tipoDePesquisa, pesquisa)

        await this.p.locator('.control.is-clearfix input')
            .nth(2)
            .fill('1')
        await this.p.locator('.control.is-clearfix input')
            .nth(3)
            .fill('Sim')
        await this.clickAddSurvey()

        await this.p.locator('.control.is-clearfix input')
            .nth(2)
            .fill('2')
        await this.p.locator('.control.is-clearfix input')
            .nth(3)
            .fill('Não')
        await this.clickAddSurvey()
    }

    async registerSurveyWithoutJustificationMessage(nomePesquisa, tipoDePesquisa, pesquisa) {
        await this.registerSurvey(nomePesquisa, tipoDePesquisa, pesquisa)
        await this.requestContactJustification()
        await this.clickSaveButton()
        await this.validateHasJustificationRequestMessage()
    }

    async registerSurveyWithoutType(nomePesquisa) {
        await this.buttonNewSurvey()
        await this.fillSurveyName(nomePesquisa)
        await this.clickSaveButton()
        await this.validateNoSurveyTypeSelected()
    }

    async registerSurveyWithoutName(tipoDePesquisa, pesquisa) {
        await this.buttonNewSurvey()
        await this.selectSurveyType(tipoDePesquisa)
        await this.fillSurvey(pesquisa)
        await this.clickSaveButton()
        await this.validateNoFields()
    }

    async registerSurveyWithoutEmailDestination(nomePesquisa, tipoDePesquisa, pesquisa) {
        await this.registerSurvey(nomePesquisa, tipoDePesquisa, pesquisa)
        await this.p.locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Email' }).click()
        await this.p.locator('label').filter({ hasText: 'Nota 0' }).locator('span').first().click()
        await this.clickSaveButton()
        await this.p.getByText('Informe pelo menos um e-mail de destino').click()
    }

    async registerSurveyWithoutRating(nomePesquisa, tipoDePesquisa, pesquisa, email) { // sem nota
        await this.registerSurvey(nomePesquisa, tipoDePesquisa, pesquisa)
        await this.p.locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Email' }).click()
        await this.p.getByPlaceholder('Email(s) de destino').fill(email)
        await this.clickSaveButton()
        await this.p.getByText('Selecione pelo menos uma nota para enviar o e-mail').click()
    }

    async registerSurveyInvalidEmail(nomePesquisa, tipoDePesquisa, pesquisa, email) { // email inválido
        await this.registerSurvey(nomePesquisa, tipoDePesquisa, pesquisa)
        await this.p.locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Email' }).click()
        await this.p.getByPlaceholder('Email(s) de destino').fill(email)        
        await this.p.locator('label').filter({ hasText: 'Nota 0' }).locator('span').first().click()
        await this.clickSaveButton()
        await this.p.getByText('E-mail(s) inválido(s)').click()
    }

    async validatePostSurvey() {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/satisfaction-surveys') &&
            res.request().method() === 'POST' &&
            res.status() === 200
        )

        if (!response) {
            throw new Error('❌ Não foi cadastrada corretamente // Code status diferente de 200')
        } else {
            console.log('✅ Pesquisa cadastrada com sucesso!')
        }
    }

    async buttonNewSS() {
        await this.p.getByRole('button', { name: 'Nova pesquisa agendada' }).click()

        await this.p.getByText('Cadastro de grupo de pesquisa agendada').isVisible()
    }

    async fillOriginNumber(numeroDeOrigem) {
        const select = this.p.locator('label:text("Número de origem")')
            .locator('..')
            .locator('select')
        await select.selectOption(numeroDeOrigem)
    }

    async fillDescription(descricao) {
        await this.p.getByLabel('Número e horário de envio')
            .locator('div')
            .filter({ hasText: 'Descrição' })
            .getByRole('textbox')
            .fill(descricao)
    }

    async defaultHour() {
        await this.p.locator('span')
            .filter({ hasText: 'Selecione um horário Padrão' })
            .getByRole('combobox')
            .selectOption('1') // Horário de funcionamento: padrão
    }

    async contactsTab() {
        // Acessando a aba Contatos
        await this.page
            .locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Contatos' })
            .click()
    }

    async surveysTab() {
        // Acessando a aba Pesquisas
        await this.page
            .locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Pesquisas' })
            .click()
    }

    async selectContact() {
        await this.p.getByText('Contatos para enviar a mensagem', { exact: true }).click()
        await this.p.getByLabel('Contatos', { exact: true })
            .getByRole('combobox')
            .filter({ hasText: 'Nenhum contato encontrado' })
            .getByPlaceholder('Select option')
            .type('mariana zeeps')
        await this.p.getByLabel('Contatos', { exact: true })
            .getByText('Mariana Zeeps - ')
            .click()
    }

    async selectSurvey(pesquisa) {
        const selectLocator = this.p.locator('label:has-text("Pesquisa de satisfação")')
            .locator('xpath=..')
            .locator('select')

        await selectLocator.waitFor({ state: 'visible' })
        await selectLocator.selectOption({ label: (pesquisa) })
    }

    async clickAddSurvey() {
        await this.p.locator('button.button.is-success:has(i.mdi-plus)')
            .click()
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' })
            .click()
    }

    async validateNoFields() { // validar se campos estão preenchidos ao cadastrar nova pesquisa
        await this.p.locator('section', { hasText: 'É necessário informar o nome da pesquisa' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async validateNoSurveyTypeSelected() {
        await this.p.locator('section', { hasText: 'É necessário selecionar uma métrica da pesquisa' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async validateNoQuestion() {
        await this.p.locator('section', { hasText: 'É necessário informar uma pergunta!' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async validateSurveySelectedForScheduling() { // validar pesquisa selecionada para agendamento
        await this.p.locator('section', { hasText: 'Por favor, selecione uma pesquisa para gravar a pesquisa agendada.' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async validateHasRecipients() { // validar se há destinatários para envio da pesquisa
        await this.p.locator('section', { hasText: 'É necessário informar ao menos um contato, grupo de contatos ou tag para gravar a pesquisa' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async validateHasHour() { // validar se existe número de origem selecionado para envio da pesquisa
        await this.p.locator('section', { hasText: 'Por favor, selecione um horário de funcionamento para envio de mensagem para gravar a pesquisa agendada.' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async sendImmediateWithoutContact(numeroDeOrigem, descricao, pesquisa) {
        await this.buttonNewSS()
        await this.fillOriginNumber(numeroDeOrigem)

        await this.fillDescription(descricao)
        await this.defaultHour()
        await this.surveysTab()
        await this.selectSurvey(pesquisa)
        await this.clickAddSurvey()
        await this.clickSaveButton()
        await this.validateHasRecipients()
    }

    async sendImmediateWithoutHour(descricao, pesquisa, numeroDeOrigem) {
        await this.buttonNewSS()
        await this.fillOriginNumber(numeroDeOrigem)
        await this.fillDescription(descricao)

        await this.contactsTab()
        await this.selectContact()

        await this.surveysTab()
        await this.selectSurvey(pesquisa)
        await this.clickAddSurvey()
        await this.clickSaveButton()
        await this.validateHasHour()
    }

    async sendImmediate(numeroDeOrigem, descricao, pesquisa) {
        await this.buttonNewSS()
        await this.fillOriginNumber(numeroDeOrigem)

        await this.fillDescription(descricao)

        await this.defaultHour()
        await this.contactsTab()
        await this.selectContact()

        await this.surveysTab()
        await this.selectSurvey(pesquisa)
        await this.clickAddSurvey()
        await this.clickSaveButton()
    }

    async validatePostScheduledSurvey() {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/schedule-satisfaction-surveys') &&
            res.request().method() === 'POST' &&
            res.status() === 200
        )

        if (!response) {
            throw new Error('❌ Não foi enviada corretamente // Code status diferente de 200')
        } else {
            console.log('✅ Pesquisa enviada/agendada com sucesso!')
        }
    }

    async validateNotPostSatisfactionSurvey() {
        const code = 500
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/satisfaction-surveys') &&
            res.request().method() === 'POST' &&
            res.status() === code
        )

        if (!response) {
            throw new Error(`❌ Code esperado: ${code}, mas não houve resposta correspondente`)
        } else {
            console.log(`✅ Code status ${code}`)
        }
    }
}