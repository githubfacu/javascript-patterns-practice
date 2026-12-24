
const { console } = require('./utils/console')
const { School } = require('./models/School')

let escuelait = new School()
escuelait.showCourses()

let courseId
do {
    courseId = console.readNumber('Qué curso quieres hacer? (0 para salir)')
    if (courseId != 0) {
        if (escuelait.existCourseId(courseId - 1)) {
            escuelait.teach(courseId - 1)
        } else{
            console.writeln('Opción inválida')
        }
    }
} while (courseId != 0);