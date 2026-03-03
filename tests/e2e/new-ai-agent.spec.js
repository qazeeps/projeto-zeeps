const { test, expect } = require('../support')
const { generateAgentData } = require('../utils/agentsUtils.js')

const user = 'mariana'
const password = '200400'
const errorName = 'Nome do agente é obrigatório.'
const errorDescription = 'Descrição do agente é obrigatória.'
const errorDepartment = 'ID do departamento para transferências é obrigatório.'

test('Deve cadastrar agente de IA com sucesso e validar pela interface', async ({ page }) => {
    const { name: name, description: description, prompt: prompt } = generateAgentData()
    const department = 'Produto'

    await page.login.do(user, password)
    await page.dashboard.agentsAI()
    await page.agent.submitForm(name, description, department, prompt)
    await page.agent.alertSuccess()
})

test('Deve cadastrar agente de IA com sucesso e validar pelo JSON', async ({ page }) => {
    const { name: name, description: description, prompt: prompt } = generateAgentData()
    const department = 'Produto'
    const code = 201

    await page.login.do(user, password)
    await page.dashboard.agentsAI()
    await page.agent.submitForm(name, description, department, prompt)
    await page.agent.validatePostAgent(code)
})

test('Não pode cadastrar com campos vazios', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.agentsAI()
    await page.agent.buttonNewAgent()
    await page.agent.clickSaveButton()
    await page.agent.alertError(errorName)
    await page.agent.alertError(errorDescription)
    await page.agent.alertError(errorDepartment)
})

test('Não pode cadastrar sem nome do agente', async ({ page }) => {
    const { description: description } = generateAgentData()
    const department = 'Produto'

    await page.login.do(user, password)
    await page.dashboard.agentsAI()
    await page.agent.buttonNewAgent()
    await page.agent.fillDescription(description)
    await page.agent.selectDepartment(department)
    await page.agent.clickSaveButton()
    await page.agent.alertError(errorName)
})

test('Não pode cadastrar sem descrição do agente', async ({ page }) => {
    const { name: name } = generateAgentData()
    const department = 'Produto'

    await page.login.do(user, password)
    await page.dashboard.agentsAI()
    await page.agent.buttonNewAgent()
    await page.agent.fillName(name)
    await page.agent.selectDepartment(department)
    await page.agent.clickSaveButton()
    await page.agent.alertError(errorDescription)
})

test('Não pode cadastrar sem departamento para transferir', async ({ page }) => {
    const { name: name, description: description } = generateAgentData()

    await page.login.do(user, password)
    await page.dashboard.agentsAI()
    await page.agent.buttonNewAgent()
    await page.agent.fillName(name)
    await page.agent.fillDescription(description)
    await page.agent.clickSaveButton()
    await page.agent.alertError(errorDepartment)
})