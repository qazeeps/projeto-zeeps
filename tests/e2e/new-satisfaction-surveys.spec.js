const { test, expect } = require('../support')

const user = 'mariana'
const password = '200400'

test('Cadastro de pesquisa de satisfação NPS', async ({ page }) => {
    const nomePesquisa = "Pesquisa NPS - Playwright"
    const tipoDePesquisa = 'NPS'
    const pesquisa = "Em uma escala de 0 a 10, como avaliaria nosso atendimento?"

    await page.login.do(user, password)

    await page.dashboard.newSatisfactionSurveys()

    await page.satisfactionSurveys.registerSurvey(nomePesquisa, tipoDePesquisa, pesquisa)
    await page.satisfactionSurveys.clickSaveButton()
    await page.satisfactionSurveys.validatePostSurvey()
})

test('Cadastro de pesquisa de satisfação CSAT', async ({ page }) => {
    const nomePesquisa = "Pesquisa CSAT - Playwright 2"
    const tipoDePesquisa = 'CSAT'
    const pesquisa = "Em uma escala de 0 a 10, como avaliaria nosso produto?"

    await page.login.do(user, password)
    await page.dashboard.newSatisfactionSurveys()
    await page.satisfactionSurveys.registerSurvey(nomePesquisa, tipoDePesquisa, pesquisa)
    await page.satisfactionSurveys.clickSaveButton()
    await page.satisfactionSurveys.validatePostSurvey()
})

test('Cadastro de pesquisa de satisfação Customizada', async ({ page }) => {
    const nomePesquisa = "Pesquisa Customizada - Playwright 2"
    const pesquisa = "Solucionamos seu problema?"
    const tipoDePesquisa = 'Customizada'

    await page.login.do(user, password)
    await page.dashboard.newSatisfactionSurveys()
    await page.satisfactionSurveys.registerCustomSurvey(nomePesquisa, tipoDePesquisa, pesquisa)
    await page.satisfactionSurveys.clickSaveButton()
    await page.satisfactionSurveys.validatePostSurvey()
})

test('Não deve gravar pesquisa sem mensagem de justificativa', async ({ page }) => {
    const nomePesquisa = "Teste - sem mensagem de justificativa - validação"
    const tipoDePesquisa = 'CSAT'
    const pesquisa = "Em uma escala de 0 a 10, como avaliaria nosso produto?"

    await page.login.do(user, password)
    await page.dashboard.newSatisfactionSurveys()
    await page.satisfactionSurveys.registerSurveyWithoutJustificationMessage(nomePesquisa, tipoDePesquisa, pesquisa)
})

test('Não deve gravar pesquisa sem nenhum campo preenchido', async ({ page }) => {
    await page.login.do(user, password)

    await page.dashboard.newSatisfactionSurveys()

    await page.satisfactionSurveys.buttonNewSurvey()
    await page.satisfactionSurveys.clickSaveButton()
    await page.satisfactionSurveys.validateNoFields()
})

test('Não deve gravar pesquisa sem métrica definida', async ({ page }) => {
    const nomePesquisa = "Sem métrica"

    await page.login.do(user, password)

    await page.dashboard.newSatisfactionSurveys()
    await page.satisfactionSurveys.registerSurveyWithoutType(nomePesquisa)
})

test('Não deve gravar pesquisa sem nome da pesquisa', async ({ page }) => {
    const tipoDePesquisa = 'NPS'
    const pesquisa = 'Em uma escala de 0 a 10, como avaliaria nosso atendimento?'

    await page.login.do(user, password)

    await page.dashboard.newSatisfactionSurveys()
    await page.satisfactionSurveys.registerSurveyWithoutName(tipoDePesquisa, pesquisa)
})

test('Não deve gravar pesquisa com nome da pesquisa extenso', async ({ page }) => {
    const tipoDePesquisa = 'NPS'
    const pesquisa = 'Em uma escala de 0 a 10, como avaliaria nosso atendimento?'
    const nomePesquisa = '123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789123456789112345678912345678912345678912345678912345678912345678912345678912345678912345678912345678912345678911234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891234567891'
    // 300 caracteres

    await page.login.do(user, password)

    await page.dashboard.newSatisfactionSurveys()
    await page.satisfactionSurveys.registerSurvey(nomePesquisa, tipoDePesquisa, pesquisa)
    await page.satisfactionSurveys.clickSaveButton()
    await page.satisfactionSurveys.validateNotPostSatisfactionSurvey()
})

test('Não deve gravar pesquisa com e-mail de destino inválido', async ({ page }) => {
    const nomePesquisa = 'Validação - e-mail de destino inválido'
    const tipoDePesquisa = 'NPS'
    const pesquisa = 'Em uma escala de 0 a 10, como avaliaria nosso atendimento?'
    const email = 'oi'

    await page.login.do(user, password)
    await page.dashboard.newSatisfactionSurveys()
    await page.satisfactionSurveys.registerSurveyInvalidEmail(nomePesquisa, tipoDePesquisa, pesquisa, email)
})

test('Não deve gravar pesquisa faltando e-mail de destino', async ({ page }) => {
    const nomePesquisa = 'Validação - faltando e-mail de destino'
    const tipoDePesquisa = 'NPS'
    const pesquisa = 'Em uma escala de 0 a 10, como avaliaria nosso atendimento?'

    await page.login.do(user, password)
    await page.dashboard.newSatisfactionSurveys()
    await page.satisfactionSurveys.registerSurveyWithoutEmailDestination(nomePesquisa, tipoDePesquisa, pesquisa)
})

test('Não deve gravar pesquisa faltando nota para envio de e-mail', async ({ page }) => {
    const nomePesquisa = 'Validação - faltando nota para envio de e-mail'
    const tipoDePesquisa = 'NPS'
    const pesquisa = 'Em uma escala de 0 a 10, como avaliaria nosso atendimento?'
    const email = 'teste@teste.com'

    await page.login.do(user, password)
    await page.dashboard.newSatisfactionSurveys()
    await page.satisfactionSurveys.registerSurveyWithoutRating(nomePesquisa, tipoDePesquisa, pesquisa, email)
})
