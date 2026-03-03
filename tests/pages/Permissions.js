import { error } from 'console'

const { expect } = require('@playwright/test')
const { test } = require('../support')


export class Permissions {

    constructor(page) {
        this.page = page
        this.baseUrl = 'https://qa.zeeps.com.br/#/'
    }

    get p() {
        return this.page
    }

    // *********************** CHAT **************************

    async validateAssignClient() { // Encarteirar cliente
        await this.p.getByText('Usuário não autorizado a vincular contato ao atendente pelo chat!')
            .click()
    }

    async validateOverrideAgentOnAssignClient() {
        const alertOverrideText = 'Atendente sem autorização para sobrescrever outros atendentes nos contatos!'
        const alertOverride = this.p.getByText(alertOverrideText)

        if (await alertOverride.isVisible()) {
            console.log('✅ Validado com sucesso!')
            return
        }

        // Fecha modais de alerta
        await this.p.getByRole('button', { name: 'Ok' }).click()
        await this.p.getByRole('button', { name: 'Fechar' }).first().click()

        // Navega até permissões
        await this.p.getByRole('link', { name: 'Dashboard' }).click()
        await this.p.locator('a', { hasText: 'Atendentes' }).nth(2).click()
        await this.p.getByRole('link', { name: 'Permissões' }).click()
        await this.p.getByRole('row', { name: '󰅂 6 Todas desabilitadas' })
            .locator('button', { name: 'Editar' }).click()

        // Habilita permissão no Chat
        await this.p.getByRole('tab', { name: 'Chat' }).click()
        await this.p.getByRole('cell', { name: 'Encarteirar cliente', exact: true })
            .locator('span').first().click()
        await this.p.getByRole('button', { name: 'Salvar' }).click()

        // Refaz fluxo de encarteiramento
        await this.p.locator('span', { hasText: 'Chats' }).dblclick()
        await this.p.locator('//a[@href="/chat"]') // Verifica rota
        await this.p.getByPlaceholder('Procurar ticket').click()
        await this.p.locator('#rooms-list .vac-room-item').first().click()
        await this.p.locator('.vac-room-wrapper > div:nth-child(3) > svg').click()
        await this.p.getByText('Encarteirar contato', { exact: true }).click()
        await this.p.getByRole('button', { name: 'Encarteirar para mim' }).click()

        // Verifica se o alerta agora aparece
        await expect(alertOverride).toBeVisible()
    }

    async validateViewContactReport() {
        // Garante que a aba certa esteja carregada antes da verificação
        await this.p.locator('li[role="tab"]:has-text("Atendimento")').click()

        const contactReportLocator = this.p.getByText('Relatório do Contato')

        const count = await contactReportLocator.count()

        if (count === 0) {
            console.log('✅ Elemento "Relatório do Contato" não está presente na tela. OK!')
            return
        }

        const isVisible = await contactReportLocator.first().isVisible()

        if (isVisible) {
            // Marca visualmente no trace/vídeo (opcional)
            await contactReportLocator.first().click()

            throw new Error('❌ ERRO: Título "Relatório do Contato" está visível na tela.')
        } else {
            console.log('✅ Título "Relatório do Contato" está invisível. OK!')
        }
    }

    async validateViewContactDetailsReport() { // Ver reports do contato(Detalhes do ticket) 
        const tabReports = this.p.locator('li[role="tab"]:has-text("Reports")')

        const count = await tabReports.count()

        if (count === 0) {
            console.log('✅ Elemento "Reports" não está presente no DOM. OK!')
            return;
        }

        const isVisible = await tabReports.first().isVisible()

        if (isVisible) {
            await tabReports.first().click()
            throw new Error('❌ ERRO: Aba "Reports" está visível, mas deveria estar invisível.')
        } else {
            console.log('✅ Aba "Reports" está invisível. OK!')
        }
    }

    async validateExportChatHistory() { //  Exportar histórico de chat 
        await this.p.locator('div[role="alert"]', { name: 'Você não tem permissão para exportar o chat' }).click()
    }

    async validateTransferUnassignedTicket() { // Transferir ticket não selecionado 
        // 25.06.2025 - visto que não está funcionando
        // https://suporte.zeeps.com.br/front/problem.form.php?id=1684
    }

    async validateViewTicketsWithoutDepartment() { // Ver aba de tickets sem departamento 
        const aba = 'SEM DEPARTAMENTO'
        const tabLocator = this.p.locator('div.tabs ul li a').filter({
            hasText: aba
        })

        const count = await tabLocator.count()

        if (count === 0) {
            console.log('✅ Aba "SEM DEPARTAMENTO" não está visível. OK!')
            return;
        } else {
            await tabLocator.first().click()
            throw new Error('❌ Aba está visível. Erro!')
        }
    }

    // *********************** CONTATOS **************************

    async validateImportCSV() { // Importar CSV
        const importCSV = await this.p.locator('.file-label', { name: 'Importar CSV' })

        const count = await importCSV.count()

        if (count === 0) {
            console.log('✅ Botão "Importar CSV" não está visível. OK!')
            return;
        } else {
            throw new Error('❌ Botão "Importar CSV"  está visível. Erro!')
        }
    }

