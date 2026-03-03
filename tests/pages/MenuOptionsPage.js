const { expect } = require('@playwright/test')

export class MenuOptionsPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async checkpoint() {
        await this.p.getByText('Opções de menu').nth(1).click()
    }

    async newMenuOption() {
        await this.p.getByRole('button', { name: 'Nova opção de menu' }).click()
    }

    async checkpointModal() {
        await this.p.getByText('Insira a opção de menu a ser cadastrada').click()
    }

    async fillOptionShortcut(atalho) {
        await this.p.getByPlaceholder('Atalho da opção').fill(atalho)
    }

    async fillDescription(descricao) {
        await this.p.getByPlaceholder('Descrição').fill(descricao)
    }

    async selectDepartment() {
        await this.p.locator('span').filter({ hasText: 'Comercial Suporte Produto' }).getByRole('combobox').selectOption('4')
    }

    async selectOption(option) {
        await this.p.locator('span')
            .filter({ hasText: 'Redirecionar para' })
            .getByRole('combobox')
            .selectOption(option)
    }

    async checkDepartmentRedirection() {
        await this.p.locator('label')
            .filter({ hasText: 'Perguntar se o cliente deseja ser redirecionado para um departamento' })
            .locator('span')
            .first()
            .click()
    }

    async activateTag() {
        await this.p.locator('label')
            .filter({ hasText: /^Ativar$/ })
            .locator('span')
            .first()
            .click()
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

    async validateSuccessID() {
        const createdId = await this.validatePostMenu()
        await this.getMenu(createdId)
    }

    async validatePostMenu() {
        const response = await this.p.waitForResponse(response =>
            response.url().includes('/options') &&
            response.request().method() === 'POST' &&
            response.status() === 200
        )

        const data = await response.json()
        console.log("Response JSON bruto:", JSON.stringify(data, null, 2))

        const id = data[0]?.id
        console.log("ID do menu:", id)

        expect(typeof id).toBe('number')

        return id
    }

    async getMenu(idCriado) {
        const getResponse = await this.p.waitForResponse(response =>
            response.url().includes('/options') &&
            response.request().method() === 'GET' &&
            response.status() === 200
        )

        const menu = await getResponse.json()
        const ids = menu.map(menu => menu.id)
        expect(ids).toContain(idCriado)

        if (ids.includes(idCriado)) {
            console.log('✅ ID encontrado na listagem.', idCriado)
            return true
        } else {
            console.error('❌ ID não encontrado na listagem!')
            throw new Error('ID criado não está presente no GET /options')
        }
    }

    async validateDepartmentEmpty() {
        await this.p.getByText('É necessário selecionar um departamento!').click()
        await this.p.getByRole('button', { name: 'OK' }).click()
    }

    async validateTitleEmpty() {
        await this.p.getByText('O título e a descrição não podem ser vazios! Por favor, preencha pelo menos um deles.').click()
    }

    async validateOptionEmpty() {
        await this.p.getByText('Valor da opção inválida').click()
        await this.p.getByRole('button', { name: 'OK' }).click()
    }

    async validateDuplicateOption() {
        await this.p.getByText('O atalho informado já está vinculado à outra opção de menu ativa!').click()
    }

    async validateTagEmpty() {
        await this.p.getByText('É necessário selecionar uma tag!').click()
    }

    async validateIntegrationEmpty() {
        await this.p.getByText('É necessário selecinar uma integração!').click()
    }

    async validateAgentIAEmpty() {
        await this.p.getByText('É necessário selecionar um agente de IA!').click()
    }

    async validateDepartmentRedirection() {
        await this.p.getByText('É necessário informar a pergunta e o departamento para redirecionamento!').click()
    }

    async deleteMenuOption(atalho) {
        await this.p.goto('https://qa.zeeps.com.br/#/opcoes')
        await this.p.waitForLoadState('networkidle')
        await this.checkpoint()

        const linha = this.p.locator(`tr:has(td[data-label="Valor (atalho)"]:has-text("${atalho}"))`)

        if (await linha.count() > 0) {
            // Executa as ações de exclusão
            await linha.locator('span.icon.vac-svg-button.vac-col-messages.dropdown-icon').click()
            await linha.locator('div.dropdown-item-tag:has-text("Excluir")').click()
            await this.p.getByRole('button', { name: 'Excluir opção de menu' }).click()

            // Aguarda a mensagem de sucesso
            await this.p.getByText('Opção de menu excluida com sucesso!').click()

            // Valida se o elemento foi removido da interface
            const linhaAposExclusao = this.p.locator(`tr:has(td[data-label="Valor (atalho)"]:has-text("${atalho}"))`)
            const ainda_existe = await linhaAposExclusao.count() > 0

            if (ainda_existe) {
                throw new Error(`❌ Elemento com atalho "${atalho}" ainda existe na listagem após exclusão.`)
            }

            console.log(`✅ Opção de menu "${atalho}" excluída com sucesso da interface.`)

        } else {
            console.log(`Nenhuma opção encontrada com o atalho "${atalho}"`)
        }
    }
}