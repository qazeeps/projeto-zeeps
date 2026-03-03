const { test, expect } = require('../support')

const user = 'mariana'
const password = '200400'
const group = 'Mariana (2 contatos)'

test('Não pode enviar mensagens duplicadas', async ({ page }) => {
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = 'Olá {nome}! Envio de mensagem para validar duplicidade - Playwright* ////00000/'
    const nome = 'Validação mensagens duplicadas'
    const dia = '13'
    const horas = '10'
    const minutos = '45'
    const alert1 = 'Nenhuma mensagem foi agendada. Verifique os dados e tente novamente.'
    const alert2 = 'Uma solicitação idêntica foi processada recentemente. Por favor, aguarde alguns minutos antes de tentar novamente.'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendScheduledMessageContactGroup(numeroDeOrigem, dia, horas, minutos, mensagem, nome, group)
    await page.messages.unscheduleMessageContactGroup(numeroDeOrigem, dia, horas, minutos, mensagem, nome, group, alert1, alert2)
})

test('Não pode enviar mensagens sem variáveis', async ({ page }) => {
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = 'Olá! Envio de mensagem para validar variáveis obrigatórias. *-*-*'
    const nome = 'Validação variáveis'
    const dia = '13'
    const horas = '10'
    const minutos = '55'
    const alert1  = 'É necessário informar o uso de variáveis'
    const alert2 = alert1
    
    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.unscheduleMessageContactGroup(numeroDeOrigem, dia, horas, minutos, mensagem, nome, group, alert1, alert2)
})

test('Envio imediato - Sem anexo pela API Local', async ({ page }) => {
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = '-*--*Olá {nome}! Envio de mensagem imediata sem ANEXO / Grupo de contatos - API LOCAL - Grupo de contatos - Playwright*'
    const nome = 'Imediato - SEM ANEXO - API Local'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessageContactGroup(numeroDeOrigem, mensagem, nome, group)
})

test('Envio imediato - Com anexo pela API Local', async ({ page }) => {
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const mensagem = '///*Olá {nome}! Envio de mensagem imediata COM ANEXO / Grupo de contatos - API LOCAL - Playwright*'
    const nome = 'Imediato - COM ANEXO - API Local'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessageFileContactGroup(numeroDeOrigem, mensagem, nome, group)
})

test('Envio imediato - Sem anexo pela ZAPI', async ({ page }) => {
    const numeroDeOrigem = 'Z-API - 556293870856'
    const mensagem = '0000*Olá {nome}! Envio de mensagem imediata SEM ANEXO / Grupo de contatos - ZAPI - Playwright*'
    const nome = 'Imediato - SEM ANEXO - ZAPI'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessageContactGroup(numeroDeOrigem, mensagem, nome, group)
})

test('Envio imediato - Com anexo pela ZAPI', async ({ page }) => {
    const numeroDeOrigem = 'Z-API - 556293870856'
    const mensagem = '4536*Olá {nome}! Envio de mensagem imediata COM ANEXO / Grupo de contatos - ZAPI - Playwright*'
    const nome = 'Imediato - COM ANEXO - ZAPI'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessageFileContactGroup(numeroDeOrigem, mensagem, nome, group)
})

test('Envio imediato - Sem anexo pela API Oficial', async ({ page }) => {
    const numeroDeOrigem = 'API Oficial - +55 62 9501-1173'
    const nome = 'Imediato - sem ANEXO - API Oficial'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessageOficialContactGroup(numeroDeOrigem, nome, group)
})

test('Envio imediato - Com anexo pela API Oficial', async ({ page }) => {
    const numeroDeOrigem = 'API Oficial - +55 62 9501-1173'
    const nome = 'Imediato - COM ANEXO - API Oficial'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendImmediateMessageOficialFileContactGroup(numeroDeOrigem, nome, group)
})

test('Envio agendado - Sem anexo pela API Local', async ({ page }) => {
    const numeroDeOrigem = 'API LOCAL - 556299416597'
    const dia = '13'
    const horas = '10'
    const minutos = '10'
    const mensagem = '--0000-*Olá {nome}! Envio de mensagem agendada - API LOCAL - Playwright*'
    const nome = 'Agendado - sem ANEXO - API Local'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendScheduledMessageContactGroup(numeroDeOrigem, dia, horas, minutos, mensagem, nome, group)
})

test('Envio agendado - Sem anexo pela ZAPI', async ({ page }) => {
    const numeroDeOrigem = 'Z-API - 556293870856'
    const dia = '13'
    const horas = '10'
    const minutos = '10'
    const mensagem = '000----Olá {nome}! Envio de mensagem agendada - ZAPI - Playwright*'
    const nome = 'Agendado - sem ANEXO - ZAPI'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendScheduledMessageContactGroup(numeroDeOrigem, dia, horas, minutos, mensagem, nome, group)
})

test('Envio agendado - Sem anexo pela API Oficial', async ({ page }) => {
    const numeroDeOrigem = 'API Oficial - +55 62 9501-1173'
    const dia = '13'
    const horas = '10'
    const minutos = '10'
    const nome = 'Agendado - sem ANEXO - API Oficial'

    await page.login.do(user, password)
    await page.dashboard.messages()
    await page.messages.sendScheduledMessageOficialContactGroup(numeroDeOrigem, dia, horas, minutos, nome, group)
})



