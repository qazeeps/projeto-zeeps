const { test: base } = require('@playwright/test')

const { AgentsPage } = require('../pages/AgentsPage')
const { AttendantPage } = require('../pages/AttendantPage')
const { BusinessHoursPage } = require('../pages/BusinessHoursPage')
const { ChatPage } = require('../pages/ChatPage')
const { ClosingReasonsPage } = require('../pages/ClosingReasonsPage')
const { ContactsGroupsPage } = require('../pages/ContactsGroupsPage')
const { ContactsPage } = require('../pages/ContactsPage')
const { DashboardPage } = require('../pages/DashboardPage')
const { DefaultMessagesPage } = require('../pages/DefaultMessagesPage')
const { DepartmentsPage } = require('../pages/DepartmentsPage')
const { HolidaysPage } = require('../pages/HolidaysPage')
const { LoginPage } = require('../pages/LoginPage')
const { MenuOptionsPage } = require('../pages/MenuOptionsPage')
const { MessagesPage } = require('../pages/MessagesPage')
const { Permissions } = require('../pages/Permissions')
const { ReportsMenuOptions } = require('../pages/ReportsMenuOptions')
const { SatisfactionSurveysPage } = require('../pages/SatisfactionSurveysPage')
const { TagsPage } = require('../pages/TagsPage')
const { TemplatesPage } = require('../pages/TemplatesPage')
const { TicketsReportPage } = require('../pages/TicketsReportPage')

const test = base.extend({
    page: async ({ page, request }, use) => {

        const context = page

        context['agent'] = new AgentsPage(page)  
        context['attendant'] = new AttendantPage(page)  
        context['businessHours'] = new BusinessHoursPage(page)        
        context['chat'] = new ChatPage(page)
        context['closingReasons'] = new ClosingReasonsPage(page)
        context['contactsGroups'] = new ContactsGroupsPage(page)
        context['contacts'] = new ContactsPage(page, request)
        context['dashboard'] = new DashboardPage(page)
        context['defaultMessages'] = new DefaultMessagesPage(page)
        context['departments'] = new DepartmentsPage(page)
        context['holidays'] = new HolidaysPage(page)
        context['login'] = new LoginPage(page)
        context['menuOptions'] = new MenuOptionsPage(page)
        context['messages'] = new MessagesPage(page)
        context['permissions'] = new Permissions(page)
        context['reportsMenuOptions'] = new ReportsMenuOptions(page)
        context['satisfactionSurveys'] = new SatisfactionSurveysPage(page)
        context['tags'] = new TagsPage(page)
        context['templates'] = new TemplatesPage(page)
        context['ticketsReport'] = new TicketsReportPage(page)

        await use(context)
    }
})

export { test }