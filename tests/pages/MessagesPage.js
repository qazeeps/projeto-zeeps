const { expect } = require('@playwright/test')

export class MessagesPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async isLoggedIn() {
        await this.p.waitForLoadState('networkidle')
        await expect(this.page).toHaveURL('https://qa.zeeps.com.br/#/messages')
    }

    async newMessage() {
        await expect(this.p.getByRole('link', { name: '󰃭 Mens. agendadas' }))
            .toBeVisible()
        await this.p.getByRole('link', { name: '󰃭 Mens. agendadas' }).click() // checkpoint

        await expect(this.p.getByRole('button', { name: ' Nova mensagem' })).toBeVisible()
        await this.p.getByRole('button', { name: ' Nova mensagem' }).click()
    }

    async fillMessageName(nome) {
        await this.p.getByPlaceholder('Ex: Campanha de marketing')
            .fill(nome)
    }

    async fillOriginNumber(numeroDeOrigem) {
        const select = this.p.locator('label:text("Número de origem da mensagem")')
            .locator('..')
            .locator('select')
        await select.selectOption(numeroDeOrigem)
    }

    async accessMessages(numeroDeOrigem, nome) {
        await this.newMessage()
        await this.fillMessageName(nome)
        await this.fillOriginNumber(numeroDeOrigem)
    }

    async defaultHour() {
        // Informando horário padrão de envio
        await this.p.locator('span')
            .filter({ hasText: 'Selecione um horário Padrão' })
            .getByRole('combobox').selectOption('1')
    }

    async prepareMessage(numeroDeOrigem, nome) {
        await this.accessMessages(numeroDeOrigem, nome)
        await this.defaultHour()
        await this.contactsTab()

    }

    async prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos) {
        await this.accessMessages(numeroDeOrigem, nome)

        await this.p.getByRole('textbox', { name: 'Selecione uma data...' }).click()
        await this.p.getByPlaceholder('Selecione uma data...').click()

        await this.p.locator('.datepicker-body')
            .getByRole('button', { name: String(dia), exact: true })
            .click()

        await this.p.getByRole('dialog').locator('select').nth(2).selectOption(horas)
        await this.p.locator('span').filter({ hasText: '01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26' })
            .locator('select')
            .selectOption(minutos)
        await this.p.getByText('Data e hora de envio (deixe vazio para enviar imediatamente)').click()

        await this.defaultHour()
        await this.contactsTab()
    }

    async contactsTab() {
        // Acessando a aba Contatos
        await this.p.locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Contatos' }).click()
    }

    async selectContact() {
        await this.p.getByText('Contatos para enviar a mensagem', { exact: true }).click()
        await this.p.getByLabel('Contatos', { exact: true })
            .getByRole('combobox')
            .filter({ hasText: 'Nenhum contato encontrado' })
            .getByPlaceholder('Select option')
            .fill('mariana zeeps')
        await this.p.getByLabel('Contatos', { exact: true }).getByText('Mariana Zeeps - 5514981537358').click()
    }

    async selectSecondContact() {
        await this.p.getByLabel('Contatos', { exact: true })
            .locator('div')
            .filter({ hasText: 'Mariana Zeeps -' })
            .nth(2)
            .click()
        await this.p.getByRole('combobox')
            .filter({ hasText: 'Mariana Zeeps - 5514981537358' })
            .getByPlaceholder('Select option')
            .fill('mariana ferreira')
        await this.p.getByLabel('Contatos', { exact: true })
            .getByText('Mariana Ferreira - 5562984717184')
            .click()
    }

    async selectContactGroup(group) {
        await this.p.getByRole('combobox')
            .filter({ hasText: 'Grupos de contatos para' })
            .locator('div')
            .first()
            .click()
        await this.p.getByText(group).click()
    }

    async selectTag(tag) {
        await this.p.getByText('Tags para enviar a mensagem').click()
        await this.p.getByLabel('Contatos', { exact: true })
            .locator('div')
            .filter({ hasText: 'Enviar para contatos com as tags: Enviará a mensagem para todos os contatos que' })
            .getByPlaceholder('Select option')
            .fill(tag)
        await this.p.getByRole('option')
            .getByText(tag)
            .click()
    }

    async selectGroup(grupo) {
        await this.p.getByText('Grupos do chat que irão receber a mensagem').click()
        await this.p.getByLabel('Contatos', { exact: true })
            .locator('div')
            .filter({ hasText: 'Enviar para os grupos de WhatsApp: Enviará a mensagem para os grupos de WhatsApp selecionados' })
            .getByPlaceholder('Select option')
            .fill(grupo)
        await this.p.getByRole('option')
            .getByText(grupo)
            .click()
    }

    async selectWppGroup(group) {
        await this.p.getByText('Grupos do chat que irão').click()
        await this.p.getByRole('option', { name: group }).locator('span').first().click()
    }

    async sendMessage(mensagem) {
        await this.p.locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Mensagem' })
            .click()
        await this.p.locator('#editor')
            .click()
        await this.p.keyboard.type(mensagem)
    }

    async sendTemplate() {
        await this.p.locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Mensagem' }).click()
        await this.p.getByRole('textbox', { name: 'Selecione um template...' }).fill('novidade')
        await this.p.getByRole('button', { name: 'novidade' }).click()
    }

    async sendTemplateWithFile() {
        await this.p.locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Mensagem' }).click()
        await this.p.getByRole('textbox', { name: 'Selecione um template...' }).fill('informativo_imagem')
        await this.p.getByRole('button', { name: 'informativo_imagem' }).click()

        // Importando imagem JPG
        const path = require('path')

        const fileChooserPromise = this.p.waitForEvent('filechooser')
        await this.p.getByText('Selecione um arquivo').click()
        const fileChooser = await fileChooserPromise
        await fileChooser.setFiles(path.join(__dirname, '/support/files', 'teste.png'))
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

    async uploadFile() {
        // Importando imagem PNG
        const path = require('path')

        const fileChooserPromise = this.p.waitForEvent('filechooser')
        await this.p.getByText('Solte arquivos ou clique para selecionar').click()
        const fileChooser = await fileChooserPromise
        await fileChooser.setFiles(path.join(__dirname, '/support/files', 'teste.png'))
    }

    // Acessando modal e gravando, sem nenhum dado informado
    async noFields() {
        await this.newMessage()
        await this.clickSaveButton()

        await this.p.getByText('Configuração incompleta').click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    // Gravando mensagem sem número de origem
    async notOriginNumber(nome) {
        await this.newMessage()
        await this.fillMessageName(nome)
        await this.defaultHour()

        await this.contactsTab()
        await this.selectContact()

        await this.sendMessage("Teste - falta preencher nº de origem")
        await this.clickSaveButton()

        await this.p.getByText('Configuração incompleta').click()
    }

    // Gravando mensagem sem mensagem ou arquivo
    async notMessage(nome) {
        await this.newMessage()
        await this.fillMessageName(nome)
        await this.fillOriginNumber('API LOCAL - 556299416597')
        await this.defaultHour()

        await this.contactsTab()
        await this.selectContact()

        await this.clickSaveButton()

        await this.p.locator('section', { hasText: 'É necessário informar uma mensagem ou arquivo para agendar a mensagem.' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async notContact(nome) {
        await this.newMessage()
        await this.fillMessageName(nome)
        await this.fillOriginNumber('API LOCAL - 556299416597')
        await this.defaultHour()

        await this.sendMessage("Teste {nome} - falta informar contato")
        await this.clickSaveButton()

        await this.p.getByText('Nenhum contato ou grupo encontrado para o envio da mensagem').click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async sendImmediateMessageAllContacts(numeroDeOrigem, mensagem, nome) {
        await this.prepareMessage(numeroDeOrigem, nome)

        await this.p.locator('label')
            .filter({ hasText: 'Enviar para todos os contatos' })
            .locator('span')
            .first()
            .click()

        await this.sendMessage(mensagem)
        await this.clickSaveButton()
    }

    async sendImmediateMessageFileAllContacts(numeroDeOrigem, mensagem, nome) {
        await this.prepareMessage(numeroDeOrigem, nome)

        await this.p.locator('label')
            .filter({ hasText: 'Enviar para todos os contatos' })
            .locator('span')
            .first()
            .click()

        await this.sendMessage(mensagem)
        await this.uploadFile()
        await this.clickSaveButton()
    }

    // Envio imediato para contato (API Local e ZAPI)
    async sendImmediateMessage(numeroDeOrigem, mensagem, nome) {
        await this.prepareMessage(numeroDeOrigem, nome)

        await this.selectContact()

        await this.sendMessage(mensagem)
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio imediato para contato (API Local e ZAPI) >> com anexo <<
    async sendImmediateMessageFile(numeroDeOrigem, mensagem, nome) {
        await this.prepareMessage(numeroDeOrigem, nome)

        await this.selectContact()

        await this.sendMessage(mensagem)
        await this.uploadFile()
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio imediato para contato (API Oficial)
    async sendImmediateMessageOficial(numeroDeOrigem, nome) {
        await this.prepareMessage(numeroDeOrigem, nome)

        await this.selectContact()
        await this.sendTemplate()
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio imediato para contato (API Oficial) >> com anexo <<
    async sendImmediateMessageOficialFile(numeroDeOrigem, nome) {
        await this.prepareMessage(numeroDeOrigem, nome)

        await this.selectContact()

        await this.sendTemplateWithFile()
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio de mensagem agendada para contatos (API Local e ZAPI)
    async sendScheduledMessage(numeroDeOrigem, dia, horas, minutos, mensagem, nome) {
        await this.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)

        await this.selectContact()

        await this.sendMessage(mensagem)
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio de mensagem agendada para contatos (API Oficial)
    async sendScheduledMessageAPIOficial(numeroDeOrigem, dia, horas, minutos, nome) {
        await this.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)

        await this.selectContact()

        await this.sendTemplate()
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio de mensagem agendada para contatos (API Local e ZAPI) >>> com anexo <<<
    async sendScheduledMessageFile(numeroDeOrigem, dia, horas, minutos, mensagem, nome) {
        await this.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)

        await this.selectContact()

        await this.sendMessage(mensagem)
        await this.uploadFile()
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio de mensagem agendada para contatos (API Oficial) >>> com anexo <<<
    async sendScheduledMessageFileAPIOficial(numeroDeOrigem, dia, horas, minutos, nome) {
        await this.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)

        await this.selectContact()

        await this.sendTemplateWithFile()
        await this.clickSaveButton()
        await this.validatePostMessage()
    }


    // ************************ GRUPOS DE CONTATOS *******************************

    // Envio imediato para grupos de contatos (API Local e ZAPI)
    async sendImmediateMessageContactGroup(numeroDeOrigem, mensagem, nome, group) {
        await this.prepareMessage(numeroDeOrigem, nome)

        await this.selectContactGroup(group)

        await this.sendMessage(mensagem)
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio imediato para grupos de contatos (API Local e ZAPI) >> com anexo <<
    async sendImmediateMessageFileContactGroup(numeroDeOrigem, mensagem, nome, group) {
        await this.prepareMessage(numeroDeOrigem, nome)

        await this.selectContactGroup(group)

        await this.sendMessage(mensagem)
        await this.uploadFile()
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio imediato para grupos de contatos (API Oficial)
    async sendImmediateMessageOficialContactGroup(numeroDeOrigem, nome, group) {
        await this.prepareMessage(numeroDeOrigem, nome)

        await this.selectContactGroup(group)
        await this.sendTemplate()
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio imediato para grupos de contatos (API Oficial) >> com anexo <<
    async sendImmediateMessageOficialFileContactGroup(numeroDeOrigem, nome, group) {
        await this.prepareMessage(numeroDeOrigem, nome)

        await this.selectContactGroup(group)
        await this.sendTemplateWithFile()
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio de mensagem agendada para grupos de contatos (API Local e ZAPI)
    async sendScheduledMessageContactGroup(numeroDeOrigem, dia, horas, minutos, mensagem, nome, group) {
        await this.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)

        await this.selectContactGroup(group)
        await this.sendMessage(mensagem)
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    // Envio de mensagem agendada para grupos de contatos (API Oficial)
    async sendScheduledMessageOficialContactGroup(numeroDeOrigem, dia, horas, minutos, nome, group) {
        await this.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)

        await this.selectContactGroup(group)
        await this.sendTemplate()
        await this.clickSaveButton()
        await this.validatePostMessage()
    }

    async validatePostMessage() {
        const response = await this.p.waitForResponse(response =>
            response.url().includes('/messages') &&
            response.request().method() === 'POST' &&
            response.status() === 200
        )

        const data = await response.json()
        const id = data[0]?.id

        console.log('ID da mensagem:', id)
        expect(typeof id).toBe('number')

        const cadastroComSucesso = await this.p.getByRole('cell', { name: `${id}`, exact: true })

        try {
            await expect(cadastroComSucesso).toBeVisible()
            await cadastroComSucesso.click()

            console.log(`ID encontrado na interface: ${id}`)
            console.log('✅ Cadastrando corretamente. OK!')
        } catch (error) {
            console.error('❌ Não exibe na tela. Erro!')
            throw error
        }
    }

    async unscheduleMessageContactGroup(numeroDeOrigem, dia, horas, minutos, mensagem, nome, group, alert1, alert2) {
        await this.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)

        await this.selectContactGroup(group)
        await this.sendMessage(mensagem)
        await this.clickSaveButton()

        const alertLocator = (this.p.getByText(alert1).or(this.p.getByText(alert2)))
        await expect(alertLocator).toBeVisible()
    }

    async unscheduleMessageTag(numeroDeOrigem, dia, horas, minutos, mensagem, nome, tag, alert1, alert2) {
        await this.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)

        await this.selectTag(tag)
        await this.sendMessage(mensagem)
        await this.clickSaveButton()

        const alertLocator = (this.p.getByText(alert1).or(this.p.getByText(alert2)))
        await expect(alertLocator).toBeVisible()
    }

    async unscheduleMessageContact(numeroDeOrigem, dia, horas, minutos, mensagem, nome, alert1, alert2) {
        await this.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)

        await this.selectContact()
        await this.selectSecondContact()
        await this.sendMessage(mensagem)
        await this.clickSaveButton()

        const alertLocator = (this.p.getByText(alert1).or(this.p.getByText(alert2)))
        await expect(alertLocator).toBeVisible()
    }


}

