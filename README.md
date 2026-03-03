# Zeeps – Testes com Playwright

Este projeto contém testes automatizados com **Playwright** (JavaScript/Node.js).

---

## ✅ Importante

Antes de executar os testes, verifique se os dados utilizados são válidos para a base que está sendo testada.
Isso inclui informações como:

* Usuário e senha
* Horário de envio para agendamento de mensagens
* Outros dados específicos usados nos testes

Esses dados devem estar corretamente configurados para evitar falhas nos testes.

---

## 🧪 Estrutura da pasta `tests`

A pasta `tests` contém os testes automatizados do projeto e está organizada da seguinte forma:

### 📁 `e2e/`

Testes de ponta a ponta (end-to-end), divididos por funcionalidade.
Cada arquivo cobre uma área do sistema, como:

* Chat
* Login
* Cadastros
* Permissões
* Envio de pesquisas de satisfação e mensagens agendadas

### 📁 `pages/`

Arquivos que representam páginas da aplicação.
Utilizamos o padrão **Page Object Model**, que ajuda a manter os testes mais limpos e reutilizáveis.

### 📁 `support/`

Contém arquivos para simular cenários reais durante a execução dos testes.

### 📁 `utils/`

Contém funções auxiliares para manipulação de arquivos usados nos testes. No momento, inclui o **ticketHelper.js**, responsável por:

* Salvar o ID de um ticket em um arquivo JSON
* Ler o ID salvo para uso em testes
* Verificar se o arquivo de ticket existe

---

## 🚀 Como instalar e rodar este projeto

### 1. Instalar o **Node.js**

O Playwright precisa do Node.js.

* Baixe o instalador no site oficial: [https://nodejs.org/](https://nodejs.org/)
* Recomendo baixar a versão **LTS (Long Term Support)**.
* Durante a instalação, marque a opção para adicionar o Node.js ao **PATH**.

> 💡 Após instalar, abra o terminal e verifique:

```bash
node -v
npm -v
```

Se aparecer a versão, está tudo certo!

---

### 2. Instalar o **Git**

Se ainda não tiver, baixe e instale: [https://git-scm.com/](https://git-scm.com/)

---

### 3. Clonar este repositório

No terminal:

```bash
git clone https://github.com/ferreiramariana/zeeps.git
cd zeeps
```

---

### 4. Instalar as dependências

Dentro da pasta do projeto:

```bash
npm install
```

---

### 5. Instalar o Playwright e os navegadores

O Playwright precisa baixar os navegadores de teste (Chromium, Firefox, WebKit).
Execute:

```bash
npx playwright install
```

---

### 6. Rodar os testes

Para rodar todos os testes:

```bash
npx playwright test
```

---

### 7. Rodar os testes no **UI do Playwright**

O Playwright oferece uma interface gráfica para visualizar e executar os testes. Para abrir:

```bash
npx playwright test --ui
```

Essa interface mostra a lista de testes, permite rodar individualmente e visualizar resultados em tempo real. 
Particulamente, é minha forma favorita de visualizar e executar os testes.

---

### 8. Abrir o relatório de testes

Depois de rodar, você pode abrir o relatório HTML:

```bash
npx playwright show-report
```

---

## 📌 Dicas extras

* Você pode adicionar atalhos no `package.json` para facilitar a execução:

```json
"scripts": {
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui",
  "report": "playwright show-report"
}
```

Assim poderá rodar:

```bash
npm run test:e2e
npm run test:e2e:ui
npm run report
```

---

## 📋 Resumo rápido

| Etapa              | Comando/Link                                             |
| ------------------ | -------------------------------------------------------- |
| Instalar Node.js   | [nodejs.org](https://nodejs.org/)                        |
| Instalar Git       | [git-scm.com](https://git-scm.com/)                      |
| Clonar repositório | `git clone https://github.com/ferreiramariana/zeeps.git` |
| Navegar pasta      | `cd zeeps`                                               |
| Instalar deps      | `npm install`                                            |
| Instalar browsers  | `npx playwright install`                                 |
| Rodar testes       | `npx playwright test` ou `npm run test:e2e`              |
| UI de testes       | `npx playwright test --ui` ou `npm run test:e2e:ui`      |
| Relatório          | `npx playwright show-report` ou `npm run report`         |
