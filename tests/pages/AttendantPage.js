const { expect } = require('@playwright/test')

export class AttendantPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async isLoggedIn() {
        await this.p.waitForLoadState('networkidle')
        await expect(this.page).toHaveURL('https://qa.zeeps.com.br/#/atendentes')
    }

    async newAttendant() {
        await expect(this.p.getByRole('button', { name: 'Novo atendente' })).toBeVisible()
        await this.p.getByRole('button', { name: 'Novo atendente' }).click()
    }

    async fillName(nome) {
        await this.p.getByRole('textbox', { name: 'Nome' }).fill(nome)
    }

    async fillUsername(username) {
        await this.p.getByPlaceholder('Username').fill(username)
    }

    async fillPassword(senha) {
        await this.p.getByPlaceholder('Senha').fill(senha)
    }

    async fillWhatsapp(whatsapp) {
        await this.p.getByPlaceholder('WhatsApp (opcional)').fill(whatsapp)
    }

    async fillCustomCode(customCode) {
        await this.p.getByPlaceholder('Código customizado').fill(customCode)
    }

    async fillAttendant(nome, username, senha) {
        await this.fillName(nome)
        await this.fillUsername(username)
        await this.fillPassword(senha)
    }

    async selectDepartment(departamento) {
        await this.p.getByRole('combobox')
            .filter({ hasText: 'Departamentos Comercial' })
            .locator('div')
            .first()
            .click()
        await this.p.getByRole('combobox')
            .filter({ hasText: 'Comercial Suporte Produto' })
            .getByPlaceholder('Select option')
            .click()
        await this.p.getByLabel('Atendente', { exact: true }).getByText(departamento, { exact: true })
            .click()
    }

    async selectSupervisedDepartment(departamento) {
        await this.p.locator('span')
            .filter({ hasText: 'Departamentos supervisionados' })
            .click()
        await this.p.getByRole('listbox')
            .getByText(departamento)
            .click()
    }

    async flagAllDepartmentSupervisors() {
        await this.p.locator('label')
            .filter({ hasText: 'Supervisor de TODOS os' })
            .locator('span')
            .first()
            .click()
    }

    async selectPermissionProfile(option) {
        await this.p.getByRole('tabpanel', { name: '󰀄 Atendente' })
            .locator('select')
            .selectOption(option)
    }

    async clickSaveButton() {
        await this.p.getByRole('button', { name: 'Gravar' }).click()
    }

    async clickUpdateButton() {
        await this.p.locator('footer.modal-card-foot >> button:is(.button.is-primary):has-text("Atualizar")')
            .click()
    }

    async validateName() {
        await this.p.getByText('Informe um nome!').click()
    }

    async validateUsername() {
        await this.p.getByText('Informe um username!').click()
    }

    async validatePassword() {
        await this.p.getByText('A senha deve ter no mínimo 6 caracteres').click()
    }

    async validateInvalidedWhatsapp() {
        await this.p.getByText('Número inválido.').click()
    }

    async validateDepartment() {
        await this.p.getByText('Selecione pelo menos um departamento!').click()
    }

    async validateInternalServerError() {
        await this.p.getByText('Internal server error').click()
    }

    async validateAllFieldsRequired() {
        await this.validateName()
        await this.validateUsername()
        await this.validatePassword()
        await this.validateDepartment()
    }

    async validatePostAttendant(code) {
        const response = await this.p.waitForResponse(res =>
            res.url().includes('/groups') &&
            res.request().method() === 'POST' &&
            res.status() === code
        )

        if (!response) {
            throw new Error(`❌ Code esperado: ${code}, mas não houve resposta correspondente`)
        } else {
            console.log(`✅ Code status ${code}`)
        }
    }

    async checkDuplicateContactValidation() {
        await this.p.locator('section', { hasText: 'Username já existe!' }).click()
        await this.p.getByRole('button', { name: 'OK' })
    }

    async updateAttendant(nome) {
        await this.p.locator('tr', { hasText: nome })
            .locator('button:has-text("Atualizar")')
            .click()
    }

    async navigateToPortfolioTab() {
        await this.p.locator('ul[role="tablist"] li[role="tab"] a', { hasText: 'Encarteiramentos' })
            .click()
    }

    async addContactToPortfolio(contato) {
        await this.page
            .locator('input[placeholder="Selecione um contato"]')
            .waitFor({ state: 'visible' })

        await this.page
            .locator('input[placeholder="Selecione um contato"]')
            .fill('Equipe Qualidade Zeeps')

        await this.page
            .locator('a.dropdown-item', { hasText: 'Equipe Qualidade Zeeps' })
            .click()


        await this.page
            .getByRole('combobox')
            .locator('div')
            .filter({ hasText: 'Departamentos' })
            .click()

        await this.page
            .getByLabel('Encarteiramentos', { exact: true })
            .selectOption('1')
            .click()

        await this.page
            .locator('button >> span.icon.is-small >> i.mdi')
            .click()

        await this.page
            .getByRole('cell', { name: contato })
            .isVisible()

        await this.updateAttendant()
    }

    async inactivateAttendant(nome) {
        await this.updateAttendant(nome)
        await this.p.locator('label')
            .filter({ hasText: 'Usuário ativo' })
            .locator('span')
            .first()
            .click()
    }

    async validateRegistration(nomeAtendente) {
        await this.isLoggedIn()
        await this.p.getByRole('cell', { name: nomeAtendente }).nth(1).click()
    }

    async validateInactivate(nome) {
        await this.p.reload()
        await this.isLoggedIn()

        const attendantRow = this.page.locator(`text=${nome}`)

        const count = await attendantRow.count()

        if (count > 0) {
            throw new Error(`❌ Atendente "${nome}" ainda encontrado após inativação`)
        } 
        
        console.log(`✅ Atendente "${nome}" não encontrado após inativação`)
    }
}