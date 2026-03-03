const { test, expect } = require('../support')
const { generateTagData } = require('../utils/tagsUtils.js')

const user = 'mariana'
const password = '200400'

test('Deve cadastrar nova tag COM contato selecionado', async ({ page }) => {
    const name = 'Mariana Zeeps'
    const contact = 'Mariana Zeeps - 5514981537358'
    const { title: title } = generateTagData()

    await page.login.do(user, password)
    await page.dashboard.tags()
    await page.tags.newTagWithContact(name, contact, title)
})

test('Deve cadastrar nova tag SEM contato selecionado', async ({ page }) => {
    const { title: title } = generateTagData()

    await page.login.do(user, password)
    await page.dashboard.tags()
    await page.tags.newTagWithoutContact(title)
})

test('Deve validar se a tag cadastrada está visível no chat', async ({ page }) => {
    const { title: title } = generateTagData()
    const name = 'Mariana Zeeps'
    const contact = 'Mariana Zeeps - 5514981537358'

    await page.login.do(user, password)
    await page.dashboard.tags()
    await page.tags.newTagWithCheckVisibleInChat(name, contact, title)
})

test('Não deve cadastrar tag com nome duplicado', async ({ page }) => {
    const title = 'Playwright 1'

    await page.login.do(user, password)
    await page.dashboard.tags()
    await page.tags.buttonNewTag()
    await page.tags.fillTitle(title)
    await page.tags.clickSaveButton()
    await page.tags.validateDuplicateTitle(title)
})

test('Não deve cadastrar sem título', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.tags()
    await page.tags.validateWithoutName()
})


test('Não deve cadastrar com título muito extenso', async ({ page }) => {
    const title = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'
    // 300 caracteres

    await page.login.do(user, password)
    await page.dashboard.tags()
    await page.tags.buttonNewTag()
    await page.tags.fillTitle(title)
    await page.tags.clickSaveButton()
    await page.tags.validateLongTitleLength()
})