
const { teachers, courses } = require('../data')
const { Teacher } = require('./Teacher')
const { Course } = require('./Course')

class School {

    constructor(){
        this.createTeachers()
        this.createCourses()
    }

    createTeachers(){
        this.teachers = []
        teachers.forEach( teacher => this.teachers.push(new Teacher(teacher)))
    }

    createCourses(){
        this.courses = []
        courses.forEach( course => this.courses.push(new Course(course)))
    }
}

module.exports = { School }