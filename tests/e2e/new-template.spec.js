const { test, expect } = require('../support')

const user = 'mariana'
const password = '200400'

test('Não pode cadastrar template sem nome', async ({ page }) => {
    await page.login.do(user, password)
    await page.dashboard.newTemplate()
    await page.templates.buttonNewTemplate()
    await page.templates.clickSaveButton()
    await page.templates.validateNameEmpty()
})

test('Não pode cadastrar template sem corpo da mensagem', async ({ page }) => {
    const nome = 'boas_vindas'
    
    await page.login.do(user, password)
    await page.dashboard.newTemplate()
    await page.templates.buttonNewTemplate()
    await page.templates.fillName(nome)
    await page.templates.clickSaveButton()
    await page.templates.validateBodyEmpty()
})

test('Não pode cadastrar template sem categoria', async ({ page }) => {
    const nome = 'boas_vindas'
    const corpoDaMensagem = 'teste'
    
    await page.login.do(user, password)
    await page.dashboard.newTemplate()
    await page.templates.buttonNewTemplate()
    await page.templates.fillName(nome)
    await page.templates.messageBody(corpoDaMensagem)
    await page.templates.clickSaveButton()
    await page.templates.validateCategoryEmpty()
})

test('Não pode cadastrar template com nome inválido', async ({ page }) => {
    const nome = 'boas-vindas'
    const categoria = 'Marketing'
    const corpoDaMensagem = 'teste'
    const rodape = 'teste'
    const texto = 'teste'
    
    await page.login.do(user, password)
    await page.dashboard.newTemplate()
    await page.templates.buttonNewTemplate()
    await page.templates.newTemplateCustomButton(nome, categoria, corpoDaMensagem, rodape, texto)
    await page.templates.clickSaveButton()
    await page.templates.validateInvalidName()
})

test('Novo template - Botão Personalizado - Cabeçalho: NENHUM', async ({ page }) => {
    const nome = 'botao_personalizado_qa'
    const categoria = 'Marketing'
    const corpoDaMensagem = '50% de descontos em nossos equipamentos. Valendo somente no dia de hoje (13/06/2025). Não perca!'
    const rodape = 'Promoção válida enquanto o estoque durar.'
    const texto = 'Tenho interesse'

    await page.login.do(user, password)
    await page.dashboard.newTemplate()
    await page.templates.buttonNewTemplate()
    await page.templates.newTemplateCustomButton(nome, categoria, corpoDaMensagem, rodape, texto)
})

test('Novo template - Botão Acessar Site - Cabeçalho: TEXTO', async ({ page }) => {
    const nome = 'botao_acessar_site'
    const categoria = 'Marketing'
    const textoCabecalho = 'Acessar site'
    const corpoDaMensagem = '50% de descontos em nossos equipamentos. Valendo somente no dia de hoje (13/06/2025). Não perca!'
    const rodape = 'Promoção válida enquanto o estoque durar.'
    const textoDoCampo = 'Site:'
    const url = 'https://zeeps.com.br'

    await page.login.do(user, password)
    await page.dashboard.newTemplate()
    await page.templates.buttonNewTemplate()
    await page.templates.newTemplateVisitSiteButton(nome, categoria, textoCabecalho, corpoDaMensagem, rodape, textoDoCampo, url)
})