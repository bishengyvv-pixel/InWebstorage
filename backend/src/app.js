const config = require('./config/index')
const handleRequest = require('./routes/index')
const http = require('http')

const server = http.createServer((req, res) => {
    handleRequest(req, res)
})

server.listen(config.port, () => {
    console.log(`listen to localhost:${config.port}`)
})