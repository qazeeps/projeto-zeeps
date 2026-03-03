const { test, expect } = require('../support')
const { generateMessageData } = require('../utils/messagesUtils.js')

const user = 'mariana'
const password = '200400'
const complement = '\nPlaywright teste'

test('Sem anexo pela API Local - imediata', async ({ page }) => {
    const nome = 'Imediato - SEM anexo - API Local'
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = generateMessageData() + complement
    const grupo = 'Teste api local'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareMessage(numeroDeOrigem, nome)
    await page.messages.selectGroup(grupo)
    await page.messages.sendMessage(mensagem)
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Com anexo pela API Local - imediata', async ({ page }) => {
    const nome = 'Imediato - COM anexo - API Local'
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = generateMessageData() + complement
    const grupo = 'Teste api local'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareMessage(numeroDeOrigem, nome)
    await page.messages.selectGroup(grupo)
    await page.messages.sendMessage(mensagem)
    await page.messages.uploadFile()
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Sem anexo pela ZAPI - imediata', async ({ page }) => {
    const nome = 'Imediato - SEM anexo - ZAPI'
    const numeroDeOrigem = 'Z-API - 556293870856'
    const mensagem = generateMessageData() + complement
    const grupo = 'Teste Z-api'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareMessage(numeroDeOrigem, nome)
    await page.messages.selectGroup(grupo)
    await page.messages.sendMessage(mensagem)
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Com anexo pela ZAPI - imediata', async ({ page }) => {
    const nome = 'Imediato - COM anexo - ZAPI'
    const numeroDeOrigem = 'Z-API - 556293870856'
    const mensagem = generateMessageData() + complement
    const grupo = 'Teste Z-api'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareMessage(numeroDeOrigem, nome)
    await page.messages.selectGroup(grupo)
    await page.messages.sendMessage(mensagem)
    await page.messages.uploadFile()
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Sem anexo pela API Local - agendada', async ({ page }) => {
    const nome = 'Agendado - SEM anexo - API Local'
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const dia = '21'
    const horas = '10'
    const minutos = '20'
    const mensagem = generateMessageData() + complement
    const grupo = 'Teste api local'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)
    await page.messages.selectGroup(grupo)
    await page.messages.sendMessage(mensagem)
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})

test('Sem anexo pela ZAPI - agendada', async ({ page }) => {
    const nome = 'Agendado - SEM anexo - ZAPI'
    const numeroDeOrigem = 'Z-API - 556293870856'
    const dia = '21'
    const horas = '10'
    const minutos = '20'
    const mensagem = generateMessageData() + complement
    const grupo = 'Teste Z-api'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.prepareScheduledMessage(numeroDeOrigem, nome, dia, horas, minutos)
    await page.messages.selectGroup(grupo)
    await page.messages.sendMessage(mensagem)
    await page.messages.clickSaveButton()
    await page.messages.validatePostMessage()
})



