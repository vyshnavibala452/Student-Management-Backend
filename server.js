const express = require("express");

const app = express();

app.use(express.json());

// Temporary student data
let students = [
    { id: 1, name: "Asha", course: "CSE" },
    { id: 2, name: "Ravi", course: "AIML" }
];

// Home route
app.get("/", (req, res) => {
    res.send("Student Management System Backend");
});

// Get all students
app.get("/students", (req, res) => {
    res.json(students);
});

// Add student
app.post("/students", (req, res) => {
    const student = {
        id: Date.now(),
        name: req.body.name,
        course: req.body.course
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student
    });
});

// Update student
app.put("/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).send("Student not found");
    }

    student.name = req.body.name ?? student.name;
    student.course = req.body.course ?? student.course;

    res.json({
        message: "Student updated successfully",
        student
    });
});

// Delete student
app.delete("/students/:id", (req, res) => {
    const oldLength = students.length;

    students = students.filter(
        s => s.id !== Number(req.params.id)
    );

    if (students.length === oldLength) {
        return res.status(404).send("Student not found");
    }

    res.send("Student deleted successfully");
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});