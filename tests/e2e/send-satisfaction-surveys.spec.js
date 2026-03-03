const { test, expect } = require('../support')

const user = 'mariana'
const password = '200400'

test('NPS - Contato - API Local', async ({page}) => {
    const numeroDeOrigem = "API LOCAL - 556299416597"
    const descricao = "Envio de pesquisa NPS - Playwright - API Local"
    const pesquisa = "NPS - GERAL"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()
    await page.satisfactionSurveys.sendImmediate(numeroDeOrigem, descricao, pesquisa)
    await page.satisfactionSurveys.validatePostScheduledSurvey()
})

test('CSAT - Contato - API Local', async ({page}) => {
    const numeroDeOrigem = "API LOCAL - 556299416597"
    const descricao = "Envio de pesquisa CSAT - Playwright - API Local"
    const pesquisa = "CSAT - GERAL"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()
    await page.satisfactionSurveys.sendImmediate(numeroDeOrigem, descricao, pesquisa)
    await page.satisfactionSurveys.validatePostScheduledSurvey()
})

test('Customizada - Contato - API Local', async ({page}) => {
    const numeroDeOrigem = "API LOCAL - 556299416597"
    const descricao = "Envio de pesquisa Customizada - Playwright - API Local"
    const pesquisa = "CUSTOMIZADA - GERAL"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()
    await page.satisfactionSurveys.sendImmediate(numeroDeOrigem, descricao, pesquisa)
    await page.satisfactionSurveys.validatePostScheduledSurvey()
})

test('NPS - Contato - Z-API', async ({page}) => {
    const numeroDeOrigem = "Z-API - 556293870856"
    const descricao = "Envio de pesquisa NPS - Playwright - Z-API"
    const pesquisa = "NPS - GERAL"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()
    await page.satisfactionSurveys.sendImmediate(numeroDeOrigem, descricao, pesquisa)
    await page.satisfactionSurveys.validatePostScheduledSurvey()
})

test('CSAT - Contato - Z-API', async ({page}) => {
    const numeroDeOrigem = "Z-API - 556293870856"
    const descricao = "Envio de pesquisa CSAT - Playwright - Z-API"
    const pesquisa = "CSAT - GERAL"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()
    await page.satisfactionSurveys.sendImmediate(numeroDeOrigem, descricao, pesquisa)
    await page.satisfactionSurveys.validatePostScheduledSurvey()
})

test('Customizada - Contato - ZAPI', async ({page}) => {
    const numeroDeOrigem = "Z-API - 556293870856"
    const descricao = "Envio de pesquisa Customizada - Playwright - Z-API"
    const pesquisa = "CUSTOMIZADA - GERAL"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()
    await page.satisfactionSurveys.sendImmediate(numeroDeOrigem, descricao, pesquisa)
    await page.satisfactionSurveys.validatePostScheduledSurvey()
})

test('NPS - Contato - API Oficial', async ({page}) => {
    const numeroDeOrigem = "API OFICIAL - +55 62 9501-1173"
    const descricao = "Envio de pesquisa NPS - Playwright - API Oficial"
    const pesquisa = "NPS - API OFICIAL - OK"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()
    await page.satisfactionSurveys.sendImmediate(numeroDeOrigem, descricao, pesquisa)
    await page.satisfactionSurveys.validatePostScheduledSurvey()
})

test('CSAT - Contato - API Oficial', async ({page}) => {
    const numeroDeOrigem = "API OFICIAL - +55 62 9501-1173"
    const descricao = "Envio de pesquisa CSAT - Playwright - API Oficial"
    const pesquisa = "CSAT - API OFICIAL - OK"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()
    await page.satisfactionSurveys.sendImmediate(numeroDeOrigem, descricao, pesquisa)
    await page.satisfactionSurveys.validatePostScheduledSurvey()
})

test('Customizada - Contato - API Oficial', async ({page}) => {
    const numeroDeOrigem = "API OFICIAL - +55 62 9501-1173"
    const descricao = "Envio de pesquisa Customizada - Playwright - API Oficial"
    const pesquisa = "CUSTOM - API OFICIAL - OK"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()
    await page.satisfactionSurveys.sendImmediate(numeroDeOrigem, descricao, pesquisa)
    await page.satisfactionSurveys.validatePostScheduledSurvey()
})

test('Não pode enviar pesquisa quando os campos não estão preenchidos', async ({page}) => {
    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()

    await page.satisfactionSurveys.buttonNewSS()
    await page.satisfactionSurveys.clickSaveButton()
    await page.satisfactionSurveys.validateSurveySelectedForScheduling()    
})

test('Não pode enviar pesquisa se nenhum destinatário for selecionado', async ({page}) => {
    const numeroDeOrigem = "API LOCAL - 556299416597"
    const descricao = "Não tem destinatário"
    const pesquisa = "NPS - GERAL"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()

    await page.satisfactionSurveys.sendImmediateWithoutContact(numeroDeOrigem, descricao, pesquisa)
})

test('Não pode enviar pesquisa se nenhum horário de funcionamento for selecionado', async ({page}) => {
    const numeroDeOrigem = "API LOCAL - 556299416597"
    const descricao = "Não tem horário de funcionamento"
    const pesquisa = "NPS - GERAL"

    await page.login.do(user, password)
    await page.dashboard.sendSatisfactionSurveys()

    await page.satisfactionSurveys.sendImmediateWithoutHour(descricao, pesquisa, numeroDeOrigem)
})