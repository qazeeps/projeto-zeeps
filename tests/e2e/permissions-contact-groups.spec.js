const { test, expect } = require('../support')

test('Não pode acessar grupos de contatos privados', async ({ page }) => {
    const user = 'playwright.sempermissao'
    const password = '654321'
    await page.login.do(user, password)

    await page.dashboard.contactGroups()
    await page.permissions.validateAccessToPrivateContactGroups()
})