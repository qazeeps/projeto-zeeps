const { faker } = require('@faker-js/faker')

function generateAttendantData() {
    return {
        nomeAtendente: faker.person.fullName(),
        nomeSupervisorDpto: faker.person.fullName(),
        nomeSupervisor: faker.person.fullName()
    }
}

module.exports = {
    generateAttendantData 
}
