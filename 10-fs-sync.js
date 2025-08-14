const {readFileSync,writeFileSync} = require("fs")

const firstFile = readFileSync("./content/first.txt",'utf-8')
const secondFile = readFileSync("./content/second.txt",'utf-8')

console.log(firstFile,secondFile)

// Will overwrite the file
// const writeFile= writeFileSync('./content/result-sync.txt',`Here is the result ${firstFile}---- ${secondFile}`)

const writeFile= writeFileSync('./content/result-sync.txt',`Here is the result ${firstFile}---- ${secondFile}`,{flag:'a'})