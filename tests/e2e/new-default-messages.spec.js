const { test, expect } = require('../support')

const user = 'mariana'
const password = '200400'

test('Deve cadastrar mensagem predefinida sem arquivo - todos os Departamentos', async ({ page }) => {
    const title = 'Msg Predefinida sem arquivo - Playwright'
    const message = 'Chave pix: (99) 99999-9999'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.newMessageAllDepartments(title, message)
})

test('Deve cadastrar mensagem predefinida sem arquivo - Departamento Comercial', async ({ page }) => {
    const title = 'Msg Predefinida sem arquivo - departamento Comercial - Playwright'
    const departament = 'Comercial'
    const message = 'Obrigado por adquirir nossos produtos. Estamos sempre à disposição.'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.newMessageDepartment(title, departament, message)
})

test('Deve cadastrar mensagem predefinida com arquivo PDF - todos os Departamentos', async ({ page }) => {
    const title = 'Msg Predefinida com arquivo PDF - todos os Departamentos - Playwright'
    const message = 'Obrigado por adquirir nossos produtos. Estamos sempre à disposição.'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.newMessageAllDepartmentsFilePDF(title, message)
})

test('Deve cadastrar mensagem predefinida com arquivo PDF - Departamento Produto', async ({ page }) => {
    const title = 'Msg Predefinida com arquivo PDF - Departamento Produto - Playwright'
    const departament = 'Produto'
    const message = 'Obrigado por adquirir nossos produtos. Estamos sempre à disposição.'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.newMessageDepartmentFilePDF(title, departament, message)
})

test('Deve cadastrar mensagem predefinida com Imagem - todos os Departamentos', async ({ page }) => {
    const title = 'Msg Predefinida com Imagem - todos os Departamentos - Playwright'
    const message = 'Obrigado por adquirir nossos produtos. Estamos sempre à disposição.'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.newMessageAllDepartmentsFileImage(title, message)
})

test('Deve cadastrar mensagem predefinida com Imagem - Departamento Administrativo', async ({ page }) => {
    const title = 'Msg Predefinida com Imagem - Departamento Administrativo - Playwright'
    const departament = 'Administrativo'
    const message = 'Obrigado por adquirir nossos produtos. Estamos sempre à disposição.'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.newMessageDepartmentFileImage(title, departament, message)
})

test('Deve cadastrar mensagem predefinida somente com arquivo', async ({ page }) => {
    const title = 'Msg Predefinida sem texto, somente arquivo - Playwright'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.newMessageOnlyFile(title)
})

test('Deve cadastrar mensagem predefinida para 3 departamentos', async ({ page }) => {
    const departament1 = 'Produto'
    const departament2 = 'Desenvolvimento'
    const departament3 = 'QA Zeeps'

    const title = 'Produto / Desenvolvimento / QA Zeeps'
    const message = 'Msg predefinida PLaywright - Produto / Desenvolvimento / QA Zeeps'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.newMessageDepartments(title, departament1, departament2, departament3, message)
})

test('Deve excluir mensagem predefinida com departamento', async ({ page }) => {
    const departament1 = 'Produto'
    const departament2 = 'Logística'
    const departament3 = 'QA Zeeps'

    const title = 'Excluir - com dpto'
    const message = 'Msg predefinida para excluir'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.newMessageDepartments(title, departament1, departament2, departament3, message)
    await page.defaultMessages.deleteMessage(title)
})

test('Deve excluir mensagem predefinida sem departamento', async ({ page }) => {
    const title = 'Excluir - sem departamento'
    const message = 'Msg predefinida para excluir'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.newMessageAllDepartments(title, message)
    await page.defaultMessages.deleteMessage(title)
})

test('Deve checar se não tem arquivo após cadastrar', async ({ page }) => {
    const title = 'Não pode ter arquivo'
    const message = 'Chave pix: (99) 99999-9999'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.deleteMessagesByTitle(title)
    await page.defaultMessages.newMessageAllDepartments(title, message)
    await page.defaultMessages.validateFileStatus(title, false) 
})

test('Deve checar se tem arquivo após cadastrar', async ({ page }) => {
    const title = 'Deve ter arquivo'
    const message = 'Chave pix: (99) 99999-9999'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.deleteMessagesByTitle(title)
    await page.defaultMessages.newMessageAllDepartmentsFilePDF(title, message)
    await page.defaultMessages.validateFileStatus(title, true)
})

