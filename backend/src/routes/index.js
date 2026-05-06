const { listFiles, upload } = require("../controllers/files");

async function handleRequest(req, res) {
    const { method, url } = req;

    if (method === 'GET' && url === '/api/files') {
        await listFiles(req, res)

    } else if (method === 'POST' && url === '/api/upload') {
        await upload(req, res)
        
    } else if (method === 'GET' && url === '/api/download/:id') {
    } else if (method === 'DELETE' && url === '/api/files/:id') {
    } else if (method === 'PATCH' && url === '/api/files/rename') {
    } else if (method === 'POST' && url === '/api/folders') {
    } else {
        res.statusCode = 404
        res.end('Not Found')

    }
}

module.exports = handleRequest