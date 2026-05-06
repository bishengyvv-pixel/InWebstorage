const path = require('path');
const config = require('../config/index')
const fs = require('fs/promises');

async function readFiles() {
    const files = await fs.readdir(config.uploadDir)
    return files
}

async function writeFile(filename, content) {
    const filePath = path.join(config.uploadDir, filename)
    const files = await fs.writeFile(filePath, content)
    return { filename, filePath }
}

module.exports = {
    readFiles,
    writeFile,

}
