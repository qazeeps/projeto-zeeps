const { faker } = require('@faker-js/faker')

function generateContactData() {
  return {
    name: faker.person.fullName(),
    phone: faker.phone.number('55###########')
  }
}

/*function generateDescription() {
  return {
    description: faker.commerce.department()
  }
}*/

function generateBusinessHourTitle() {
  const options = [
    faker.company.name(),           // "TechNova Ltda"
    faker.commerce.department(),    // "Sports"
    faker.word.noun(),              // "Bakery"
    faker.location.city(),          // "Curitiba"
  ];
  return options[Math.floor(Math.random() * options.length)];
}

function generateTitleGroup() {
  const options = [
    'Ativos',
    'Inativos',
    'Leads Qualificados',
    'Leads Não Qualificados',
    'Prospecção',
    'Clientes VIP',
    'Clientes Novos',
    'Clientes Perdidos',
    'Clientes Recuperados',
    'Churn Prevenido',
    'Empresas Parceiras',
    'Parceiros Estratégicos',
    'Clientes Corporativos',
    'Clientes PME',
    'Clientes Enterprise',
    'Contatos Teste',
    'Contatos Importados',
    'Contatos Internos',
    'Contatos Externos',
    'Suporte N1',
    'Suporte N2',
    'Suporte N3',
    'Suporte Avançado',
    'Suporte Prioritário',
    'Atendimento Automático',
    'Atendimento Humano',
    'Clientes Quentes',
    'Clientes Frios',
    'Clientes Indecisos',
    'Clientes Potenciais',
    'Seguimento Financeiro',
    'Seguimento Saúde',
    'Seguimento Varejo',
    'Seguimento Telecom',
    'Seguimento Educação',
    'Testes QA',
    'Testes de Regressão',
    'Testes E2E',
    'Clientes Com Pendência',
    'Clientes Sem Pendência',
    'Conversão Alta',
    'Conversão Baixa',
    'Negociação em Curso',
    'Negociação Finalizada',
    'Negociação Perdida',
    'Campanha Ativa',
    'Campanha Encerrada',
    'Marketing Digital',
    'Marketing Offline',
    'Marketing ABM',
    'Clientes Receptivos',
    'Clientes Resistentes',
    'Leads Estratégicos',
    'Leads Indiretos',
    'Leads Diretos',
    'Base Fria',
    'Base Quente',
    'Base Mista',
    'Segmentação A',
    'Segmentação B',
    'Segmentação C',
    'Clientes Estáveis',
    'Clientes Criticos',
    'Clientes Sensíveis',
    'Clientes Internacionais',
    'Clientes Nacionais',
    'Clientes Premium',
    'Clientes Trial',
    'Clientes Demo',
    'Clientes Gratuitos',
    'Clientes Pagos',
    'Solicitações Pendentes',
    'Solicitações Resolvidas',
    'Suporte Especializado',
    'Projetos Ativos',
    'Projetos Encerrados',
    'Implantações',
    'Treinamentos',
    'Onboarding',
    'Offboarding',
    'Retenção',
    'Upsell',
    'Cross-Sell',
    'Pré-Venda',
    'Pós-Venda',
    'Contatos Inbound',
    'Contatos Outbound',
    'Workflow Ativo',
    'Workflow Pausado',
    'Workflow Encerrado',
    'Clientes Temporários',
    'Clientes Longo Prazo',
    'Clientes Alto Ticket',
    'Clientes Baixo Ticket',
    'Clientes Sociais',
    'Contatos WhatsApp',
    'Contatos Telefone',
    'Contatos Email',
    'Contatos Portal',
    'Contatos Bot',
    'Contatos Omnichannel',
    'Testes ZAPI',
    'Testes WhatsApp'
  ];
  const name = options[Math.floor(Math.random() * options.length)]
  return { name }
}

module.exports = {
  generateContactData,
  // generateDescription,
  generateBusinessHourTitle,
  generateTitleGroup
}