test('Não deve registrar mensagem sem título', async ({ page }) => {
    const message = 'Obrigado por adquirir nossos produtos. Estamos sempre à disposição.'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.registerMessageWithoutTitle(message)
})

test('Não deve registrar mensagem sem mensagem ou arquivo', async ({ page }) => {
    const title = 'Não deve registrar sem message ou arquivo'

    await page.login.do(user, password)
    await page.dashboard.newDefaultMessages()
    await page.defaultMessages.registerMessageWithoutMessageOrFile(title)
})

// VERIFICAR COM DESENVOLVIMENTO SE O CAMPO TERÁ ALGUM LIMITE DE CARACTERES   

/* test('Não deve registrar message com textos muito longos ', async ({ page }) => {
    // obs.: não foi verificado qual o limite de caracteres e o campo não exibe a informação
    const title = 'Não deve registrar com textos muito longos'
    // const message = 'A tecnologia tem sido, ao longo da história, uma força propulsora das grandes transformações sociais, econômicas e culturais da humanidade. Desde a invenção da roda até a revolução da inteligência artificial, os avanços tecnológicos moldaram a forma como vivemos, trabalhamos, nos comunicamos e compreendemos o mundo. No século XXI, o ritmo dessas mudanças atingiu níveis sem precedentes, impulsionado pela convergência de várias inovações simultâneas: internet, dispositivos móveis, redes sociais, computação em nuvem, big data, biotecnologia, inteligência artificial, blockchain, entre outros. Vivemos em uma era digital onde a informação está disponível em abundância e de forma quase instantânea. Com apenas alguns cliques, podemos acessar bibliotecas inteiras, assistir a vídeos educacionais, realizar reuniões virtuais com pessoas de diferentes continentes, ou monitorar em tempo real a saúde por meio de dispositivos vestíveis. Esse novo paradigma trouxe benefícios enormes, como o aumento da produtividade, democratização do conhecimento, avanços na medicina e facilitação da vida cotidiana. No entanto, a mesma tecnologia que aproxima também pode afastar. A hiperconectividade tem provocado mudanças profundas nas relações interpessoais, muitas vezes substituindo o contato humano por interações mediadas por telas. As redes sociais, por exemplo, são ao mesmo tempo ferramentas de expressão e veículos de desinformação, bolhas ideológicas e pressão social. O vício em dispositivos eletrônicos, especialmente entre jovens, já é uma preocupação de saúde pública em muitos países, sendo relacionado ao aumento de casos de ansiedade, depressão e dificuldades de concentração. O mercado de trabalho também está sendo profundamente impactado. A automação de processos repetitivos e a introdução de robôs e sistemas de IA em tarefas antes executadas por humanos geram temores sobre desemprego em massa. Ao mesmo tempo, surgem novas profissões, exigindo habilidades antes inexistentes, como análise de dados, segurança cibernética, programação e pensamento computacional. Isso impõe um desafio ao sistema educacional, que precisa se adaptar rapidamente para preparar cidadãos capazes de prosperar em um cenário em constante transformação. Outro ponto importante é a desigualdade no acesso à tecnologia. Apesar dos avanços, milhões de pessoas ao redor do mundo ainda vivem em regiões sem conectividade ou com infraestrutura digital precária. A chamada "inclusão digital" é um passo fundamental para garantir que os benefícios da era tecnológica sejam distribuídos de forma equitativa. Governos, empresas e organizações da sociedade civil têm um papel central em promover políticas públicas que garantam acesso à internet de qualidade, equipamentos básicos e formação tecnológica desde os primeiros anos escolares. A segurança da informação é outro grande tema da era digital. A cada segundo, milhões de dados pessoais, financeiros e comportamentais são coletados por plataformas, aplicativos e dispositivos. O tratamento ético e transparente desses dados se tornou uma prioridade global, levando à criação de leis como a LGPD no Brasil e o GDPR na Europa. As empresas precisam rever suas práticas, adotar medidas rigorosas de proteção e respeitar a privacidade dos usuários, que hoje exigem mais controle sobre suas próprias informações. A inteligência artificial, por sua vez, é um dos campos mais promissores e ao mesmo tempo controversos da tecnologia atual. Sistemas de IA são capazes de aprender com grandes volumes de dados, realizar diagnósticos médicos com precisão superior à de especialistas humanos, prever padrões de consumo e até criar obras de arte. Contudo, sua aplicação levanta questões éticas sérias: como garantir que algoritmos sejam imparciais? Quem é responsável por decisões tomadas por uma máquina? Como evitar a substituição massiva de trabalhadores humanos? Na saúde, a tecnologia tem trazido avanços extraordinários. Desde a telemedicina até a edição genética com CRISPR, passando por próteses inteligentes e cirurgias robóticas, estamos vivendo uma revolução silenciosa nos cuidados com o corpo humano. A pandemia de COVID-19 acelerou ainda mais esse processo, mostrando a importância das tecnologias digitais para manter serviços essenciais em funcionamento durante períodos de crise. Por outro lado, o meio ambiente tem sido fortemente impactado pelo uso desenfreado da tecnologia. A produção de lixo eletrônico, o alto consumo energético dos data centers e a obsolescência programada de dispositivos são problemas reais. Felizmente, soluções sustentáveis vêm sendo desenvolvidas, como o uso de energias renováveis, reciclagem de materiais e design de produtos mais duráveis. A tecnologia também é aliada no monitoramento ambiental, agricultura de precisão e combate às mudanças climáticas. Por fim, a ética e a regulamentação precisam acompanhar o avanço tecnológico. Não se trata de frear a inovação, mas de garantir que ela seja orientada por valores humanos e sociais. A criação de comitês interdisciplinares, a escuta ativa da sociedade e o debate público são caminhos importantes para equilibrar liberdade de criação com responsabilidade coletiva. Em suma, a tecnologia é uma ferramenta poderosa — e como toda ferramenta, pode ser usada para o bem ou para o mal. Cabe a nós, como indivíduos, comunidades e nações, definir os rumos dessa transformação. O futuro não está escrito, e a maneira como usarmos a tecnologia nos próximos anos será decisiva para construir um mundo mais justo, conectado, sustentável e humano.A tecnologia tem sido, ao longo da história, uma força propulsora das grandes transformações sociais, econômicas e culturais da humanidade. Desde a invenção da roda até a revolução da inteligência artificial, os avanços tecnológicos moldaram a forma como vivemos, trabalhamos, nos comunicamos e compreendemos o mundo. No século XXI, o ritmo dessas mudanças atingiu níveis sem precedentes, impulsionado pela convergência de várias inovações simultâneas: internet, dispositivos móveis, redes sociais, computação em nuvem, big data, biotecnologia, inteligência artificial, blockchain, entre outros. Vivemos em uma era digital onde a informação está disponível em abundância e de forma quase instantânea. Com apenas alguns cliques, podemos acessar bibliotecas inteiras, assistir a vídeos educacionais, realizar reuniões virtuais com pessoas de diferentes continentes, ou monitorar em tempo real a saúde por meio de dispositivos vestíveis. Esse novo paradigma trouxe benefícios enormes, como o aumento da produtividade, democratização do conhecimento, avanços na medicina e facilitação da vida cotidiana. No entanto, a mesma tecnologia que aproxima também pode afastar. A hiperconectividade tem provocado mudanças profundas nas relações interpessoais, muitas vezes substituindo o contato humano por interações mediadas por telas. As redes sociais, por exemplo, são ao mesmo tempo ferramentas de expressão e veículos de desinformação, bolhas ideológicas e pressão social. O vício em dispositivos eletrônicos, especialmente entre jovens, já é uma preocupação de saúde pública em muitos países, sendo relacionado ao aumento de casos de ansiedade, depressão e dificuldades de concentração. O mercado de trabalho também está sendo profundamente impactado. A automação de processos repetitivos e a introdução de robôs e sistemas de IA em tarefas antes executadas por humanos geram temores sobre desemprego em massa. Ao mesmo tempo, surgem novas profissões, exigindo habilidades antes inexistentes, como análise de dados, segurança cibernética, programação e pensamento computacional. Isso impõe um desafio ao sistema educacional, que precisa se adaptar rapidamente para preparar cidadãos capazes de prosperar em um cenário em constante transformação. Outro ponto importante é a desigualdade no acesso à tecnologia. Apesar dos avanços, milhões de pessoas ao redor do mundo ainda vivem em regiões sem conectividade ou com infraestrutura digital precária. A chamada "inclusão digital" é um passo fundamental para garantir que os benefícios da era tecnológica sejam distribuídos de forma equitativa. Governos, empresas e organizações da sociedade civil têm um papel central em promover políticas públicas que garantam acesso à internet de qualidade, equipamentos básicos e formação tecnológica desde os primeiros anos escolares. A segurança da informação é outro grande tema da era digital. A cada segundo, milhões de dados pessoais, financeiros e comportamentais são coletados por plataformas, aplicativos e dispositivos. O tratamento ético e transparente desses dados se tornou uma prioridade global, levando à criação de leis como a LGPD no Brasil e o GDPR na Europa. As empresas precisam rever suas práticas, adotar medidas rigorosas de proteção e respeitar a privacidade dos usuários, que hoje exigem mais controle sobre suas próprias informações. A inteligência artificial, por sua vez, é um dos campos mais promissores e ao mesmo tempo controversos da tecnologia atual. Sistemas de IA são capazes de aprender com grandes volumes de dados, realizar diagnósticos médicos com precisão superior à de especialistas humanos, prever padrões de consumo e até criar obras de arte. Contudo, sua aplicação levanta questões éticas sérias: como garantir que algoritmos sejam imparciais? Quem é responsável por decisões tomadas por uma máquina? Como evitar a substituição massiva de trabalhadores humanos? Na saúde, a tecnologia tem trazido avanços extraordinários. Desde a telemedicina até a edição genética com CRISPR, passando por próteses inteligentes e cirurgias robóticas, estamos vivendo uma revolução silenciosa nos cuidados com o corpo humano. A pandemia de COVID-19 acelerou ainda mais esse processo, mostrando a importância das tecnologias digitais para manter serviços essenciais em funcionamento durante períodos de crise. Por outro lado, o meio ambiente tem sido fortemente impactado pelo uso desenfreado da tecnologia. A produção de lixo eletrônico, o alto consumo energético dos data centers e a obsolescência programada de dispositivos são problemas reais. Felizmente, soluções sustentáveis vêm sendo desenvolvidas, como o uso de energias renováveis, reciclagem de materiais e design de produtos mais duráveis. A tecnologia também é aliada no monitoramento ambiental, agricultura de precisão e combate às mudanças climáticas. Por fim, a ética e a regulamentação precisam acompanhar o avanço tecnológico. Não se trata de frear a inovação, mas de garantir que ela seja orientada por valores humanos e sociais. A criação de comitês interdisciplinares, a escuta ativa da sociedade e o debate público são caminhos importantes para equilibrar liberdade de criação com responsabilidade coletiva. Em suma, a tecnologia é uma ferramenta poderosa — e como toda ferramenta, pode ser usada para o bem ou para o mal. Cabe a nós, como indivíduos, comunidades e nações, definir os rumos dessa transformação. O futuro não está escrito, e a maneira como usarmos a tecnologia nos próximos anos será decisiva para construir um mundo mais justo, conectado, sustentável e humano.A tecnologia tem sido, ao longo da história, uma força propulsora das grandes transformações sociais, econômicas e culturais da humanidade. Desde a invenção da roda até a revolução da inteligência artificial, os avanços tecnológicos moldaram a forma como vivemos, trabalhamos, nos comunicamos e compreendemos o mundo. No século XXI, o ritmo dessas mudanças atingiu níveis sem precedentes, impulsionado pela convergência de várias inovações simultâneas: internet, dispositivos móveis, redes sociais, computação em nuvem, big data, biotecnologia, inteligência artificial, blockchain, entre outros. Vivemos em uma era digital onde a informação está disponível em abundância e de forma quase instantânea. Com apenas alguns cliques, podemos acessar bibliotecas inteiras, assistir a vídeos educacionais, realizar reuniões virtuais com pessoas de diferentes continentes, ou monitorar em tempo real a saúde por meio de dispositivos vestíveis. Esse novo paradigma trouxe benefícios enormes, como o aumento da produtividade, democratização do conhecimento, avanços na medicina e facilitação da vida cotidiana. No entanto, a mesma tecnologia que aproxima também pode afastar. A hiperconectividade tem provocado mudanças profundas nas relações interpessoais, muitas vezes substituindo o contato humano por interações mediadas por telas. As redes sociais, por exemplo, são ao mesmo tempo ferramentas de expressão e veículos de desinformação, bolhas ideológicas e pressão social. O vício em dispositivos eletrônicos, especialmente entre jovens, já é uma preocupação de saúde pública em muitos países, sendo relacionado ao aumento de casos de ansiedade, depressão e dificuldades de concentração. O mercado de trabalho também está sendo profundamente impactado. A automação de processos repetitivos e a introdução de robôs e sistemas de IA em tarefas antes executadas por humanos geram temores sobre desemprego em massa. Ao mesmo tempo, surgem novas profissões, exigindo habilidades antes inexistentes, como análise de dados, segurança cibernética, programação e pensamento computacional. Isso impõe um desafio ao sistema educacional, que precisa se adaptar rapidamente para preparar cidadãos capazes de prosperar em um cenário em constante transformação. Outro ponto importante é a desigualdade no acesso à tecnologia. Apesar dos avanços, milhões de pessoas ao redor do mundo ainda vivem em regiões sem conectividade ou com infraestrutura digital precária. A chamada "inclusão digital" é um passo fundamental para garantir que os benefícios da era tecnológica sejam distribuídos de forma equitativa. Governos, empresas e organizações da sociedade civil têm um papel central em promover políticas públicas que garantam acesso à internet de qualidade, equipamentos básicos e formação tecnológica desde os primeiros anos escolares. A segurança da informação é outro grande tema da era digital. A cada segundo, milhões de dados pessoais, financeiros e comportamentais são coletados por plataformas, aplicativos e dispositivos. O tratamento ético e transparente desses dados se tornou uma prioridade global, levando à criação de leis como a LGPD no Brasil e o GDPR na Europa. As empresas precisam rever suas práticas, adotar medidas rigorosas de proteção e respeitar a privacidade dos usuários, que hoje exigem mais controle sobre suas próprias informações. A inteligência artificial, por sua vez, é um dos campos mais promissores e ao mesmo tempo controversos da tecnologia atual. Sistemas de IA são capazes de aprender com grandes volumes de dados, realizar diagnósticos médicos com precisão superior à de especialistas humanos, prever padrões de consumo e até criar obras de arte. Contudo, sua aplicação levanta questões éticas sérias: como garantir que algoritmos sejam imparciais? Quem é responsável por decisões tomadas por uma máquina? Como evitar a substituição massiva de trabalhadores humanos? Na saúde, a tecnologia tem trazido avanços extraordinários. Desde a telemedicina até a edição genética com CRISPR, passando por próteses inteligentes e cirurgias robóticas, estamos vivendo uma revolução silenciosa nos cuidados com o corpo humano. A pandemia de COVID-19 acelerou ainda mais esse processo, mostrando a importância das tecnologias digitais para manter serviços essenciais em funcionamento durante períodos de crise. Por outro lado, o meio ambiente tem sido fortemente impactado pelo uso desenfreado da tecnologia. A produção de lixo eletrônico, o alto consumo energético dos data centers e a obsolescência programada de dispositivos são problemas reais. Felizmente, soluções sustentáveis vêm sendo desenvolvidas, como o uso de energias renováveis, reciclagem de materiais e design de produtos mais duráveis. A tecnologia também é aliada no monitoramento ambiental, agricultura de precisão e combate às mudanças climáticas. Por fim, a ética e a regulamentação precisam acompanhar o avanço tecnológico. Não se trata de frear a inovação, mas de garantir que ela seja orientada por valores humanos e sociais. A criação de comitês interdisciplinares, a escuta ativa da sociedade e o debate público são caminhos importantes para equilibrar liberdade de criação com responsabilidade coletiva. Em suma, a tecnologia é uma ferramenta poderosa — e como toda ferramenta, pode ser usada para o bem ou para o mal. Cabe a nós, como indivíduos, comunidades e nações, definir os rumos dessa transformação. O futuro não está escrito, e a maneira como usarmos a tecnologia nos próximos anos será decisiva para construir um mundo mais justo, conectado, sustentável e humano.A tecnologia tem sido, ao longo da história, uma força propulsora das grandes transformações sociais, econômicas e culturais da humanidade. Desde a invenção da roda até a revolução da inteligência artificial, os avanços tecnológicos moldaram a forma como vivemos, trabalhamos, nos comunicamos e compreendemos o mundo. No século XXI, o ritmo dessas mudanças atingiu níveis sem precedentes, impulsionado pela convergência de várias inovações simultâneas: internet, dispositivos móveis, redes sociais, computação em nuvem, big data, biotecnologia, inteligência artificial, blockchain, entre outros. Vivemos em uma era digital onde a informação está disponível em abundância e de forma quase instantânea. Com apenas alguns cliques, podemos acessar bibliotecas inteiras, assistir a vídeos educacionais, realizar reuniões virtuais com pessoas de diferentes continentes, ou monitorar em tempo real a saúde por meio de dispositivos vestíveis. Esse novo paradigma trouxe benefícios enormes, como o aumento da produtividade, democratização do conhecimento, avanços na medicina e facilitação da vida cotidiana. No entanto, a mesma tecnologia que aproxima também pode afastar. A hiperconectividade tem provocado mudanças profundas nas relações interpessoais, muitas vezes substituindo o contato humano por interações mediadas por telas. As redes sociais, por exemplo, são ao mesmo tempo ferramentas de expressão e veículos de desinformação, bolhas ideológicas e pressão social. O vício em dispositivos eletrônicos, especialmente entre jovens, já é uma preocupação de saúde pública em muitos países, sendo relacionado ao aumento de casos de ansiedade, depressão e dificuldades de concentração. O mercado de trabalho também está sendo profundamente impactado. A automação de processos repetitivos e a introdução de robôs e sistemas de IA em tarefas antes executadas por humanos geram temores sobre desemprego em massa. Ao mesmo tempo, surgem novas profissões, exigindo habilidades antes inexistentes, como análise de dados, segurança cibernética, programação e pensamento computacional. Isso impõe um desafio ao sistema educacional, que precisa se adaptar rapidamente para preparar cidadãos capazes de prosperar em um cenário em constante transformação. Outro ponto importante é a desigualdade no acesso à tecnologia. Apesar dos avanços, milhões de pessoas ao redor do mundo ainda vivem em regiões sem conectividade ou com infraestrutura digital precária. A chamada "inclusão digital" é um passo fundamental para garantir que os benefícios da era tecnológica sejam distribuídos de forma equitativa. Governos, empresas e organizações da sociedade civil têm um papel central em promover políticas públicas que garantam acesso à internet de qualidade, equipamentos básicos e formação tecnológica desde os primeiros anos escolares. A segurança da informação é outro grande tema da era digital. A cada segundo, milhões de dados pessoais, financeiros e comportamentais são coletados por plataformas, aplicativos e dispositivos. O tratamento ético e transparente desses dados se tornou uma prioridade global, levando à criação de leis como a LGPD no Brasil e o GDPR na Europa. As empresas precisam rever suas práticas, adotar medidas rigorosas de proteção e respeitar a privacidade dos usuários, que hoje exigem mais controle sobre suas próprias informações. A inteligência artificial, por sua vez, é um dos campos mais promissores e ao mesmo tempo controversos da tecnologia atual. Sistemas de IA são capazes de aprender com grandes volumes de dados, realizar diagnósticos médicos com precisão superior à de especialistas humanos, prever padrões de consumo e até criar obras de arte. Contudo, sua aplicação levanta questões éticas sérias: como garantir que algoritmos sejam imparciais? Quem é responsável por decisões tomadas por uma máquina? Como evitar a substituição massiva de trabalhadores humanos? Na saúde, a tecnologia tem trazido avanços extraordinários. Desde a telemedicina até a edição genética com CRISPR, passando por próteses inteligentes e cirurgias robóticas, estamos vivendo uma revolução silenciosa nos cuidados com o corpo humano. A pandemia de COVID-19 acelerou ainda mais esse processo, mostrando a importância das tecnologias digitais para manter serviços essenciais em funcionamento durante períodos de crise. Por outro lado, o meio ambiente tem sido fortemente impactado pelo uso desenfreado da tecnologia. A produção de lixo eletrônico, o alto consumo energético dos data centers e a obsolescência programada de dispositivos são problemas reais. Felizmente, soluções sustentáveis vêm sendo desenvolvidas, como o uso de energias renováveis, reciclagem de materiais e design de produtos mais duráveis. A tecnologia também é aliada no monitoramento ambiental, agricultura de precisão e combate às mudanças climáticas. Por fim, a ética e a regulamentação precisam acompanhar o avanço tecnológico. Não se trata de frear a inovação, mas de garantir que ela seja orientada por valores humanos e sociais. A criação de comitês interdisciplinares, a escuta ativa da sociedade e o debate público são caminhos importantes para equilibrar liberdade de criação com responsabilidade coletiva. Em suma, a tecnologia é uma ferramenta poderosa — e como toda ferramenta, pode ser usada para o bem ou para o mal. Cabe a nós, como indivíduos, comunidades e nações, definir os rumos dessa transformação. O futuro não está escrito, e a maneira como usarmos a tecnologia nos próximos anos será decisiva para construir um mundo mais justo, conectado, sustentável e humano.'
    await page.login.visit()
    await page.login.versionSystem()
    await page.login.submit('mariana', '200400')

    await page.dashboard.isLoggedIn()
    await page.dashboard.newDefaultMessages()
    
    await page.defaultMessages.registerMessageLongText(title, message)
}) */







