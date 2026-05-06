const { readFiles, writeFile } = require('../models/fileModel')

async function getFileList() {
    const fileNames = await readFiles();

    return fileNames
}

async function uploadFile(filename, content) {
    const uploadRes = await writeFile(filename, content)

    return uploadRes
}

module.exports = { 
    getFileList,
    uploadFile,

}