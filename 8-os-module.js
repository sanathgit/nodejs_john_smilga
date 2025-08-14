const os = require("os")

console.log(os.userInfo())
console.log(os.uptime())

console.log(os.type(), os.release(), os.totalmem(),os.freemem())