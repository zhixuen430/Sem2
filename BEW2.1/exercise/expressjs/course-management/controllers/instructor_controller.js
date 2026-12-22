const Instructor = require ("../models/Instructor")

exports.getAllInstructor = async (req, res) => {
    res.json(await Instructor.find())
}

exports.getOneInstructor = async (req, res) => {
    res.json(await Instructor.findById(req.params.id))
}

exports.createInstructor = async (req, res) => {
    const newInstructor = new Instructor(req.body)
    newInstructor.save()
    res.json(newInstructor)
}

exports.updateInstructor = async (req, res) => {
    const instructorId = req.params.id
    const instructor = await Instructor.findById(instructorId)

    const { name, qualification, profile, coursesTaught} = req.body

    if(name !== undefined) instructor.name = name
    if(qualification !== undefined) instructor.qualification = qualification
    if(profile !== undefined) instructor.profile = profile
    if(coursesTaught !== undefined) instructor.coursesTaught = coursesTaught

    await instructor.save()
    res.json(instructor)
}

exports.deleteInstructor = async (req, res) => {
    const instructorId = req.params.id
    const instructor = await Instructor.findByIdAndDelete(instructorId)
    const existingInstructor = await Instructor.find()

    const response = {
        message: "Instructor Deleted",
        deletedInstructor: instructor,
        existingInstructor: existingInstructor
    }
    res.json(response)
}