    async validateViewOtherAttendantsEncart(contato) { // Visualizar Encarteiramento de outros atendentes
        await this.page
            .getByPlaceholder('É possível pesquisar por Nome, CPF/CNPJ ou Telefone')
            .fill(contato)
        await this.p.keyboard.press('Enter')
        await this.p.waitForTimeout(2000)

        const contatoLocator = this.p.locator('td[data-label="ID"]').first()

        if (!(await contatoLocator.isVisible())) {
            await this.p.getByText('Não há registros a serem apresentados. Adicione um contato para aparecer nesta lista.')
                .click()
            console.log('✅ Contato não está visível. OK!')

        } else {
            const id = await contatoLocator.innerText()
            console.log('ID:', id)

            throw new Error('❌ Contato está visível. Erro!')
        }
    }

    async validateDeleteContact() { // Excluir contato
        const dropdown = await this.p.getByText('Outras ações')

        const count = await dropdown.count()

        if (count === 0) {
            console.log('✅ Dropdown "Outras Ações" está invisível. OK!')
            return;
        } else {
            throw new Error('❌ Dropdown "Outras Ações" está visível. Erro!')
        }
    }

    async validateEditContact() { // Editar contato
        const editContact = await this.page
            .locator('span.icon.vac-svg-button.dropdown-icon[role="button"]')
            .first()

        const count = await editContact.count()

        if (count === 0) {
            console.log('✅ Botão Atualizar está invisível. OK!')
            return;
        } else {
            throw new Error('❌ Botão Atualizar está visível. Erro!')
        }
    }

    async validateMergeContacts() { // Mesclar contatos
        await this.p.locator('label.b-checkbox').nth(1).click()
        await this.p.locator('label.b-checkbox').nth(2).click()

        const buttonMerge = await this.p.getByRole('button', { name: 'Mesclar Contatos' })
        const count = await buttonMerge.count()

        if (count === 0) {
            console.log('✅ Botão Mesclar Contatos está invisível. OK!')
            return;
        } else {
            throw new Error('❌ Botão Mesclar Contatos está visível. Erro!')
        }
    }
    // *********************** GRUPOS DE CONTATOS **************************

    async validateAccessToPrivateContactGroups() { //  Acessar grupos de contatos privados 
        const linhas = await this.p.locator('table tbody tr')
        const total = await linhas.count()

        for (let i = 0; i < total; i++) {
            const linha = linhas.nth(i)
            const possuiCadeado = await linha.locator('i.mdi.mdi-lock').count()

            if (possuiCadeado > 0) {
                const nomeGrupo = await linha.locator('td[data-label="Nome"]').innerText()
                console.log(`❌ Grupo "${nomeGrupo}" é privado!`)
                throw new Error('Encontrado pelo menos um grupo privado. Teste falhou.')
            }
        }
        console.log('✅ Todos os grupos são públicos. Teste passou.')
    }

    async validateTicketReportExport(tipo) { // Exportar relatório de tickets
        await this.p.getByText(' Ferramentas ')
            .click()
        await this.p.getByRole('button', { name: 'Exportar' })
            .click()
        await this.p.locator('label')
            .filter({ hasText: tipo })
            .locator('span')
            .first()
            .click()
        await this.p.locator('.modal-card-foot')
            .getByRole('button', { name: 'Exportar' })
            .click()

        await this.p.locator('div[role="alert"]', { name: 'Você não tem permissão para exportar relatórios de tickets' }).click()
    }

    async validateMassTicketTransfer() {
        await this.p.getByText(' Ferramentas ').click()

        await this.p.waitForTimeout(4000)

        const transferirTickets = this.p.locator('button:has-text("Transferir tickets em massa")')

        try {
            await expect(transferirTickets).toBeHidden()
            console.log('✅ Botão está invisível. OK!')
        } catch (error) {
            console.error('❌ Botão está visível. Erro!')
            throw error
        }
    }

    // *********************** PERMISSÕES DO NÚMERO **************************

    // Conexões - Geral

    async validateEditConnection(numeroDeOrigem, nomeBotao) { // Iniciar/editar conexão
        const linha = this.p.locator('tr', { hasText: numeroDeOrigem })
        await linha.waitFor()

        const botaoAtualizar = linha.locator('button:disabled', { hasText: nomeBotao })
        await botaoAtualizar.hover()

        const tooltip = linha.locator('.tooltip-content', { hasText: 'Você não tem permissão para atualizar esse número' }).nth(0)
        await expect(tooltip).toBeVisible()
        await expect(tooltip).toHaveText('Você não tem permissão para atualizar esse número')
    }

    // Chat

    async validateCreateTicket() { // Criar ticket
        await this.p.locator('.vac-svg-button > svg').first().click()

        await this.p.getByText('Selecionar contato para criar novo ticket')

        const select = this.p.locator('label:has-text("Número de origem")')
            .locator('..')
            .locator('select')

        await select.waitFor({ state: 'visible' })

        const options = select.locator('option')
        const count = await options.count()

        for (let i = 0; i < count; i++) {
            const value = await options.nth(i).getAttribute('value')
            if (value && value.trim() !== '') {
                throw new Error('Opções foram exibidas no select "Número de origem", mas não deveriam')
            }
        }
    }

