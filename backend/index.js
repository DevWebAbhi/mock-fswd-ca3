const express = require("express");
const mongoose = require("mongoose");
const app = express();
const jwt = require("jsonwebtoken")
const JWT_SECRET = "pulse-health-secure";
const patient = require("./patient.model");
app.get("/",(req,res)=>{
    res.status(200).send("This is post backend app")
})

async function verifyAdmin(req,res,next){
    try {
        const token = req.headers.authorization.split(" ")[1].trim();
        console.log(token);
        const verifyToken =await jwt.verify(token,JWT_SECRET)
        console.log(verifyToken);
        if(verifyToken.role == "admin"){
            next();
        }else{
            return res.status(403).send({message:"Forbidden"})
        }

        

    } catch (error) {
        console.log(error)
        return res.status(500).send({message:"",error});
    }
}

app.delete("/api/patients/:id",verifyAdmin,async(req,res)=>{
    console.log("delete check 1")
    try {
        const {id} = req.params;
       const deletedPatient =  await patient.findByIdAndUpdate(id,{isArchived:true},{new:true});
       return res.status(200).send(deletedPatient);
    } catch (error) {
        return res.status(500).send({message:"",error});
    }
})

app.use("/checkToken",verifyAdmin)

app.get("/generate-access-token",(req,res)=>{
    const token = jwt.sign({id:99,role:"admin"},JWT_SECRET)
    res.status(200).send({token})
})


mongoose.connect("mongodb+srv://abhi:123456789abc@cluster0.keh6xhn.mongodb.net/mock-ca")
.then(()=>{
app.listen(3232,()=>{
    console.log("Server connected");
})
})
.catch((err)=>{
    console.log(err);
})


