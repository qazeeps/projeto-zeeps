const { test, expect } = require('../support')

const user = 'mariana'
const password = '200400'

test('Não pode cadastrar feriado sem nome', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.holidays()

    await page.holidays.createWithoutName()
})

test('Não pode cadastrar feriado sem data', async ({ page }) => {
    const name = 'Feriado PW'

    await page.login.do(user, password)
    await page.dashboard.holidays()

    await page.holidays.createWithoutDate(name)
})

test('Não pode cadastrar com nome extenso', async ({ page }) => {
    const name = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'
    const day = '25'

    await page.login.do(user, password)
    await page.dashboard.holidays()
    await page.holidays.checkpoint()
    await page.holidays.newHoliday()
    await page.holidays.checkpointModal()
    await page.holidays.fillName(name)
    await page.holidays.clickHolidayDate() 
    await page.holidays.fillDay(day)
    await page.holidays.clickSaveButton()
    await page.holidays.toastFailed()
})

test('Deve cadastrar feriado', async ({ page }) => {
    const name = 'Feriado PW'
    const day = '25'

    await page.login.do(user, password)
    await page.dashboard.holidays()
    await page.holidays.checkpoint()
    await page.holidays.newHoliday()
    await page.holidays.checkpointModal()
    await page.holidays.fillName(name)
    await page.holidays.fillDate(day)
    await page.holidays.clickSaveButton()
    await page.holidays.validateSuccessID()
    await page.holidays.validateSuccess()
})
