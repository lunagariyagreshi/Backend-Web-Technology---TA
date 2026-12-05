const express = require("express");

const Student = require("./student");

const app = express();

// Create Student
app.post("/", async (req, res) => {
    try {
        const student = new Student(req.body);

        const savedStudent = await student.save();

        res.status(201).json(savedStudent);
    }
    catch(err) {
        res.status(400).json({ error: err.message });
    }
});


// Read All Students (Search + Pagination)
app.get("/", async (req, res) => {
    try {
        const { n, page = 1, limit = 5 } = req.query;

        let filter = {};

        if(n) {
            filter.name = { $regex: n, $options: "i" };
        }

        const skip = (page - 1) * limit;

        const data = await Student.find(filter)
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Student.countDocuments(filter);

        res.json({
            totalRecords: total,
            page: Number(page),
            limit: Number(limit),
            data
        });
    }
    catch(err) {
        res.status(500).json({ error: err.message });
    }
});


// Read Student By ID
app.get("/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if(!student) {
            return res.status(404).json({ error: "Student not found" });
        }

        res.json(student);
    }
    catch(err) {
        res.status(400).json({ error: err.message });
    }
});


// Update Student
app.put("/:id", async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if(!updatedStudent) {
            return res.status(404).json({ error: "Student not found" });
        }

        res.json(updatedStudent);
    }
    catch(err) {
        res.status(400).json({ error: err.message });
    }
});


// Delete Student
app.delete("/:id", async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);

        if(!deletedStudent) {
            return res.status(404).json({ error: "Student not found" });
        }

        res.json({ message: "Student deleted successfully" });
    }
    catch(err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = app;