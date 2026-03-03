const { test, expect } = require('../support')

test('Deve filtrar', async ({ page }) => {
    const user = 'mariana'

    await page.login.visit()
    await page.login.submit(user, '200400')
    await page.dashboard.reportsMenuOptions()
    await page.reportsMenuOptions.allFilters()
})