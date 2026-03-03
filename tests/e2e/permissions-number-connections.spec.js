const { test, expect } = require('../support')

const user = 'playwright.sempermissao'
const password = '654321'

test('Não pode iniciar/editar conexão - API OFICIAL', async ({ page }) => {
    const numeroDeOrigem = ' +55 62 9501-1173 '
    const nomeBotao = 'Ativo'

    await page.login.do(user, password)

    await page.dashboard.connections()
    await page.permissions.validateEditConnection(numeroDeOrigem, nomeBotao)
})

test('Não pode iniciar/editar conexão - API LOCAL', async ({ page }) => {
    const numeroDeOrigem = ' 556299416597 '
    const nomeBotao = 'Atualizar'

    await page.login.do(user, password)

    await page.dashboard.connections()
    await page.permissions.validateEditConnection(numeroDeOrigem, nomeBotao)
})

test('Não pode iniciar/editar conexão - Z-API', async ({ page }) => {
    const numeroDeOrigem = '556293870856'
    const nomeBotao = 'Atualizar'

    await page.login.do(user, password)

    await page.dashboard.connections()
    await page.permissions.validateEditConnection(numeroDeOrigem, nomeBotao)
})

test('Não pode iniciar/editar conexão - MESSENGER', async ({ page }) => {
    const conexao = '628092397062084'
    const nomeBotao = 'Ativo'

    await page.login.do(user, password)

    await page.dashboard.connections()
    await page.permissions.validateEditConnection(conexao, nomeBotao)
})

test('Não pode iniciar/editar conexão - INSTAGRAM', async ({ page }) => {
    const conexao = '17841475494822088'
    const nomeBotao = 'Ativo'

    await page.login.do(user, password)

    await page.dashboard.connections()
    await page.permissions.validateEditConnection(conexao, nomeBotao)
})

test('Não pode criar ticket no chat', async ({ page }) => {
    await page.login.do(user, password)

    await page.dashboard.chatPage()
    await page.dashboard.ensureUserIsOnline(user)
    await page.permissions.validateCreateTicket()
})

test('Não pode enviar template', async ({ page }) => {
    await page.login.do(user, password)

    await page.dashboard.chatPage()
    await page.dashboard.ensureUserIsOnline(user)
    await page.permissions.validateSendTemplate()
})

test('Não pode enviar mensagem agendada', async ({ page }) => {
    await page.login.do(user, password)

    await page.dashboard.messages()
    await page.permissions.validateNewScheduledMessage()
})

test('Não pode enviar pesquisa de satisfação agendada', async ({ page }) => {    
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const descricao = 'Teste'
    const pesquisa = 'NPS - API LOCAL'

    await page.login.do(user, password)

    await page.dashboard.sendSatisfactionSurveys()
    await page.satisfactionSurveys.sendImmediate(numeroDeOrigem, descricao, pesquisa)
    await page.permissions.validateNewSatisfactionSurvey()
})
