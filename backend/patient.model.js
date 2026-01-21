const mongoose = require("mongoose");

const schema = mongoose.Schema({
    name:{type:String,required:true},
    isArchived:{type:Boolean,default:false}
})

module.exports = mongoose.model("Patient",schema);

//module.exports = patientModel