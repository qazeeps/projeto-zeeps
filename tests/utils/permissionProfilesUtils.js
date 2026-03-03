function generatePermissionProfile() {
    const options = [
        'Supervisor',
        'Gerente',
        'Administrador',
        'Atendente',
        'Analista',
        'Coordenador',
        'Diretor',
        'Operador',
        'Financeiro',
        'Comercial',
        'Marketing',
        'Suporte N1',
        'Suporte N2',
        'Suporte N3',
        'Suporte Avançado',
        'Suporte Prioritário',
        'TI',
        'RH',
        'Qualidade',
        'Implantação',
        'Treinamento',
        'Pós-Venda',
        'Pré-Venda',
        'Customer Success',
        'Backoffice',
        'Auditoria',
        'Gestor de Contas',
        'Gestor Regional',
        'Supervisor Regional',
        'Admin Master'
    ];

    const profile = options[Math.floor(Math.random() * options.length)];

    return { profile }
}

module.exports = {
    generatePermissionProfile
}