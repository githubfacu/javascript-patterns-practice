
const { console } = require('../utils/console')

class Teacher{

    constructor(data){
        this.name = data.name
        this.prize = data.prize
    }

    teach(course){
        console.writeln(`Soy ${ this.name }, la clase es ${ course.title }`)
    }
}

module.exports = { Teacher }