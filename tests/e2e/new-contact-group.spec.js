const { test } = require('../support')
const { generateTitleGroup } = require('../utils/contactUtils.js')

const user = 'mariana'
const password = '200400'

test('Deve cadastrar novo grupo de contato e validar pelo JSON', async ({ page }) => {
    const { name } = generateTitleGroup()
    const code = 200

    await page.login.do(user, password)
    await page.dashboard.contactGroups()
    await page.contactsGroups.registerGroup(name)
    await page.contactsGroups.validatePostGroup(code)
})

test('Deve cadastrar novo grupo de contato e validar pela interface', async ({ page }) => {
    const { name } = generateTitleGroup()

    await page.login.do(user, password)
    await page.dashboard.contactGroups()
    await page.contactsGroups.registerGroup(name)

    const createdReason = name
    await page.contactsGroups.validateUI(createdReason)
})

test('Não pode cadastrar sem dados preenchidos', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.contactGroups()
    await page.contactsGroups.buttonNewGroup()
    await page.contactsGroups.clickSaveButton()
    await page.contactsGroups.validateWithMessage()
})

test('Não pode cadastrar grupo com título menor que 3 caracteres', async ({ page }) => {
    const name = 'a'

    await page.login.do(user, password)
    await page.dashboard.contactGroups()
    await page.contactsGroups.buttonNewGroup()
    await page.contactsGroups.fillTitle(name)
    await page.contactsGroups.clickSaveButton()
    await page.contactsGroups.validateWithMessage()
})

test('Não pode cadastrar grupo com título muito extenso', async ({ page }) => {
    const name = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'
    // 300 caracteres
    const code = 500

    await page.login.do(user, password)
    await page.dashboard.contactGroups()
    await page.contactsGroups.buttonNewGroup()
    await page.contactsGroups.fillTitle(name)
    await page.contactsGroups.clickSaveButton()
    await page.contactsGroups.validatePostGroup(code)
})