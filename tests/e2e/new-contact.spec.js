const { test, expect } = require('../support')
const { generateContactData } = require('../utils/contactUtils.js')

const user = 'mariana'
const password = '200400'

test('Deve cadastrar contato e validar pelo JSON', async ({ page }) => {
    const { name: contactName, phone: contactNumber } = generateContactData()

    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.contacts.validatePostContact(contactName, contactNumber)

    console.log('Nome: ', contactName)
    console.log('Telefone: ', contactNumber)
})

test('Deve cadastrar contato e validar na interface', async ({ page }) => {
    const { name: contactName, phone: contactNumber } = generateContactData()

    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.contacts.submitForm(contactName, contactNumber)

    const createdContact = contactName

    console.log('Nome: ', contactName)
    console.log('Telefone: ', contactNumber)

    await page.contacts.searchContact(createdContact)    
})

test('Não pode gravar contato sem campos obrigatórios', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.contacts.validateNoInput()
})

test('Não pode gravar contato sem telefone', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.contacts.validateNoInput()
})

test('Não pode gravar contato com telefone < 10', async ({ page }) => {
    const contactName = 'Teste Playwright'
    const contactNumber = '1'

    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.contacts.validateTelephone(contactName, contactNumber)
})

test('Não pode gravar contato com telefone > 22', async ({ page }) => {
    const contactName = 'Teste Playwright'
    const contactNumber = '5485498489748487434434355446'

    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.contacts.validateTelephone(contactName, contactNumber)
})

test('Não pode gravar contato sem nome', async ({ page }) => {
    const { phone: contactNumber } = generateContactData()

    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.contacts.validateName(contactNumber)

    console.log('Telefone: ', contactNumber)
})

test('Não pode gravar contato duplicado', async ({ page }) => {
    const contactNumber = '556292378827'

    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.contacts.validateDuplicateContact(contactNumber)
})

test('Não pode gravar contato com nome extenso', async ({ page }) => {
    const contactName = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'
    // 300 caracteres
    const { phone: contactNumber } = generateContactData()

    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.contacts.validateNameTooLong(contactName, contactNumber)
})

test('Não pode gravar contato com telefone secundário extenso', async ({ page }) => {
    const { name: contactName, phone: contactNumber } = generateContactData()
    const contactSecondNumber = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'

    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.contacts.validateSecondNumberTooLong(contactName, contactNumber, contactSecondNumber)
})



