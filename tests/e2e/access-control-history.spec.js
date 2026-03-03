const { test, expect } = require('../support')

const userX = 'mariana'
const userY = 'playwright.testehistorico'
const passwordX = '200400'
const passwordY = '654321'

test('Dashboard: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyDashboardEmpty()
})

test('Reports - Opções de menu: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.reports('Opções de menu', 'Relatório de uso por menu')
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Reports - Departamentos: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.reports('Departamentos', 'Relatório de uso por departamento')
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Reports - Atendentes: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.reports('Atendentes', 'Relatório por atendente')
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Reports - Contatos: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.reports('Contatos', 'Relatório por contato')
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Reports - Pesquisa de Satisfação: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.reports('Pesq. satisfação', 'Relatório de pesquisas de satisfação')
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Dashboard de Atendentes: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.dashboardAttendants()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Mensagens Agendadas: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.messages()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Relatório de Tickets: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.ticketsReport()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Chat: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    const user = 'Mariana'
    
    await page.login.do(userX, passwordX)
    await page.dashboard.ensureUserIsOnline(user)
    await page.dashboard.chatPage()
    await page.chat.checkpointChat()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Grupos de WhatsApp: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.whatsappGroups()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Templates: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.newTemplate()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Departamentos: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.departments()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Atendentes: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.attendants()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Permissões: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.permissions()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyDashboardEmpty()
})

test('Opções de menu: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.menuOptions()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyDashboardEmpty()
})

test('Cadastro de contatos: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.newContacts()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Grupos de contatos: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.contactGroups()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Tags: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.tags()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Motivos de Fechamento: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.newClosingReason()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Horário de Funcionamento: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.businessHours()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyDashboardEmpty()
})

test('Feriados: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.holidays()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyDashboardEmpty()
})

test('Pesquisas de Satisfação: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.newSatisfactionSurveys()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Pesquisas Agendadas: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.sendSatisfactionSurveys()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Mensagens Predefinidas: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.newDefaultMessages()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Conexões: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.connections()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Configurações API Oficial: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.numberSettings('API Oficial', '+55 62 9501-1173')
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Configurações API Local: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.numberSettings('API LOCAL', '556299416597')
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Configurações Z-API: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.numberSettings('Z-API', '556293870856')
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Configurações Instagram: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.numberSettings('Instagram - Conexão QA Zeeps', '17841475494822088')
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Configurações Messenger: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.numberSettings('Messenger - Conexão QA Zeeps', '628092397062084')
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Configurações Gerais: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.generalSettings()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Agentes IA: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.agentsAI()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Aplicativos: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.agentsAI()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Portal de Parceiros: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.partnersPortal()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

test('Importação de Dados: não deve permitir acesso via histórico após trocar de usuário', async ({ page }) => {
    await page.login.do(userX, passwordX)
    await page.dashboard.importData()
    await page.dashboard.logout()

    await page.login.do(userY, passwordY)
    await page.dashboard.verifyAccessBlocked()
})

