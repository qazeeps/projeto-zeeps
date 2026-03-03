const { test, expect } = require('../support')

const user = 'playwright.sempermissao'
const password = '654321'

test('Não pode encarteirar contato', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.checkpointChat()
    await page.chat.assignClient()
    await page.permissions.validateAssignClient()
})

test('Não pode sobrescrever outro atendente ao encarteirar cliente', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.checkpointChat()
    await page.chat.assignClient()
    await page.permissions.validateOverrideAgentOnAssignClient()
})

test('Não pode ver relatório do contato (Detalhes do Ticket)', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.checkpointChat()
    await page.chat.clickFirstTicket()
    await page.chat.viewTicketsDetails()
    await page.permissions.validateViewContactReport()
})

test('Não pode ver reports do contato (Detalhes do Ticket)', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.checkpointChat()
    await page.chat.clickFirstTicket()
    await page.chat.viewTicketsDetails()
    await page.permissions.validateViewContactDetailsReport()
})

test('Não pode exportar conversa para PDF', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.checkpointChat()
    await page.chat.clickFirstTicket()
    await page.chat.exportToPDF()
    await page.permissions.validateExportChatHistory()
})

test('NÃO FUNCIONA - Não pode transferir ticket não selecionado', async ({ page }) => {
    // 25.06.2025 - visto que não está funcionando
    // https://suporte.zeeps.com.br/front/problem.form.php?id=1684

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.checkpointChat()
    await page.chat.clickFirstTicket()
    await page.permissions.validateTransferUnassignedTicket()
})

test('Não pode visualizar a aba SEM DEPARTAMENTO', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.checkpointChat()
    await page.chat.clickFirstTicket()
    await page.permissions.validateViewTicketsWithoutDepartment()
})