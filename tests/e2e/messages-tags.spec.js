const { test, expect } = require('../support')
const { generateMessageData } = require('../utils/messagesUtils.js')

const user = 'mariana'
const password = '200400'
const complement = '\nPlaywright teste'
const tag = 'Playwright - não mexer'

test('Não pode enviar mensagens duplicadas', async ({ page }) => {
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = 'Olá {nome}! Envio de mensagem para validar duplicidade - Playwright*'
    const nome = 'Validação mensagens duplicadas'
    const dia = '21'
    const horas = '09'
    const minutos = '30'
    const tag = 'Playwright (não mexer)'
    const alert1 = 'Nenhuma mensagem foi agendada. Verifique os dados e tente novamente.'
    const alert2 = 'Uma solicitação idêntica foi processada recentemente. Por favor, aguarde alguns minutos antes de tentar novamente.'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.unscheduleMessageTag(numeroDeOrigem, dia, horas, minutos, mensagem, nome, tag, alert1, alert2)
})

test('Não pode enviar mensagens sem variáveis para múltiplos contatos', async ({ page }) => {
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = 'Olá! Envio de mensagem para validar variáveis obrigatórias. *-*-*'
    const nome = 'Validação variáveis'
    const dia = '21'
    const horas = '09'
    const minutos = '10'
    const tag = 'Playwright (não mexer)'
    const alert1 = 'É necessário informar o uso de variáveis'
    const alert2 = alert1

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.unscheduleMessageTag(numeroDeOrigem, dia, horas, minutos, mensagem, nome, tag, alert1, alert2)
})

test('Sem anexo pela API Local - imediata', async ({ page }) => {
    const nome = 'Imediato - SEM anexo - API Local'
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareMessage(numeroDeOrigem, nome)
    await page.messages.selectTag(tag)
    await page.messages.sendMessage(mensagem)
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Com anexo pela API Local - imediata', async ({ page }) => {
    const nome = 'Imediato - COM anexo - API Local'
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareMessage(numeroDeOrigem, nome)
    await page.messages.selectTag(tag)
    await page.messages.sendMessage(mensagem)
    await page.messages.uploadFile()
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Sem anexo pela ZAPI - imediata', async ({ page }) => {
    const nome = 'Imediato - SEM anexo - ZAPI'
    const numeroDeOrigem = 'Z-API - 556293870856'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareMessage(numeroDeOrigem, nome)
    await page.messages.selectTag(tag)
    await page.messages.sendMessage(mensagem)
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Com anexo pela ZAPI - imediata', async ({ page }) => {
    const nome = 'Imediato - COM anexo - ZAPI'
    const numeroDeOrigem = 'Z-API - 556293870856'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareMessage(numeroDeOrigem, nome)
    await page.messages.selectTag(tag)
    await page.messages.sendMessage(mensagem)
    await page.messages.uploadFile()
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Sem anexo pela API Oficial - imediata', async ({ page }) => {
    const nome = 'Imediato - SEM anexo - API Oficial'
    const numeroDeOrigem = 'API Oficial - +55 62 9501-1173'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareMessage(numeroDeOrigem, nome)
    await page.messages.selectTag(tag)
    await page.messages.sendTemplate()
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Com anexo pela API Oficial - imediata', async ({ page }) => {
    const nome = 'Imediato - COM anexo - API Oficial'
    const numeroDeOrigem = 'API Oficial - +55 62 9501-1173'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareMessage(numeroDeOrigem, nome)
    await page.messages.selectTag(tag)
    await page.messages.sendTemplateWithFile()
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Sem anexo pela API Local - agendada', async ({ page }) => {
    const nome = 'Agendado - SEM anexo - API Local'
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const dia = '19'
    const horas = '15'
    const minutos = '00'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)
    await page.messages.selectTag(tag)
    await page.messages.sendMessage(mensagem)
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Sem anexo pela ZAPI - agendada', async ({ page }) => {
    const nome = 'Agendado - SEM anexo - ZAPI'
    const numeroDeOrigem = 'Z-API - 556293870856'
    const dia = '19'
    const horas = '15'
    const minutos = '00'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)
    await page.messages.selectTag(tag)
    await page.messages.sendMessage(mensagem)
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})



