const { test, expect } = require('../support')
const { generateMessageData } = require('../utils/messagesUtils.js')

const user = 'mariana'
const password = '200400'
const complement = '\nPlaywright teste'

test('Não pode gravar mensagem sem nenhum campo preenchido', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.noFields()
})

test('Não pode gravar mensagem sem número de origem', async ({ page }) => {
    const nome = 'Erro'
    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.notOriginNumber(nome)
})

test('Não pode gravar mensagem sem contato', async ({ page }) => {
    const nome = 'Erro'
    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.notContact(nome)
})

test('Não pode gravar mensagem sem mensagem ou arquivo', async ({ page }) => {
    const nome = 'Erro'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.notMessage(nome)
})

test('Não pode enviar mensagens duplicadas', async ({ page }) => {
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = 'Olá {nome}! Envio de mensagem para validar duplicidade - Playwright*'
    const nome = 'Validação mensagens duplicadas'
    const dia = '13'
    const horas = '11'
    const minutos = '45'
    const alert1 = 'Nenhuma mensagem foi agendada. Verifique os dados e tente novamente.'
    const alert2 = 'Uma solicitação idêntica foi processada recentemente. Por favor, aguarde alguns minutos antes de tentar novamente.'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.unscheduleMessageContact(numeroDeOrigem, dia, horas, minutos, mensagem, nome, alert1, alert2)
})

test('Não pode enviar mensagens sem variáveis para múltiplos contatos', async ({ page }) => {
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = 'Olá! Envio de mensagem para validar variáveis obrigatórias. *-*-*'
    const nome = 'Validação variáveis'
    const dia = '13'
    const horas = '11'
    const minutos = '10'
    const alert1 = 'É necessário informar o uso de variáveis'
    const alert2 = alert1

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.unscheduleMessageContact(numeroDeOrigem, dia, horas, minutos, mensagem, nome, alert1, alert2)
})

test('Envio imediato - Sem anexo pela API Local', async ({ page }) => {
    const nome = 'Imediato - SEM anexo - API Local'
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem  = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessage(numeroDeOrigem, mensagem, nome)
})

test('Envio imediato - Com anexo pela API Local', async ({ page }) => {
    const nome = 'Imediato - COM anexo - API Local'
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessageFile(numeroDeOrigem, mensagem, nome)
})

test('Envio imediato - Sem anexo pela ZAPI', async ({ page }) => {
    const nome = 'Imediato - SEM anexo - ZAPI'
    const numeroDeOrigem = 'Z-API - 556293870856'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessage(numeroDeOrigem, mensagem, nome)
})

test('Envio imediato - Com anexo pela ZAPI', async ({ page }) => {
    const nome = 'Imediato - COM anexo - ZAPI'
    const numeroDeOrigem = 'Z-API - 556293870856'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessageFile(numeroDeOrigem, mensagem, nome)
})

test('Envio imediato - Sem anexo pela API Oficial', async ({ page }) => {
    const nome = 'Imediato - SEM anexo - API Oficial'
    const numeroDeOrigem = 'API Oficial - +55 62 9501-1173'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessageOficial(numeroDeOrigem, nome)
})

test('Envio imediato -  Com anexo pela API Oficial', async ({ page }) => {
    const nome = 'Imediato - COM anexo - API Oficial'
    const numeroDeOrigem = 'API Oficial - +55 62 9501-1173'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessageOficialFile(numeroDeOrigem, nome)
})

test('Envio agendado - Sem anexo pela API Local', async ({ page }) => {
    const nome = 'Agendado - SEM anexo - API Local'
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const dia = '19'
    const horas = '14'
    const minutos = '15'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendScheduledMessage(numeroDeOrigem, dia, horas, minutos, mensagem, nome)
})

test('Envio agendado - Com anexo pela API Local', async ({ page }) => {
    const nome = 'Agendado - COM anexo - API Local'
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const dia = '19'
    const horas = '14'
    const minutos = '15'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendScheduledMessageFile(numeroDeOrigem, dia, horas, minutos, mensagem, nome)
})

test('Envio agendado - Sem anexo pela ZAPI', async ({ page }) => {
    const nome = 'Agendado - SEM anexo - ZAPI'
    const numeroDeOrigem = 'Z-API - 556293870856'
    const dia = '19'
    const horas = '14'
    const minutos = '15'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendScheduledMessage(numeroDeOrigem, dia, horas, minutos, mensagem, nome)
})

test('Envio agendado - Com anexo pela ZAPI', async ({ page }) => {
    const nome = 'Agendado - COM anexo - ZAPI'
    const numeroDeOrigem = 'Z-API - 556293870856'
    const dia = '19'
    const horas = '14'
    const minutos = '15'
    const mensagem = generateMessageData() + complement

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendScheduledMessageFile(numeroDeOrigem, dia, horas, minutos, mensagem, nome)
})

test('Envio agendado - Sem anexo pela API Oficial', async ({ page }) => {
    const nome = 'Agendado - SEM anexo - API Oficial'
    const numeroDeOrigem = 'API Oficial - +55 62 9501-1173'
    const dia = '19'
    const horas = '14'
    const minutos = '15'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendScheduledMessageAPIOficial(numeroDeOrigem, dia, horas, minutos, nome)
})

test('Envio agendado - Com anexo pela API Oficial', async ({ page }) => {
    const nome = 'Agendado - COM anexo - API Oficial'
    const numeroDeOrigem = 'API Oficial - +55 62 9501-1173'
    const dia = '19'
    const horas = '14'
    const minutos = '15'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendScheduledMessageFileAPIOficial(numeroDeOrigem, dia, horas, minutos, nome)
})




