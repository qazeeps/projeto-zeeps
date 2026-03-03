const { test, expect } = require('../support')

const user = 'playwright.naomexer'
const password = '654321'

async function expectAccessDeniedTo(page, rota) {
    await page.permissions.goto(rota)
    await page.permissions.notAutorized()
}

test.beforeEach(async ({ page }) => {
    await page.login.do(user, password)
})

test('Não pode acessar a tela de Reports Opções de Menu', async ({ page }) => {
    await expectAccessDeniedTo(page, 'reports-menu')
})

test('Não pode acessar a tela de Reports Departamentos', async ({ page }) => {
    await expectAccessDeniedTo(page, 'departments-reports')
})

test('Não pode acessar a tela de Reports Atendentes', async ({ page }) => {
    await expectAccessDeniedTo(page, 'attendants-reports')
})

test('Não pode acessar a tela de Reports Contatos', async ({ page }) => {
    await expectAccessDeniedTo(page, 'contacts-reports')
})

test('Não pode acessar a tela de Reports Pesquisa de Satisfação', async ({ page }) => {
    await expectAccessDeniedTo(page, 'surveys-reports')
})

test('Não pode acessar a tela de Dashboard de Atendentes', async ({ page }) => {
    await expectAccessDeniedTo(page, 'attendantsDashboard')
})

test('Não pode acessar a tela de Mensagens Agendadas', async ({ page }) => {
    await expectAccessDeniedTo(page, 'messages')
})

test('Não pode acessar a tela de Relatório de Tickets', async ({ page }) => {
    await expectAccessDeniedTo(page, 'ticketsReport')
})

test('Não pode acessar a tela de Chats', async ({ page }) => {
    await page.dashboard.ensureUserIsOnline(user)
    await expectAccessDeniedTo(page, 'chat')
})

test('Não pode acessar a tela de Grupos Wpp', async ({ page }) => {
    await expectAccessDeniedTo(page, 'grupos-wpp')
})

test('Não pode acessar a tela de Templates', async ({ page }) => {
    await expectAccessDeniedTo(page, 'templates')
})

test('Não pode acessar a tela de Departamentos', async ({ page }) => {
    await expectAccessDeniedTo(page, 'departamentos')
})

test('Não pode acessar a tela de Atendentes', async ({ page }) => {
    await expectAccessDeniedTo(page, 'atendentes')
})

test('Não pode acessar a tela de Permissões', async ({ page }) => {
    await expectAccessDeniedTo(page, 'permissions')
})

test('Não pode acessar a tela de Opções de Menu', async ({ page }) => {
    await expectAccessDeniedTo(page, 'opcoes')
})

test('Não pode acessar a tela de Contatos', async ({ page }) => {
    await expectAccessDeniedTo(page, 'contatos')
})

test('Não pode acessar a tela de Grupos de Contatos', async ({ page }) => {
    await expectAccessDeniedTo(page, 'grupos')
})

test('Não pode acessar a tela de Tags', async ({ page }) => {
    await expectAccessDeniedTo(page, 'tags')
})

test('Não pode acessar a tela de Motivos de Fechamento de Tickets', async ({ page }) => {
    await expectAccessDeniedTo(page, 'razoes')
})

test('Não pode acessar a tela de Horários de Funcionamento', async ({ page }) => {
    await expectAccessDeniedTo(page, 'business-hours')
})

test('Não pode acessar a tela de Feriados', async ({ page }) => {
    await expectAccessDeniedTo(page, 'holidays')
})

test('Não pode acessar a tela de Pesquisas de Satisfação', async ({ page }) => {
    await expectAccessDeniedTo(page, 'satisfaction-surveys')
})

test('Não pode acessar a tela de Pesquisas Agendadas', async ({ page }) => {
    await expectAccessDeniedTo(page, 'scheduled-surveys')
})

test('Não pode acessar a tela de Mensagens Predefinidas', async ({ page }) => {
    await expectAccessDeniedTo(page, 'default-messages')
})

test('Não pode acessar a tela de Conexões', async ({ page }) => {
    await expectAccessDeniedTo(page, 'accounts')
})

test('Não pode acessar a tela de Configurações - Número API OFICIAL', async ({ page }) => {
    await expectAccessDeniedTo(page, 'configuracoes/+55%2062%209501-1173')
})

test('Não pode acessar a tela de Configurações - Número API Local', async ({ page }) => {
    await expectAccessDeniedTo(page, 'configuracoes/556299416597')
})

test('Não pode acessar a tela de Configurações - Número ZAPI', async ({ page }) => {
    await expectAccessDeniedTo(page, 'configuracoes/556293870856')
})

test('Não pode acessar a tela de Configurações - Instagram - QA Zeeps', async ({ page }) => {
    await expectAccessDeniedTo(page, 'configuracoes/17841475494822088')
})

test('Não pode acessar a tela de Configurações - Messenger - QA Zeeps', async ({ page }) => {
    await expectAccessDeniedTo(page, 'configuracoes/628092397062084')
})

test('Não pode acessar a tela de Configurações Gerais', async ({ page }) => {
    await expectAccessDeniedTo(page, 'configuracoes-gerais')
})

test('Não pode acessar a tela de Agentes IA', async ({ page }) => {
    await expectAccessDeniedTo(page, 'agents')
})

test('Não pode acessar a tela de Agentes IA (Cadastro)', async ({ page }) => {
    await expectAccessDeniedTo(page, 'agents/new')
})

test('Não pode acessar a tela de Aplicativos', async ({ page }) => {
    await expectAccessDeniedTo(page, 'applications')
})

test('Não pode acessar a tela de Integrações', async ({ page }) => {
    await expectAccessDeniedTo(page, 'integracoes')
})

test('Não pode acessar a tela de Webhooks', async ({ page }) => {
    await expectAccessDeniedTo(page, 'webhooks')
})

test('Não pode acessar a tela de Importação de Dados', async ({ page }) => {
    await expectAccessDeniedTo(page, 'external-api')
})







