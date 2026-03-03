const { test, expect } = require('../support')

const user = 'playwright.sempermissao'
const password = '654321'

test('Não pode importar CSV', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.permissions.validateImportCSV()
})

test('Não pode visualizar contatos encarteirados de outros atendentes / com encarteiramento', async ({ page }) => {
    const contato = 'playwright'

    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.permissions.validateViewOtherAttendantsEncart(contato)
})

test('Não pode editar contato', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.permissions.validateEditContact()
})

test('Não pode acessar o dropdown "Outras Ações"', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.permissions.validateDeleteContact()

    console.log("✅ A validação abrange:")
    console.log("   - Exclusão de contatos")
    console.log("   - Resetar termos de privacidade")
    console.log("   - Exportar dados")
    console.log("   - Sincronizar contatos do WhatsApp")
})

test('Não pode mesclar contatos', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.newContacts()
    await page.permissions.validateMergeContacts()
})