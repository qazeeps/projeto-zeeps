const { expect } = require('@playwright/test')

export class DashboardPage {

    constructor(page) {
        this.page = page
    }

    get p() {
        return this.page
    }

    async isLoggedIn() {
        await this.p.waitForLoadState('networkidle')
        await expect(this.page).toHaveURL('https://qa.zeeps.com.br/#/')
    }

    async reports(reportName, heading) {
        await this.p.locator('a').filter({ hasText: 'Reports' }).click()
        await this.p.getByRole('link', { name: reportName, exact: true }).click()
        await this.p.getByRole('heading', { name: heading }).click()
    }

    async chatPage() {
        await this.p.getByRole('link', { name: 'Chats' }).click()
    }

    async onlineUser(user) {
        await this.p.locator('a').filter({ hasText: user }).click()
        await this.p.locator('a').filter({ hasText: 'Offline' }).click()
        await this.p.locator('a').filter({ hasText: 'Online' }).click()
    }

    async offlineUser(user) {
        await this.p.locator('a').filter({ hasText: user }).click()
        await this.p.locator('a').filter({ hasText: 'Online' }).click()
        await this.p.locator('a').filter({ hasText: 'Offline' }).click()
    }

    async ensureUserIsOnline(user) {
        const userContainer = this.p.locator(`.is-user-name:has-text("${user}")`)
        const icon = userContainer.locator('.icon')

        const color = await icon.evaluate(el => el.style.color)

        if (color !== 'green') {
            console.log(`${user} está offline. Alterando para online...`)
            await this.p.locator('a').filter({ hasText: user }).click()
            await this.p.locator('a').filter({ hasText: 'Offline' }).click()
            await this.p.locator('a').filter({ hasText: 'Online' }).click()
        } else {
            console.log(`${user} já está online.`)
        }
    }

    async ensureUserIsOffline(user) {
        const userContainer = this.p.locator(`.is-user-name:has-text("${user}")`)
        const icon = userContainer.locator('.icon')

        const color = await icon.evaluate(el => el.style.color)

        if (color == 'green') {
            console.log(`${user} está onine. Alterando para offline...`)
            await this.p.locator('a').filter({ hasText: user }).click()
            await this.p.locator('a').filter({ hasText: 'Online' }).click()
            await this.p.locator('a').filter({ hasText: 'Offline' }).click()
        } else {
            console.log(`${user} já está offline.`)
        }
    }

    async logout() {
        await this.p.locator('div.navbar-end a.navbar-item.is-desktop-icon-only').click()
        await this.p.getByRole('heading', { name: 'Zeeps' }).click()
    }

    async verifyAccessBlocked() {
        await this.p.goBack()
        await expect(this.p).toHaveURL('https://qa.zeeps.com.br/#/notAutorized')
        await expect(this.p.getByText('Usuário não autorizado a acessar este recurso!')).toBeVisible()
    }

    async verifyDashboardEmpty() {
        await this.p.goBack()
        await this.p.getByRole('heading', { name: 'Dashboard' }).click()
        await expect(
            this.p.locator('div.is-widget-label h3:has-text("Totais") + h1 div')
        ).toHaveText('0')
    }

