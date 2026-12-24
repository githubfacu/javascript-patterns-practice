
const { console } = require('./utils/console')

console.writeln('test console')

const { School } = require('./models/School')

let escuelait = new School()

console.writeln(escuelait.courses[2].title)