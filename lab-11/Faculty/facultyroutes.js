const express = require('express');

const Faculty = require('./faculty');

const app = express();

// const router = express.router();

//create Faculty
app.post("/", async (req,res) => {

    try{
        const faculty = new Faculty(req.body);

        const savedFaculty = await faculty.save();

        res.status(201).json(savedFaculty);
    }
    catch(err){
        res.status(400).json({error : err.message});
    }
});


// read all Faculty
app.get("/", async (req,res) => {
    try{
        const {n, page = 1, limit = 5} = req.query;

        let filter = {};

        if(n){
            filter.name = {$regex: n, $options: "i"};
        }

        const skip = (page - 1) * limit;

        const data = await Faculty.find(filter).skip(skip).limit(parseInt(limit));

        const total = await Faculty.countDocuments(filter);

        res.json({
            totalRecords : total,
            page : Number(page),
            limit: Number(limit),
            data
        });
    }
    catch(err){
        res.status(500).json({error : error.message});
    }
});

//read by id
app.get("/:id", async (req,res) => {
    try{
        const faculty = await Faculty.findById(req.params.id);

        if(!faculty){
            return res.status(404).json({error : error.message});
        }
        res.json(faculty);
    }
    catch(err){
        res.status(400).json({error:err.message});
    }
});


//update
app.put("/:id", async (req,res) => {
    try{
        const updatedFaculty = await Faculty.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        res.json(updatedFaculty);
    }
    catch(error){
        res.status(400).json({error:error.message});
    }
});

//delete 
app.delete("/:id", async (req,res) => {
    try{
        await Faculty.findByIdAndDelete(req.params.id);
        res.json({message : "Faculty deleted successfully"});
    }
    catch(error){
        res.status(400).json({error:error.message});
    }
});

module.exports = app;