const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const path = require("path")
const Waste = require("./wasteModel")

const app = express()
const PORT = 3000

let wasteData = []

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname, "../frontend")))

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/smartkitchen")
.then(()=> console.log("MongoDB Connected"))
.catch(err=> console.log("MongoDB Error:",err))


// GET ALL DATA
app.get("/api/waste", async(req,res)=>{

    try{

        if(mongoose.connection.readyState === 1){

            const wastes = await Waste.find().sort({date:-1})
            res.json(wastes)

        }else{

            res.json(wasteData)

        }

    }catch(err){

        console.log(err)
        res.json(wasteData)

    }

})


// ADD DATA
app.post("/api/waste", async (req, res) => {

    console.log("BODY RECEIVED:", req.body)

    try {

        const waste = new Waste({
            date: req.body.date,
            food: req.body.food,
            category: req.body.category,
            waste: Number(req.body.waste),
            reason: req.body.reason,
            notes: req.body.notes
        })

        await waste.save()

        res.json({
            success: true,
            message: "Data saved",
            data: waste
        })

    } catch (err) {

        console.log("SAVE ERROR:", err)

        res.status(500).json({
            success: false,
            message: err.message
        })
    }

})


// DELETE
app.delete("/api/waste/:id", async(req,res)=>{

    try{

        await Waste.findByIdAndDelete(req.params.id)

        res.json({
            success:true,
            message:"Deleted"
        })

    }catch(err){

        res.status(500).json({
            success:false
        })

    }

})


// Serve frontend
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"../frontend/index.html"))
})


app.listen(PORT,()=>{

    console.log(`Server running at http://localhost:${PORT}`)

})