    async messages() {
        await this.p.getByRole('link', { name: 'Mens. agendadas' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Mensagens' })
            .click()
    }

    async ticketsReport() {
        await this.p.getByRole('link', { name: 'Relat. tickets' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Relatório de tickets' })
            .click()
    }

    async attendants() {
        await this.p.locator('a').filter({ hasText: 'Atendentes' }).nth(2).click()
        await this.p.getByRole('link', { name: 'Atendentes' }).nth(1).click()
        await this.p.getByRole('heading', { name: 'Atendentes' }).click()
    }

    async dashboardAttendants() {
        await this.p.getByRole('link', { name: 'Atendentes' }).click()
        await this.p.getByRole('heading', { name: 'Dashboard de atendentes' }).click()
    }

    async whatsappGroups() {
        await this.p.getByRole('link', { name: 'Grupos Wpp' }).dblclick()
        await this.p.getByText('Grupos de whatsapp').click()
    }

    async permissions() {
        await this.p.locator('a').filter({ hasText: 'Atendentes' }).nth(2).click()
        await this.p.getByRole('link', { name: 'Permissões' }).nth(0).click()
    }

    async menuOptions() {
        await this.p.getByRole('link', { name: 'Opções de menu' }).nth(0).dblclick()
    }

    async newContacts() {
        await this.p.locator('a').filter({ hasText: 'Contatos' }).nth(1).click()
        await this.p.getByRole('link', { name: 'Cadastro' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Contatos' })
            .click()
    }

    async contactGroups() {
        await this.p.locator('a').filter({ hasText: 'Contatos' }).nth(1).click()
        await this.p.getByRole('link', { name: 'Grupos de contatos' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Grupos de contatos' })
            .click()
    }

    async tags() {
        await this.p.locator('a').filter({ hasText: 'Contatos' }).nth(1).click()
        await this.p.getByRole('link', { name: 'Tags' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Tags' })
            .click()
    }

    async newClosingReason() {
        await this.p.getByRole('link', { name: 'Confg. fech. tickets' }).click()
        await this.p.getByRole('heading', { name: 'Motivos de fechamento de tickets' }).click()
    }

    async businessHours() {
        await this.p.locator('a').filter({ hasText: 'Funcionamento' }).nth(0).click()
        await this.p.getByRole('link', { name: 'Horários de Func.' }).click()
    }

    async holidays() {
        await this.p.locator('a').filter({ hasText: 'Funcionamento' }).nth(0).click()
        await this.p.getByRole('link', { name: 'Feriados' }).click()
    }

    async newSatisfactionSurveys() {
        await this.p.locator('a').filter({ hasText: 'Pesq.satisfação' }).click()
        await this.p.getByRole('link', { name: 'Cadastro' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Pesquisas de Satisfação' })
            .click()
    }

    async sendSatisfactionSurveys() {
        await this.p.locator('a').filter({ hasText: 'Pesq.satisfação' }).click()
        await this.p.getByRole('link', { name: 'Pesq. agendadas' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Pesquisas de Satisfação Agendadas' })
            .click()
    }

    async newDefaultMessages() {
        await this.p.locator('a').filter({ hasText: 'Mensg. predefinidas' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Mensagens predefinidas' })
            .click()
    }

    async departments() {
        await this.p.getByRole('link', { name: 'Departamentos' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Departamentos' })
            .click()
    }

    async newTemplate() {
        await this.p.getByRole('link', { name: 'Templates' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Templates' })
            .click()
    }

    async connections() {
        await this.p.getByRole('link', { name: 'Conexões' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Conexões' })
            .click()
    }

    async numberSettings(name, heading) {
        await this.p.locator('a').filter({ hasText: 'Configurações' }).click()
        await this.p.getByRole('link', { name: name }).click()
        await this.p.locator('#app')
            .getByText(heading).click()
    }

    async generalSettings() {
        await this.p.getByRole('link', { name: 'Config. Gerais' }).click()
        await this.p.getByText('Configurações gerais').click()
    }

    async agentsAI() {
        await this.p.getByRole('link', { name: 'Agentes IA (Beta)' }).click()
        await this.p.getByRole('heading', { name: 'Atendimento automatizado' }).click()
    }

    async apps() {
        await this.p.locator('a').filter({ hasText: 'Integrações' }).click()
        await this.p.getByRole('link', { name: 'Aplicativos' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Aplicativos' })
            .click()
    }

    async partnersPortal() {
        await this.p.locator('a').filter({ hasText: 'Integrações' }).click()
        await this.p.getByRole('link', { name: 'Parceiros' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Portal de Parceiros' })
            .click()
    }

    async importData() {
        await this.p.locator('a').filter({ hasText: 'Integrações' }).click()
        await this.p.getByRole('link', { name: 'Importação de dados' }).click()
        await this.p.getByRole('heading')
            .filter({ hasText: 'Importação de dados' })
            .click()
    }
}