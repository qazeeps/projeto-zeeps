const { test, expect } = require('../support')

const user = 'mariana'
const password = '200400'

test('Não pode criar opção de menu sem título ou descrição', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.menuOptions()
    await page.menuOptions.checkpoint()
    await page.menuOptions.newMenuOption()
    await page.menuOptions.checkpointModal()
    await page.menuOptions.selectDepartment()
    await page.menuOptions.clickSaveButton()
    await page.menuOptions.validateTitleEmpty()
})

test('Não pode criar opção de menu sem atalho', async ({ page }) => {
    const descricao = 'Contabilidade'

    await page.login.do(user, password)
    await page.dashboard.menuOptions()
    await page.menuOptions.checkpoint()
    await page.menuOptions.newMenuOption()
    await page.menuOptions.checkpointModal()
    await page.menuOptions.selectDepartment()
    await page.menuOptions.fillDescription(descricao)
    await page.menuOptions.clickSaveButton()
    await page.menuOptions.validateOptionEmpty()
})

test('Não pode criar opção de menu com atalho duplicado', async ({ page }) => {
    const descricao = 'Contabilidade'
    const atalho = '1'

    await page.login.do(user, password)
    await page.dashboard.menuOptions()
    await page.menuOptions.newMenuOption()
    await page.menuOptions.checkpointModal()
    await page.menuOptions.selectDepartment()
    await page.menuOptions.fillDescription(descricao)
    await page.menuOptions.fillOptionShortcut(atalho)
    await page.menuOptions.clickSaveButton()
    await page.menuOptions.validateDuplicateOption()
})

test('Não pode criar opção de menu sem departamento', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.menuOptions()
    await page.menuOptions.checkpoint()
    await page.menuOptions.newMenuOption()
    await page.menuOptions.checkpointModal()
    await page.menuOptions.clickSaveButton()
    await page.menuOptions.validateDepartmentEmpty()
})

test('Não pode criar opção de menu sem tag atribuída', async ({ page }) => {
    const descricao = 'Contabilidade'
    const option = 'TAG'

    await page.login.do(user, password)
    await page.dashboard.menuOptions()
    await page.menuOptions.newMenuOption()
    await page.menuOptions.checkpointModal()
    await page.menuOptions.selectDepartment()
    await page.menuOptions.fillDescription(descricao)
    await page.menuOptions.selectOption(option)
    await page.menuOptions.clickSaveButton()
    await page.menuOptions.validateTagEmpty()
})

test('Não pode criar opção de menu sem integração selecionada', async ({ page }) => {
    const descricao = 'Contabilidade'
    const option = 'INT'

    await page.login.do(user, password)
    await page.dashboard.menuOptions()
    await page.menuOptions.newMenuOption()
    await page.menuOptions.checkpointModal()
    await page.menuOptions.selectDepartment()
    await page.menuOptions.fillDescription(descricao)
    await page.menuOptions.selectOption(option)
    await page.menuOptions.clickSaveButton()
    await page.menuOptions.validateIntegrationEmpty()
})

test('Não pode criar opção de menu sem agente de IA', async ({ page }) => {
    const descricao = 'Contabilidade'
    const option = 'AGE'

    await page.login.do(user, password)
    await page.dashboard.menuOptions()
    await page.menuOptions.newMenuOption()
    await page.menuOptions.checkpointModal()
    await page.menuOptions.selectDepartment()
    await page.menuOptions.fillDescription(descricao)
    await page.menuOptions.selectOption(option)
    await page.menuOptions.clickSaveButton()
    await page.menuOptions.validateAgentIAEmpty()
})

test('Não pode criar opção de menu informativa com redirecionamento sem departamento', async ({ page }) => {
    const descricao = 'Contabilidade'
    const option = 'INF'

    await page.login.do(user, password)
    await page.dashboard.menuOptions()
    await page.menuOptions.newMenuOption()
    await page.menuOptions.checkpointModal()
    await page.menuOptions.selectDepartment()
    await page.menuOptions.fillDescription(descricao)
    await page.menuOptions.selectOption(option)
    await page.menuOptions.checkDepartmentRedirection()
    await page.menuOptions.clickSaveButton()
    await page.menuOptions.validateDepartmentRedirection()
})

test('Não pode criar opção de menu com tag ativa, sem informar a tag', async ({ page }) => {
    const descricao = 'Contabilidade'
    const atalho = '509'

    await page.login.do(user, password)
    await page.dashboard.menuOptions()
    await page.menuOptions.newMenuOption()
    await page.menuOptions.checkpointModal()
    await page.menuOptions.selectDepartment()
    await page.menuOptions.fillDescription(descricao)
    await page.menuOptions.fillOptionShortcut(atalho)
    await page.menuOptions.activateTag()
    await page.menuOptions.clickSaveButton()
    await page.menuOptions.validateTagEmpty()
})

test('Deve cadastrar opção de menu', async ({ page }) => {
    const descricao = 'Contabilidade'
    const atalho = '506'

    await page.login.do(user, password)
    await page.dashboard.menuOptions()

    await page.menuOptions.deleteMenuOption(atalho)
    await page.menuOptions.newMenuOption()
    await page.menuOptions.checkpointModal()
    await page.menuOptions.selectDepartment()
    await page.menuOptions.fillDescription(descricao)
    await page.menuOptions.fillOptionShortcut(atalho)
    await page.menuOptions.clickSaveButton()
    await page.menuOptions.validateSuccessID()
})

