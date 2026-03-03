const { test, expect } = require('../support')
const { generateBusinessHourTitle } = require('../utils/contactUtils.js')

const user = 'mariana'
const password = '200400'

test('Deve cadastrar horário de funcionamento com sucesso e validar pelo JSON', async ({ page }) => {
    const name = generateBusinessHourTitle()
    const hour_1 = '10'
    const hour_2 = '20'

    await page.login.do(user, password)
    await page.dashboard.businessHours()
    await page.businessHours.checkpoint()
    await page.businessHours.newHour()
    await page.businessHours.checkpointModal()
    await page.businessHours.fillName(name)
    await page.businessHours.fillHours(hour_1, hour_2)
    await page.businessHours.clickSaveButton()
    await page.businessHours.validatePostHour()
})

test('Deve cadastrar horário de funcionamento com sucesso e validar pela interface', async ({ page }) => {
    const name = generateBusinessHourTitle()
    const hour_1 = '10'
    const hour_2 = '20'

    await page.login.do(user, password)
    await page.dashboard.businessHours()
    await page.businessHours.checkpoint()
    await page.businessHours.newHour()
    await page.businessHours.checkpointModal()
    await page.businessHours.fillName(name)
    await page.businessHours.fillHours(hour_1, hour_2)
    await page.businessHours.clickSaveButton()

    const createdHour = name
    await page.businessHours.validateHourCreatedOnUI(createdHour)
})

test('Não pode salvar horário sem hora definida', async ({ page }) => {
    const name = 'Teste...'

    await page.login.do(user, password)
    await page.dashboard.businessHours()
    await page.businessHours.checkpoint()
    await page.businessHours.newHour()
    await page.businessHours.checkpointModal()
    await page.businessHours.validateWithoutHour(name)
})

test('Não pode salvar horário com nome duplicado', async ({ page }) => {
    const name = 'Padrão'

    await page.login.do(user, password)
    await page.dashboard.businessHours()
    await page.businessHours.checkpoint()
    await page.businessHours.newHour()
    await page.businessHours.checkpointModal()
    await page.businessHours.validateDuplicateName(name)
})

test('Não pode salvar horário inválido', async ({ page }) => {
    const name = 'Padrão 2'

    await page.login.do(user, password)
    await page.dashboard.businessHours()
    await page.businessHours.checkpoint()
    await page.businessHours.newHour()
    await page.businessHours.checkpointModal()
    await page.businessHours.validateInvalidHour(name)
})

test('Não pode salvar com nome extenso', async ({ page }) => {
    const name = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'
    // 300 caracteres
    const hour_1 = '10'
    const hour_2 = '20'

    await page.login.do(user, password)
    await page.dashboard.businessHours()
    await page.businessHours.checkpoint()
    await page.businessHours.newHour()
    await page.businessHours.checkpointModal()
    await page.businessHours.validateNameTooLong(name, hour_1, hour_2)
})
