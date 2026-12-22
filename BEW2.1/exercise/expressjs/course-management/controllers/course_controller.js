const Course = require("../models/Course")
const Instructor = require("../models/Instructor")

exports.getAllCourse = async (req, res) => {
    const allCourse = await Course.find().populate("instructor")
    res.json(allCourse)
}

exports.getOneCourse = async (req, res) => {
    const courseId = req.params.id
    const oneCourse = await Course.findById(courseId).populate("instructor")

    res.json(oneCourse)
}

exports.createCourse = async (req, res) => {
    const newCourse = new Course(req.body);
    await newCourse.save();

    const instructorId = req.body.instructor;
    // The code below is to update the instructor's coursesTaught,
    // Step 1: Find out which courses are taught by the instructor
    // Step 2: Get the count of the number of courses
    // Step 3: Get the instructor by the given ID in req.body, or refer to the instructorId
    // Step 4: Update the coursesTaught of the instructor
    // Step 5: call .save() to update the instructors'details

    const coursesTaughtByInstructor = await Course.find({ instructor: instructorId }); // Find all courses taught by same instructor - Step 1
    const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses - Step 2

    const instructor = await Instructor.findById(instructorId); // Find the instructor - Step 3
    instructor.coursesTaught = numberOfCourses; // Update his number of courses taught based on latest number - Step 4
    await instructor.save() // Step 5
    res.json(newCourse);
};

exports.updateCourse = async (req, res) => {
    const courseId = req.params.id;
    const course = await Course.findById(courseId);

    const { title, instructor: instructorId, startDate, endDate, subject, description, enrollmentCount } = req.body;

    if (title !== undefined) course.title = title;
    if (startDate !== undefined) course.startDate = startDate;
    if (endDate !== undefined) course.endDate = endDate;
    if (subject !== undefined) course.subject = subject;
    if (description !== undefined) course.description = description;
    if (enrollmentCount !== undefined) course.enrollmentCount = enrollmentCount;
    if (instructorId !== undefined) course.instructor = instructorId;

    course.save();
    // Only do the update for instructor's coursesTaught if instructorId is changed

    if (instructorId !== undefined) {
        updateInstructorsCoursesTaught()
    // The code below is to update the instructor's coursesTaught,
    // Step 1: Find out which courses are taught by the instructor
    // Step 2: Get the count of the number of courses
    // Step 3: Get the instructor by the given ID in req.body, or refer to the instructorId
    // Step 4: Update the coursesTaught of the instructor
    // Step 5: call .save() to update the instructors'details
    //     const coursesTaughtByInstructor = await Course.find({ instructor: instructorId }); // Find all courses taught by same instructor - Step 1
    //     const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses - Step 2

    //     const instructor = await Instructor.findById(instructorId); // Find the instructor - Step 3
    //     instructor.coursesTaught = numberOfCourses; // Update his number of courses taught based on latest number - Step 4
    //     await instructor.save() // Step 5
    }
    res.json(course)
};

const updateInstructorsCoursesTaught = async () => {
    // Step 1 = Get all instructors (You need their ids - to pass into courses filter)
    const allInstructors = await Instructor.find()
    // Step 2 - Use .map() to iterate through all the instructors
    allInstructors.map(async(instructor) => {
        // Step 3 - get the Id of each individual instructor on each iteration
       const instructorId = instructor._id
    //    Step 4 - Get the courses taught by the instructors based on ID
        const coursesTaughtByInstructor = await CSSUnparsedValue.find({
            instructor: instructorId
        })// Find all courses taught by same instructor
        // Step 5 - The same, get the number of courses taught with .length
        const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses
        // Step 6 - Update the instructors' details with findByIdAndUpdate
        await Instructor.findByIdAndUpdate(instructorId, { coursesTaught: numberOfCourses })
    })
}

exports.deleteCourse = async (req, res) => {
    const courseId = req.params.id
    const course = await Course.findByIdAndDelete(courseId)
    const existingCourse = await Course.find()

    const response = {
        message: "Course Deleted",
        deletedCourse: course,
        existingCourse: existingCourse
    }
    updateInstructorsCoursesTaught()
    res.json(response)
}