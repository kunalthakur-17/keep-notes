const express = require("express")
const mongoose = require("mongoose")
const path = require("path")

const app = express();
const port = 3000;
const methodOverride = require("method-override");
const Keep = require("./models/Keep_Model");
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(methodOverride("_method"))

// Handle JSON parsing errors
app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
        return res.status(400).json({ error: 'Invalid JSON format' });
    }
    next();
});

const mongoose_url = "mongodb://localhost:27017/keep"
const connectDB = async () => {
    try {
        await mongoose.connect(mongoose_url)
        console.log("Connected to MongoDB")
    } catch (error) {
        console.log(error)
    }
}


app.get("/", (req, res) => {
    res.send("Hello World")
})

app.post("/keep",async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: "Request body is empty" });
        }
        let {title, content, pinned, color} = req.body;
        const keep = new Keep(req.body);
        await keep.save();
        res.status(201).json({ message: "Keep created successfully", keep });
    } catch (error) {
        res.status(500).json({ error: "Failed to create keep", details: error.message });
    }
})

app.get("/keep", async (req,res)=>{
    const keeps = await Keep.find({});
    res.status(200).json({keeps})
})

app.get("/keep/:id", async (req,res)=>{    
    try {
        let {id} = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({error: "Invalid ID"})
        }
        const keep = await Keep.findById(id);
        if(!keep){
            return res.status(404).json({error: "Keep not found"});
        }
        res.status(200).json({keep});
    } catch (error) {
        res.status(500).json({error: "Failed to fetch keep", details: error.message});
    }
})

app.put("/keep/:id", async (req, res)=>{
    try {
        let {id} = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({error: "Invalid ID"})
        }
        const keep = await Keep.findByIdAndUpdate(id, req.body, {new: true});
        if(!keep){
            return res.status(404).json({error: "Keep not found"});
        }
        res.status(200).json({keep});
    } catch (error) {
        res.status(500).json({error: "Failed to update keep", details: error.message});
    }
})

app.delete("/keep/:id", async (req, res)=>{
    try {
        let {id} = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({error: "Invalid ID"})
        }
        const keep = await Keep.findByIdAndDelete(id);
        if(!keep){
            return res.status(404).json({error: "Keep not found"});
        }
        res.status(200).json({message: "Keep deleted successfully", keep});
    } catch (error) {
        res.status(500).json({error: "Failed to delete keep", details: error.message});
    }
})

connectDB().then(()=>{
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
})

