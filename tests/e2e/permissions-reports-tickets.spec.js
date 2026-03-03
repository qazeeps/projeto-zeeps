const { test, expect } = require('../support')

const user = 'playwright.sempermissao'
const password = '654321'

test('Não pode fazer EXPORTAÇÃO SIMPLES de relatório de tickets', async ({ page }) => {
    const tipo = 'Exportação simples'
    
    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.permissions.validateTicketReportExport(tipo)
})

test('Não pode fazer EXPORTAÇÃO COM MENSAGENS de relatório de tickets', async ({ page }) => {
    const tipo = 'Exportação com mensagens'
    
    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.permissions.validateTicketReportExport(tipo)
})

test('Não pode transferir tickets em massa', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.permissions.validateMassTicketTransfer()
})
