const { getFileList, uploadFile } = require('../services/files')
const busBoy = require('busboy')

async function listFiles(req, res) {
    const data = await getFileList();
    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(data))
}

async function upload(req, res) {
    const bb = busBoy({ headers: req.headers })

    bb.on('file', (fieldname, file, info) => {
        const chunks = [];
        file.on('data', (chunk) => chunks.push(chunk));
        file.on('end', async () => {
            const content = Buffer.concat(chunks);
            await uploadFile(info.filename, content)
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true}))
        })
    })

    bb.on('close', () => {

    })

    req.pipe(bb)

}

module.exports = {
    listFiles,
    upload,

}