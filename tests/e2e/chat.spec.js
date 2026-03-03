const { test, expect } = require('../support')

const user = 'mariana'
const password = '200400'

async function abrirTicket(page, numeroDeOrigem, departamento, contato) {
    await page.chat.shouldOpenTicket(numeroDeOrigem, departamento, contato)
}

async function naoAbrirTicket(page, numeroDeOrigem, departamento, contato) {
    await page.chat.shouldNotOpenTicket(numeroDeOrigem, departamento, contato)
    await page.chat.isTicketNotOpened()
}

test('Não deve abrir o chat se o atendente estiver offline', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.chatPage()
    await page.dashboard.ensureUserIsOffline(user)
    await page.chat.offlineUser()
})

test('Deve abrir o chat se o atendente estiver online', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.checkpointChat()
})

test('Deve abrir ticket caso o contato não tenha nenhum aberto', async ({ page }) => {
    const numeroDeOrigem = '556293870856'
    // ZAPI:  Z-API - 556293870856 
    // API OFICIAL: +55 62 9501-1173
    // API LOCAL: 556299416597
    const departamento = 'Produto'
    const contato = 'Mariana Zeeps'

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.checkpointChat()
    await page.chat.shouldOpenTicket(numeroDeOrigem, departamento, contato)
})

test('Não deve abrir ticket caso o contato tenha ticket aberto', async ({ page }) => {
    const numeroDeOrigem = '556299416597'
    // ZAPI:  Z-API - 556293870856 
    // API OFICIAL: +55 62 9501-1173
    // API LOCAL: 556299416597
    const departamento = 'Produto'
    const contato = 'Mariana Zeeps'

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.shouldNotOpenTicket(numeroDeOrigem, departamento, contato)
    await page.chat.isTicketNotOpened()
})

test('Deve transferir ticket pelo menu da conversa', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.transferTicket()
})

test('Deve enviar mensagem de texto para o ticket do topo', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.sendMessage()
})

test('Deve enviar contato para o ticket do topo', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.sendContact()
})

test('Deve enviar mensagem predefinida para ticket do topo', async ({ page }) => {
    const title = 'Playwright - não mexer'
    
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.sendDefaultMessage(title)
})

test('Deve enviar mensagem predefinida com foto para ticket do topo', async ({ page }) => {
    const title = 'Playwright (com foto) - não mexer'

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.sendDefaultMessage(title)
})

test('Deve fechar o último ticket', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.closeTicket()
})

test('Não deve iniciar conversa pela aba Fechados - já possui aberto', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.validateIfOpenTicketExists()
})

test('Deve iniciar conversa pela aba Fechados - não possui aberto', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.createConversationFromClosedSuccess()
})

/*test('Deve enviar áudio no último ticket aberto', async ({ page }) => {
    const user = user

    await page.login.visit()
    await page.login.submit(user, password)

    await page.dashboard.isLoggedIn()
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.recordAudio()
}) */

test('Deve contar tickets da aba TODOS', async ({ page }) => {
    const aba = 'TODOS'

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.validateTabCountMatchesRenderedItems(aba)
})

test('Deve contar tickets da aba OUTROS ATENDENTES', async ({ page }) => {
    const aba = 'OUTROS ATENDENTES'

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.validateTabCountMatchesRenderedItems(aba)
})

test('Deve contar tickets da aba MEUS', async ({ page }) => {
    const aba = 'MEUS'
    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.validateTabCountMatchesRenderedItems(aba)
})

test('Deve contar tickets da aba PENDENTES', async ({ page }) => {
    const aba = 'PENDENTES'

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.validateTabCountMatchesRenderedItems(aba)
})

test('Deve contar tickets da aba GRUPOS', async ({ page }) => {
    const aba = 'GRUPOS'

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.validateTabCountMatchesRenderedItems(aba)
})

test('Deve contar tickets da aba ARQUIVADOS', async ({ page }) => {
    const aba = 'ARQUIVADOS'

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.validateTabCountMatchesRenderedItems(aba)
})

test('Deve contar tickets da aba FECHADOS', async ({ page }) => {
    const aba = 'FECHADOS'

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.validateTabCountMatchesRenderedItems(aba)
})

test('Deve contar tickets da aba SEM DEPARTAMENTO', async ({ page }) => {
    const aba = 'SEM DEPARTAMENTO'

    await page.login.do(user, password)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.validateTabCountMatchesRenderedItems(aba)
})



