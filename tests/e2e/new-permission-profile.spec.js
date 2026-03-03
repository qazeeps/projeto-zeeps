const { test, expect } = require('../support')
const { generatePermissionProfile } = require('../utils/permissionProfilesUtils.js')

const user = 'mariana'
const password = '200400'

test('Deve cadastrar perfil de permissões somente com nome', async ({ page}) => {
    const { profile: nome } = generatePermissionProfile()
    
    await page.login.do(user, password)
    await page.dashboard.permissions()
    await page.permissions.checkpointPermissionsProfiles()
    await page.permissions.buttonNewProfile()
    await page.permissions.fillName(nome)
    await page.permissions.clickNextButton()

    await page.permissions.clickSwitch()
    await page.permissions.validateSwitchActivate()
    await page.permissions.clickNextButton()
    
    await page.permissions.clickSaveButtonEnabled()  
    
    try {
        // Tentativa principal: verificar toast de sucesso
        await page.permissions.toastSuccess({ timeout: 3000 })
    } catch {
        // Plano B: validar pela requisição
        await page.permissions.validateCreateSuccess()
    }
})

test('Não pode confirmar perfil de permissões sem nome', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.permissions()
    await page.permissions.checkpointPermissionsProfiles()
    await page.permissions.buttonNewProfile()
    await page.permissions.clickSaveButtonDisabled()
})

test('Não pode confirmar perfil de permissões sem nome até a última etapa', async ({ page}) => {
    await page.login.do(user, password)
    await page.dashboard.permissions()
    await page.permissions.checkpointPermissionsProfiles()
    await page.permissions.buttonNewProfile()
    await page.permissions.clickNextButton()
    await page.permissions.clickNextButton()
    await page.permissions.clickSaveButtonDisabled()
})

test('Não pode cadastrar perfil de permissões duplicado', async ({ page}) => {
    const nome = 'Geral'
    
    await page.login.do(user, password)
    await page.dashboard.permissions()
    await page.permissions.checkpointPermissionsProfiles()
    await page.permissions.buttonNewProfile()
    await page.permissions.fillName(nome)
    await page.permissions.clickNextButton()

    await page.permissions.clickSwitch()
    await page.permissions.validateSwitchActivate()
    await page.permissions.clickNextButton()
    
    await page.permissions.clickSaveButtonEnabled()  
    await page.permissions.toastDuplicate()
})

test('Não pode cadastrar perfil de permissões com nome extenso', async ({ page}) => {
    const nome = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'
    // 300 caracteres
    
    await page.login.do(user, password)
    await page.dashboard.permissions()
    await page.permissions.checkpointPermissionsProfiles()
    await page.permissions.buttonNewProfile()
    await page.permissions.fillName(nome)
    await page.permissions.clickNextButton()

    await page.permissions.clickSwitch()
    await page.permissions.validateSwitchActivate()
    await page.permissions.clickNextButton()
    
    await page.permissions.clickSaveButtonEnabled()  
    await page.permissions.toastFailed()
})