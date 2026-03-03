const fs = require('fs')
const path = require('path')

const ticketFile = path.join(__dirname, '../temp/ticketId.json')

// Criar diretório temp se não existir
const tempDir = path.dirname(ticketFile)
if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true })
}

class TicketHelper {
    static saveTicketId(ticketId) {
        fs.writeFileSync(ticketFile, JSON.stringify({ ticketId }))
        console.log(`✅ Ticket ID salvo: ${ticketId}`)
    }

    static getTicketId() {
        if (!fs.existsSync(ticketFile)) {
            throw new Error('❌ ticketId não encontrado. Execute primeiro o teste de criação.')
        }
        const data = JSON.parse(fs.readFileSync(ticketFile, 'utf-8'))
        return data.ticketId
    }

    static clearTicketId() {
        if (fs.existsSync(ticketFile)) {
            fs.unlinkSync(ticketFile)
            console.log('🗑️ Ticket ID removido')
        }
    }

    static hasTicketId() {
        return fs.existsSync(ticketFile)
    }
}

module.exports = TicketHelper