const { test, expect } = require('../support')

const user = 'mariana'
const password = '200400'

test('Status', async ({ page }) => {
    const status = 'TOD'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.status(status)
})

test('Data de', async ({ page }) => {
    const date = '2000-01-01'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.startDate(date)
})

test('Data até', async ({ page }) => {
    const date = '2000-01-01'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.endDate(date)
})

test('ID do ticket (ignora outros filtros)', async ({ page }) => {
    const id = '1200'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.idTicket(id)
    await page.ticketsReport.buttonMoreFilters()
})

test('Número de origem', async ({ page }) => {
    const number = 'API Oficial/+55 62 9501-1173'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.buttonMoreFilters()
    await page.ticketsReport.originNumber(number)
})

test('Atendentes', async ({ page }) => {
    const name = 'Mariana Supervisora'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.buttonMoreFilters()
    await page.ticketsReport.attendant(name)
})

test('Contatos', async ({ page }) => {
    const contact = 'Mariana Zeeps'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.buttonMoreFilters()
    await page.ticketsReport.contacts(contact)
})

test('Departamentos', async ({ page }) => {
    const departamento = 'Administrativo'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.buttonMoreFilters()
    await page.ticketsReport.departments(departamento)
})

test('Nome ou telefone do cliente', async ({ page }) => {
    const telefone = '62984717184'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.buttonMoreFilters()
    await page.ticketsReport.clientName(telefone)
})

test('Tags', async ({ page }) => {
    const tag = 'Playwright (não mexer)'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.buttonMoreFilters()
    await page.ticketsReport.tags(tag)
})

test('Tipo do ticket', async ({ page }) => {
    const type = 'TOD'

    await page.login.do(user, password)
    await page.dashboard.ticketsReport()
    await page.ticketsReport.buttonMoreFilters()
    await page.ticketsReport.ticketType(type)
})