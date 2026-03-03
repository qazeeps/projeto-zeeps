const { faker } = require('@faker-js/faker')

function generateTagData() {
    const title = faker.helpers.arrayElement([
        'Ativo ✅',
        'Inativo ❌',
        'Prospect 🎯',
        'Cliente 💼',
        'Lead Quente 🔥',
        'Lead Frio ❄️',
        'Em Negociação 🤝',
        'Aguardando Retorno ⏳',
        'Grupo A 🅰️',
        'Grupo B 🅱️',
        'Grupo VIP 👑',
        'Grupo Premium ⭐',
        'Campanha Instagram 📸',
        'Campanha Facebook 👍',
        'Campanha WhatsApp 💬',
        'Google Ads 🌎',
        'Landing Page 🖥️',
        'Pessoa Física 👤',
        'Pessoa Jurídica 🏢',
        'Fornecedor 🚚',
        'Parceiro 🤝',
        'Influenciador 📢',
        'Pós-venda 📦',
        'Pré-cadastro 📝',
        'Reativação ♻️',
        'Cliente Recorrente 🔁',
        'Prioridade Alta 🚨',
        'Prioridade Média ⚠️',
        'Prioridade Baixa 💤',
        'Financeiro 💰',
        'Comercial 📊',
        'Suporte 🛠️',
        'Atendimento 💬',
        'Cobrança 💳',
        'Contrato Assinado 📄',
        'Em Teste 🧪',
        'Implantação 🚀',
        'Onboarding 🎓',
        'Cancelado 🚫',
        'Aguardando Pagamento 💲',
        'Plano Básico 🥉',
        'Plano Intermediário 🥈',
        'Plano Premium 🥇',
        'Black Friday 🖤',
        'Natal 🎄',
        'Ano Novo 🎆',
        'Cliente Antigo 🏆',
        'Novo Cliente 🆕',
        'Indicação 🤗',
        'Oportunidade 🚀'
    ])
    
    return { title }
}

module.exports = {
    generateTagData
}