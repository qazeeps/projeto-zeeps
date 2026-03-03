const { test, expect } = require('../support')
const { generateReasonData } = require('../utils/closingReasonUtils.js')

const user = 'mariana'
const password = '200400'

test('Deve cadastrar motivo de fechamento e validar pelo JSON', async ({ page }) => {
    const { description: description, message: message } = generateReasonData()

    await page.login.do(user, password)
    await page.dashboard.newClosingReason()
    await page.closingReasons.newClosingReasonWithValidatePost(description, message)

    console.log('Descrição do motivo de fechamento: ', description)
    console.log('Mensagem enviada ao cliente: ', message)
})

test('Deve cadastrar motivo de fechamento e validar pela interface', async ({ page }) => {
    const { description: description, message: message } = generateReasonData()

    await page.login.do(user, password)
    await page.dashboard.newClosingReason()
    await page.closingReasons.newClosingReasonWithValidateUi(description, message)

    console.log('Descrição do motivo de fechamento: ', description)
    console.log('Mensagem enviada ao cliente: ', message)
})

test('Não deve cadastrar com campos vazios', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.newClosingReason()
    await page.closingReasons.validateEmptyFields()
})

test('Não deve cadastrar sem descrição do motivo', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.newClosingReason()
    await page.closingReasons.buttonNewReason()
    await page.closingReasons.selectType()
    await page.closingReasons.selectRedirection()

    await page.closingReasons.clickSaveButton()
    await page.closingReasons.validateDescription()
})

test('Não deve cadastrar sem tipo', async ({ page }) => {
    const { description } = generateReasonData()

    await page.login.do(user, password)
    await page.dashboard.newClosingReason()
    await page.closingReasons.buttonNewReason()
    await page.closingReasons.fillDescription(description)
    await page.closingReasons.selectRedirection()

    await page.closingReasons.clickSaveButton()
    await page.closingReasons.validateType()
})

test('Não deve cadastrar sem redirecionamento', async ({ page }) => {
    const { description } = generateReasonData()

    await page.login.do(user, password)
    await page.dashboard.newClosingReason()
    await page.closingReasons.buttonNewReason()
    await page.closingReasons.fillDescription(description)
    await page.closingReasons.selectType()

    await page.closingReasons.clickSaveButton()
    await page.closingReasons.validateRedirection()
})

test('Não deve cadastrar com descrição extensa', async ({ page }) => {
    const description = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'
    // 300 caracteres
    const code = 500

    await page.login.do(user, password)
    await page.dashboard.newClosingReason()
    await page.closingReasons.buttonNewReason()
    await page.closingReasons.fillDescription(description)
    await page.closingReasons.selectType()
    await page.closingReasons.selectRedirection()
    await page.closingReasons.clickSaveButton()
    await page.closingReasons.validateNotPostReason(code)

})

