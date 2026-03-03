const { expect } = require('@playwright/test')

export class LoginPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async do(user, password) {
        await this.visit()
        await this.submit(user, password)
        //await this.isLoggedIn()
    }

    async visit() {
        await this.p.goto('https://qa.zeeps.com.br/#/login')

        const loginForm = await this.p.locator('input[type="text"]')
            .waitFor({ state: 'visible', timeout: 30000 })
    }

    async visitHomolog() {
        await this.p.goto('https://chat.zeeps.com.br/homolog#/login')

        const loginForm = await this.p.locator('input[type="text"]')
            .waitFor({ state: 'visible', timeout: 30000 })
    }

    async submit(user, password) {

        await this.p.locator('input[type="text"]').fill(user)
        await this.p.locator('input[type="password"]').fill(password)
        await this.p.getByRole('button', { name: 'Entrar' }).click()
    }

    async isLoggedIn() {
        await this.p.waitForLoadState('networkidle')
        await expect(this.page).toHaveURL('https://qa.zeeps.com.br/#/')
    }

    async errorLogin() {
        await this.p.locator('header[type=".modal-card-title"]').isVisible()
        await this.p.locator('button.is-danger').click()
    }

    async versionSystem() {
        // Localiza todos os spans com a classe "tag" - Web e Server
        const versions = await this.p.locator('span.tag').allTextContents()

        // Imprime cada versão no console
        versions.forEach(version => {
            console.log(version)
        })
    }

    async buttonForgotPassword() {
        await this.p.locator('.is-link').click()
    }

    async fillUserForgotPassword(user) {
        await this.p.getByPlaceholder('Digite seu Usuário').fill(user)
    }

    async buttonResetPassword() {
        await this.p.getByRole('button', { hasText: 'Redefinir Senha' }).click()
    }

    async buttonGoBack() {
        await this.p.getByRole('link', { name: 'Voltar' }).click()
    }

    async toastResetPassword() {
        await this.p.locator('.toast')
            .getByText('Logo você receberá instruções via Whatsapp para redefinir sua senha.')
            .click()
    }

    async userNotFounded() {
        await this.p.getByText('Usuário não encontrado').click()
    }

    async toastUsernameEmpty() {
        await this.p.locator('.toast')
            .getByText('Por favor, insira um usuário válido.')
            .click()
    }

    async failNumberAttendant() {
        await this.p.getByText('Não será possível recuperar sua senha, você não possui telefone cadastrado.').click()
    }

    async isTemplateNotSent() {
        await this.p.getByText('Não foi possível alterar a senha. Tente novamente mais tarde!').click()
    }

    async functionForgotPasswordInactived() {
        await this.p.getByText('A recuperação de senha não está habilitada. Verifique as configurações do sistema ou entre em contato com o administrador.').click()
    }


}