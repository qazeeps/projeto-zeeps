const { test, expect } = require('../support')
const { generateAttendantData } = require('../utils/attendantUtils.js')

const departamento = 'Desenvolvimento'
const user = 'mariana'
const password = '200400'

const attendantData = generateAttendantData()

test('Deve cadastrar novo atendente no departamento Desenvolvimento', async ({ page }) => {
    const { nomeAtendente: nomeAtendente } = attendantData

    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant(nomeAtendente, nomeAtendente, '654321')
    await page.attendant.selectDepartment(departamento)
    await page.attendant.selectPermissionProfile('3')
    await page.attendant.clickSaveButton()
    await page.attendant.validateRegistration(nomeAtendente)
})

test('Deve cadastrar novo atendente no departamento supervisionado Desenvolvimento', async ({ page }) => {
    const { nomeSupervisorDpto : nomeSupervisorDpto } = attendantData

    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant(nomeSupervisorDpto, nomeSupervisorDpto, '654321')
    await page.attendant.selectDepartment(departamento)
    await page.attendant.selectSupervisedDepartment(departamento)
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.clickSaveButton()
    await page.attendant.validateRegistration(nomeSupervisorDpto)
})

test('Deve cadastrar supervisor de todos os departamentos', async ({ page }) => {
    const { nomeSupervisor : nomeSupervisor } = attendantData

    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant(nomeSupervisor, nomeSupervisor, '654321')
    await page.attendant.flagAllDepartmentSupervisors()
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.clickSaveButton()
    await page.attendant.validateRegistration(nomeSupervisor)
})

test('Inativar atendente', async ({ page }) => {
    const atendente = 'teste123'

    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.isLoggedIn()
    await page.attendant.inactivateAttendant(atendente)
    await page.attendant.clickUpdateButton()
    await page.attendant.validateInactivate(atendente)
})

test('Não pode cadastrar sem campos preenchidos', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.clickSaveButton()
    await page.attendant.validateAllFieldsRequired()
})

test('Não pode cadastrar sem departamento', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant('qa', 'qa', '654321')
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.clickSaveButton()
    await page.attendant.validateDepartment()
})

test('Não pode cadastrar sem nome', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant('', 'qa', '654321')
    await page.attendant.selectDepartment(departamento)
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.clickSaveButton()
    await page.attendant.validateName()
})

test('Não pode cadastrar sem username', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant('qa', '', '654321')
    await page.attendant.selectDepartment(departamento)
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.clickSaveButton()
    await page.attendant.validateUsername()
})

test('Não pode cadastrar sem senha', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant('qa', 'qa', '')
    await page.attendant.selectDepartment(departamento)
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.clickSaveButton()
    await page.attendant.validatePassword()
})

test('Não pode cadastrar com WhatsApp incompleto ou inválido', async ({ page }) => {
    const whatsapp = '10'

    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillWhatsapp(whatsapp)
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.clickSaveButton()
    await page.attendant.validateInvalidedWhatsapp()
})

test('Não pode cadastrar com senha menor que 6 caracteres', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant('qa', 'qa', '12345')
    await page.attendant.selectDepartment(departamento)
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.clickSaveButton()
    await page.attendant.validatePassword()
})

test('Não pode cadastrar atendente existente', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant(user, user, password)
    await page.attendant.selectDepartment(departamento)
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.clickSaveButton()
    await page.attendant.checkDuplicateContactValidation()
})

test('Não pode cadastrar com nome muito extenso', async ({ page }) => {
    const userX = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'
    // 300 caracteres

    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant(userX, userX, '123456')
    await page.attendant.selectDepartment(departamento)
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.clickSaveButton()
    await page.attendant.validateInternalServerError()
})

test('Não pode cadastrar com código customizado muito extenso', async ({ page }) => {
    const customCode = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'
    // 300 caracteres

    await page.login.do(user, password)
    await page.dashboard.attendants()
    await page.attendant.newAttendant()
    await page.attendant.fillAttendant('teste65415', 'teste65415', '123456')
    await page.attendant.selectDepartment(departamento)
    await page.attendant.selectPermissionProfile('1')
    await page.attendant.fillCustomCode(customCode)
    await page.attendant.clickSaveButton()
    await page.attendant.validateInternalServerError()
})