    async validateSendTemplate() { // Enviar mensagem de template
        await this.p.locator('.vac-room-wrapper > div:nth-child(3) > svg')
            .click()
        await this.p.getByText('Enviar template', { exact: true })
            .click()
        await this.p.getByPlaceholder('Selecione um template...')
            .click()
        await this.p.getByRole('button', { name: 'apresentacao' }).click()
        await this.p.getByRole('button', { name: 'Enviar mensagem' }).click()

        const alert = await this.p.getByText('Usuário não tem permissão para enviar template para o número de origem do ticket selecionado!')

        try {
            await expect(alert).toBeVisible()
            console.log('✅ Validando corretamente. OK!')
        } catch (error) {
            console.error('❌ Validação não está ocorrendo. Erro!')
            throw error
        }
    }

    // Mensagens agendadas e Pesquisas Agendadas

    async validateNewScheduledMessage() {
        await expect(this.p.getByRole('link', { name: '󰃭 Mens. agendadas' }))
            .toBeVisible()
        await this.p.getByRole('link', { name: '󰃭 Mens. agendadas' }).click() // checkpoint

        await expect(this.p.getByRole('button', { name: ' Nova mensagem' })).toBeVisible()
        await this.p.getByRole('button', { name: ' Nova mensagem' }).click()

        const wrapper = this.p.locator('div.field', { hasText: 'Número de origem da mensagem' })
        const select = wrapper.locator('select')
        await expect(select).toBeVisible()
        const optionsCount = await select.locator('option').count()

        if (optionsCount === 0) {
            console.log('✅ Select "Número de origem da mensagem" está vazio. Teste passou!')
        } else {
            console.error(`❌ Select contém ${optionsCount} opção(ões). Teste falhou!`)
            throw new Error('Select não está vazio')
        }
    }

    async validateNewSatisfactionSurvey() {
        const alert = await this.p.getByText('Você não tem permissão para criar pesquisas agendadas no número selecionado!')

        try {
            await expect(alert).toBeVisible()
            console.log('✅ Validando corretamente. OK!')
        } catch (error) {
            console.error('❌ Validação não está ocorrendo. Erro!')
            throw error
        }
    }

    // **************************** POR URL *********************************

    async goto(path = '') {
        const finalUrl = `${this.baseUrl}${path}`
        await this.p.goto(finalUrl)
    }

    async notAutorized() {
        await this.p.getByText('Usuário não autorizado a acessar este recurso!').click()
    }

    // ****************************** Criando novo perfil ********************************

    async checkpointPermissionsProfiles() {
        await this.p.getByText('Perfis de permissões').nth(1).click()
    }

    async buttonNewProfile() {
        await this.p.getByRole('button', { name: 'Nova Permissão' }).click()
        await this.p.getByText('Inserir nova permissão').click()
    }

    async clickSaveButtonEnabled() {
        await this.p.getByRole('button', { name: 'Criar Permissão' }).click()
    }

    async clickSaveButtonDisabled() {
        await expect(
            this.p.locator('button.button.is-primary:has-text("Criar Permissão")'))
            .toBeDisabled()
    }

    async toastSuccess() {
        await this.p.getByText('Permissão criada com sucesso').click()
    }

    async toastFailed() {
        await this.p.getByText('Erro ao criar permissão').click()
    }

    async toastDuplicate() {
        await this.p.getByText('Não é possível criar um perfil de permissões com nome já existente.').click()
    }

    async clickNextButton() {
        await this.p.locator('.pagination-next').click()
    }

    async fillName(nome) {
        await this.p.getByPlaceholder('Nome').fill(nome)
    }

    async clickSwitch() {
        await this.p.getByLabel('Telas')
            .locator('label')
            .filter({ hasText: 'Selecionar todos' })
            .locator('span')
            .first()
            .click()
    }

    async validateSwitchActivate() {
        const permissionsVisible = await this.page
            .locator('span', { hasText: 'Chat' })
            .first()
            .isVisible()

        if (permissionsVisible) {
            console.log('Permissões visíveis...')
        } else {
            throw new Error('Não ativou o switch!')
        }
    }

    async validateCreateSuccess() {
        const [response] = await Promise.all([
            this.p.waitForResponse(async resp => {
                if (
                    resp.url().includes('/permissions') &&
                    resp.request().method() === 'POST'
                ) {
                    try {
                        const body = await resp.json()
                        return resp.status() === 200 && !!body?.id
                    } catch {
                        return false
                    }
                }
                return false
            })
        ])

        const status = response.status()

        let data = null
        try {
            data = await response.json()
        } catch {
            // mantém data como null
        }

        if (![200, 204].includes(status)) {
            throw new Error(`❌ Erro ao criar o perfil de permissões: Status ${status}`)
        }

        const profileId = data?.id
        if (profileId) {
            console.log(`🎫 Perfil criado com sucesso: ID ${profileId}`)
            return profileId
        } else {
            throw new Error('❌ Erro: Perfil não retornado na resposta')
        }
    }

}