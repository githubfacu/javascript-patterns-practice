
const { console } = require('../utils/console')
const { teachers, courses } = require('../data')
const { Teacher } = require('./Teacher')
const { Course } = require('./Course')

class School {

    constructor(){
        this.createTeachers()
        this.createCourses()
        this.currentTeacherId = 0
    }

    createTeachers(){
        this.teachers = []
        teachers.forEach( teacher => this.teachers.push(new Teacher(teacher)))
    }

    createCourses(){
        this.courses = []
        courses.forEach( course => this.courses.push(new Course(course)))
    }

    showCourses(){
        this.courses.forEach((course, index) => console.writeln(`${index + 1}: ${ course.title }`))
    }

    teach(courseId){
        this.teachers[this.currentTeacherId].teach(this.courses[courseId])
    }

    existCourseId(courseId){
        return courseId < this.courses.length
    }
}

module.exports = { School }