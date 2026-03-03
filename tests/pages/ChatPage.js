const { expect } = require('@playwright/test')

export class ChatPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async isLoggedIn() {
        await this.p.waitForLoadState('networkidle')
        await expect(this.page).toHaveURL('https://qa.zeeps.com.br/#/chat')
    }

    async offlineUser() {
        await this.page
            .getByText('Usuários offline não podem acessar o chat!')
            .click()
    }

    async checkpointChat() {
        await this.p.getByPlaceholder('Procurar ticket').click()
    }

    async openTicket(numeroDeOrigem, departamento, contato) {
        await this.p.locator('.vac-svg-button > svg').first().click()
        await this.p.getByText('Selecionar contato para criar novo ticket')

        await this.p.locator('span')
            .filter({ hasText: 'API OFICIAL - +55 62 9501-' })
            .getByRole('combobox')
            .selectOption(numeroDeOrigem)

        await this.p.locator('span')
            .filter({ hasText: 'Comercial Suporte Produto' })
            .getByRole('combobox')
            .selectOption(departamento)

        await this.p.getByPlaceholder('Selecione um contato')
            .type(contato, { delay: 50 })

        const opcaoContato = this.p.locator('.media-content', { hasText: contato }).first()
        await expect(opcaoContato).toBeVisible()
        await expect(opcaoContato).toBeEnabled()
        await opcaoContato.click()

        await this.p.getByRole('button', { name: 'Selecionar' }).click()

        const [response] = await Promise.all([
            this.p.waitForResponse(async resp => {
                return resp.url().includes('/tickets/createTicketWithNumber')
                    && resp.request().method() === 'POST'
                    && resp.status() === 200
                    && await resp.json().then(body => body?.id)
            }),
            this.p.getByRole('button', { name: 'Criar' }).click(),
            this.checkpointChat()
        ])
        return response
    }

    async shouldOpenTicket(numeroDeOrigem, departamento, contato) {
        const response = await this.openTicket(numeroDeOrigem, departamento, contato)
        const status = response.status()

        let data
        try {
            data = await response.json()
        } catch (error) {
            data = null
        }

        if (![200, 204].includes(status)) {
            throw new Error(`❌ Erro ao criar o ticket: Status: ${status}`)
        }

        const ticketId = data?.id
        if (ticketId) {
            console.log(`🎫 Ticket criado com sucesso: ID ${ticketId}`)
        } else {
            throw new Error('❌ Erro: ID do ticket não retornado.')
        }

        return ticketId
    }

    async shouldNotOpenTicket(numeroDeOrigem, departamento, contato) {
        const response = await this.openTicket(numeroDeOrigem, departamento, contato)
        const status = response.status()

        let data
        try {
            data = await response.json()
        } catch (error) {
            data = null
        }

        if (this.status === 200) {
            const ticketId = data?.id
            throw new Error(`❌ O ticket **não** deveria ter sido criado, mas foi. ID: ${ticketId ?? 'desconhecido'}`)
        }

        const modalTitle = await this.p.locator('.modal-card-title').textContent()
        console.log(`✅ Teste passou: criação do ticket falhou como esperado. Mensagem: "${modalTitle?.trim()}" (Status: ${status})`)
    }

    async modalOpenTicketIsClosed() {
        await expect(this.p.getByText('Selecionar contato para criar novo ticket')).not.toBeVisible()
    }

    async isTicketNotOpened() {
        await this.page
            .getByText('Já há um ticket aberto para o contato selecionado!')
            .click()
        await this.page
            .getByRole('button', { name: 'OK' })
            .click()
    }

    async clickFirstTicket() {
        await this.p.locator('#rooms-list .vac-room-item').first().click()
    }

    async recordAudio() {
        await this.checkpointChat()
        await this.clickFirstTicket()

        // Inicia a gravação
        await this.page
            .locator('div.vac-box-footer.vac-box-footer-border >> div.vac-svg-button')
            .first()
            .click()

        // Aguarda 7 segundos de gravação
        await this.p.waitForTimeout(7000)

        // Para a gravação (ícone de stop)
        await this.page
            .locator('div.vac-svg-button.vac-icon-audio-stop')
            .click()

        // Confirma envio do áudio
        await this.page
            .locator('div.vac-svg-button.vac-icon-audio-confirm')
            .click()
    }

    async cancelRecordAudio() {
        await this.p.locator('div.vac-svg-button.')
            .click()
            .waitFor(7000)
        await this.p.locator('div.vac-svg-button.vac-icon-audio-stop').click()
    }

    async sendMessage() {
        const message = 'Olá! Testando pelo playwright.'

        await this.p.getByPlaceholder('Digite sua mensagem')
            .nth(0)
            .fill(message)
        await this.p.keyboard.press('Enter')
        await this.p.getByText(message).click()
    }

    async sendContact() {
        await this.p.locator('span.icon.button-icon >> i.mdi-share-variant')
            .click()
        await this.p.getByText('Enviar contato').click()
        await this.p.getByRole('textbox', { name: 'Selecione um contato' }).click()
        await this.p.getByRole('textbox', { name: 'Selecione um contato' }).fill('mariana zeeps')
        await this.p.getByRole('button', { name: 'Mariana Zeeps -' }).click()
        await this.p.getByRole('button', { name: 'Selecionar' }).click()
    }

    async sendDefaultMessage(title) {
        await this.conversationMenu()
        await this.p.getByText('Mensagens predefinidas', { exact: true })
            .click()
        await this.p.getByText('Enviar mensagem predefinida').click()

        const section = await this.p.locator(`.columns.is-vcentered:has-text("${title}")`)
        await section.locator('button:has-text("Enviar")').click()

        await this.p.waitForResponse(res =>
            res.url().includes('/messages/predefined_message') &&
            res.request().method() === 'POST' &&
            res.status() === 200
        )
    }

    async conversationMenu() {
        await this.p.locator('.vac-room-wrapper > div:nth-child(3) > svg')
            .click()
    }

    async viewTicketsDetails() {
        await this.conversationMenu()
        await this.p.getByText('Detalhes do ticket', { exact: true })
            .click()
        await this.p.getByText('Detalhes do atendimento selecionado', { exact: true })
            .click()
    }

    async closeTicket() {
        await this.conversationMenu()
        await this.p.getByText('Fechar Ticket', { exact: true }).click()
        await this.p.getByRole('combobox').selectOption('72')
        await this.p.getByRole('button', { name: 'Fechar ticket' }).click()
        await this.p.getByRole('button', { name: 'Fechar', exact: true }).click()
        await this.p.getByText('Ticket fechado com sucesso!').click()
    }

    async transferTicket() {
        await this.conversationMenu()
        await this.p.getByText('Transferir ticket', { exact: true }).click()
        await this.p.getByRole('button', { name: 'Selecionar' }).click()
        await this.p.getByRole('button', { name: 'Transferir' }).click()
    }

    async exportToPDF() {
        await this.conversationMenu()
        await this.p.getByText('Exportar para PDF', { exact: true }).click()
    }

    async assignClient() { // Encarteirar contato
        await this.conversationMenu()
        await this.p.getByText('Encarteirar contato', { exact: true }).click()
        await this.p.getByRole('button', { name: 'Encarteirar para mim' }).click()
    }

    async createConversationFromClosed() {
        await this.checkpointChat()

        const aba = 'Fechados'
        await this.selectTab(aba)
        await this.p.locator('.vac-room-wrapper > div:nth-child(3) > svg').click()
        await this.p.getByText('Iniciar conversa', { exact: true }).click()
    }

    async validateIfOpenTicketExists() {
        await this.createConversationFromClosed()
        await this.isTicketNotOpened()
    }

    async createConversationFromClosedSuccess() {
        await this.createConversationFromClosed()
    }

    async selectTab(aba) {
        const tabLocator = this.p.locator('div.tabs ul li a').filter({
            hasText: aba
        })
        await tabLocator.waitFor({ state: 'visible', timeout: 10000 })
        await tabLocator.click()
    }

    async selectTabAndGetCount(aba) {
        await this.checkpointChat()

        const tabLocator = this.p.locator('div.tabs ul li a').filter({
            hasText: aba
        })
        await tabLocator.waitFor({ state: 'visible', timeout: 10000 })
        await tabLocator.click()

        const textTab = await tabLocator.textContent()
        const match = textTab.match(/\((\d+)\)|\s(\d+)$/)
        const totalFromTab = match ? parseInt(match[1] || match[2]) : 0

        return totalFromTab
    }

    async countAllRoomItemsByScrolling() {
        const roomList = this.p.locator('div.chat-window:visible >> #rooms-list')
        const roomItems = roomList.locator('.vac-room-item')

        await expect(roomList).toBeVisible()

        let previousCount = 0
        let currentCount = 0
        const maxScrollAttempts = 20
        let scrollAttempt = 0

        do {
            previousCount = await roomItems.count()

            await roomList.evaluate((node) => {
                node.scrollTop = node.scrollHeight
            });

            await this.p.waitForTimeout(500)

            currentCount = await roomItems.count()

            if (currentCount <= previousCount) {
                break
            }

            scrollAttempt++

        } while (scrollAttempt < maxScrollAttempts)

        return currentCount
    }

    async validateTabCountMatchesRenderedItems(aba) {
        const totalFromTab = await this.selectTabAndGetCount(aba)
        const totalByScroll = await this.countAllRoomItemsByScrolling()

        console.log(`Total tickets na aba "${aba}": ${totalFromTab}`)
        console.log(`Total tickets contados no scroll: ${totalByScroll}`)

        if (totalByScroll === totalFromTab) {
            console.log('✔️ Contagem bateu! Quantidade de tickets está correta.')
        } else {
            console.warn('❌ Contagem divergente! Quantidade de tickets não confere.')
        }

        expect(totalByScroll).toBe(totalFromTab)
    }
}