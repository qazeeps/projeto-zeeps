const { test, expect } = require('../support')

const user = 'mariana'
const password = '200400'

test('Deve cadastrar um novo departamento', async ({ page }) => {
    const departamento = 'Teste Playwright 2'
    await page.login.do(user, password)
    await page.dashboard.departments()
    await page.departments.newDepartment(departamento)
})

test('Não pode cadastrar novo departamento sem nome', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.departments()
    await page.departments.validateWithoutName()
})

test('Não pode cadastrar novo departamento com nome menor que 3 caracteres', async ({ page }) => {
    const departamento = 'QA'    
    await page.login.do(user, password)
    await page.dashboard.departments()
    await page.departments.validateNameTooSmall(departamento)
})

test('Não pode cadastrar com nome muito longo', async ({ page }) => {
    const departamento = 'TesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTesteTeste'
    await page.login.do(user, password)
    await page.dashboard.departments()
    await page.departments.validateNameTooLong(departamento)
})

test('Não pode habilitar fechamento automático com campos vazios', async ({ page }) => {
    const departamento = 'Teste'
    await page.login.do(user, password)
    await page.dashboard.departments()
    await page.departments.validateAutomaticClosureTab(departamento)
})

test('Não pode gravar sem selecionar opção "O que fazer caso as informações não sejam passadas."', async ({ page }) => {
    const departamento = 'Teste'
    await page.login.do(user, password)
    await page.dashboard.departments()
    await page.departments.validateMissingInfoBehavior(departamento)
})