const { faker } = require('@faker-js/faker')

function generateMessageData() {
  const message = faker.helpers.arrayElement([

    `Olá {nome}! Como posso ajudar hoje?`,
    `Oi {nome}, tudo bem? Em que posso te auxiliar?`,
    `Olá {nome}! Como posso te atender?`,
    `Bom dia {nome}, o que deseja fazer?`,
    `Boa tarde {nome}! Como posso ajudar?`,
    `Boa noite {nome}, tudo certo? Como posso ajudar?`,
    `Oi {nome}! Me diga como posso te ajudar.`,
    `Olá {nome}, preciso de algumas informações. Como posso ajudar?`,
    `E aí {nome}! Como posso te atender?`,
    `Olá {nome}! Do que você precisa hoje?`,

    `Olá {telefone}! Como posso te ajudar hoje?`,
    `Oi {telefone}, tudo bem por aí? Em que posso te ajudar?`,
    `Boa tarde {telefone}! Como posso te auxiliar?`,
    `Bom dia {telefone}! Posso ajudar com algo?`,
    `Boa noite {telefone}! Como posso te atender?`,

    `Olá {nome}! Está precisando de alguma informação?`,
    `Oi {nome}, pode me dizer como posso ajudar?`,
    `Olá {nome}! Qual assunto deseja tratar hoje?`,
    `Oi {nome}! Como posso facilitar sua vida hoje?`,
    `Olá {nome}! Diga como posso te apoiar.`,

    `Olá {telefone}! O que posso fazer por você?`,
    `Oi {telefone}, posso ajudar em algo?`,
    `Olá {telefone}! Me diga qual seu interesse hoje.`,
    `Oi {telefone}! Como posso te atender?`,
    `Olá {telefone}! Posso te auxiliar com alguma dúvida?`,

    `Oi {nome}! Como posso colaborar hoje?`,
    `Olá {nome}! Em que posso te servir?`,
    `Oi {nome}! Como está? Em que posso ajudar?`,
    `Olá {nome}! No que posso te orientar?`,
    `Oi {nome}! Fico à disposição para ajudar.`,

    `Olá {telefone}! Como posso colaborar hoje?`,
    `Oi {telefone}! No que posso te ajudar agora?`,
    `Olá {telefone}! Fico à disposição.`,
    `Oi {telefone}! Se precisar, estou aqui para ajudar!`,
    `Olá {telefone}! Qual dúvida posso te esclarecer?`,

    `Olá {nome}! Como posso te auxiliar nesse atendimento?`,
    `Oi {nome}! Precisa resolver algo?`,
    `Olá {nome}! Pode contar comigo para te ajudar.`,
    `Oi {nome}! Posso te orientar com alguma coisa?`,
    `Olá {nome}! Vamos começar, como posso ajudar?`,

    `Oi {telefone}! Como posso te orientar?`,
    `Olá {telefone}! O que você deseja fazer agora?`,
    `Oi {telefone}! Qual informação você precisa?`,
    `Olá {telefone}! Como posso te auxiliar hoje?`,
    `Oi {telefone}! Vamos começar seu atendimento?`,

    `E aí {nome}! Tudo certo? Como posso ajudar?`,
    `Olá {nome}! Em que posso colaborar?`,
    `Oi {nome}! Estou aqui para ajudar.`,
    `Olá {nome}! Vamos iniciar seu atendimento?`,
    `Oi {nome}! Me diga o que precisa?`,

    `Olá {telefone}! Em que posso colaborar hoje?`,
    `Oi {telefone}! Me fale sua dúvida.`,
    `Olá {telefone}! Vamos iniciar seu atendimento.`,
    `Oi {telefone}! Estou aqui para te ajudar.`,
    `Olá {telefone}! Pode contar comigo.`,

    `Oi {nome}! O que deseja saber?`,
    `Olá {nome}! Qual sua dúvida?`,
    `Oi {nome}! Como posso te dar suporte?`,
    `Olá {nome}! Qual assunto deseja tratar?`,
    `Oi {nome}! Vamos lá, no que posso ajudar?`,

    `Oi {telefone}! Qual sua dúvida?`,
    `Olá {telefone}! Como posso te dar suporte?`,
    `Oi {telefone}! Vamos lá, o que precisa resolver?`,
    `Olá {telefone}! Qual assunto deseja tratar?`,
    `Oi {telefone}! Em que posso ajudar agora?`,

    `Olá {nome}! Como posso resolver isso para você?`,
    `Oi {nome}! Estou disponível, pode falar.`,
    `Olá {nome}! Me conte o que deseja.`,
    `Oi {nome}! Vamos resolver isso juntos.`,
    `Olá {nome}! Fale comigo, posso ajudar.`,

    `Oi {telefone}! Estou disponível, pode falar.`,
    `Olá {telefone}! Vamos resolver isso juntos.`,
    `Oi {telefone}! Me conte o que deseja.`,
    `Olá {telefone}! Posso te ajudar com isso.`,
    `Oi {telefone}! Vamos começar.`,

    `Olá {nome}! Fique à vontade para perguntar.`,
    `Oi {nome}! Qual informação você precisa?`,
    `Olá {nome}! Posso te passar detalhes se quiser.`,
    `Oi {nome}! Posso te auxiliar com dúvidas.`,
    `Olá {nome}! Me diga como posso contribuir.`,

    `Oi {telefone}! Fique à vontade para perguntar.`,
    `Olá {telefone}! Qual informação você precisa?`,
    `Oi {telefone}! Me diga como posso contribuir.`,
    `Olá {telefone}! Posso te auxiliar com dúvidas.`,
    `Oi {telefone}! Posso te passar detalhes.`,

    `Oi {nome}! Já estou aqui para ajudar!`,
    `Olá {nome}! Seu atendimento já começou.`,
    `Oi {nome}! Pode falar, estou ouvindo.`,
    `Olá {nome}! Me diga o que deseja.`,
    `Oi {nome}! Pronto para te atender!`,

    `Oi {telefone}! Pode falar, estou ouvindo.`,
    `Olá {telefone}! Pronto para te atender!`,
    `Oi {telefone}! Seu atendimento começou.`,
    `Olá {telefone}! Pode perguntar o que quiser.`,
    `Oi {telefone}! Estou por aqui para te ajudar.`,

    `Oi {nome}! Todas as informações estão comigo, como posso ajudar?`,
    `Olá {nome}! Diga o que precisa que eu te ajudo.`,
    `Oi {nome}! Como posso te direcionar?`,
    `Olá {nome}! Diga sua dúvida ou solicitação.`,
    `Oi {nome}! Vamos lá, como posso colaborar?`,

    `Oi {telefone}! Diga o que precisa que eu te ajudo.`,
    `Olá {telefone}! Como posso te direcionar?`,
    `Oi {telefone}! Vamos lá, em que posso colaborar?`,
    `Olá {telefone}! Diga sua dúvida ou pedido.`,
    `Oi {telefone}! Seu atendimento está em andamento.`

  ])

  return message
}

module.exports = {
  generateMessageData
}
