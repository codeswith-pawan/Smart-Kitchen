const mongoose = require("mongoose")

const wasteSchema = new mongoose.Schema({

    date:{
        type:String,
        required:true
    },

    food:{
        type:String,
        required:true
    },

    category:{
        type:String,
        required:true
    },

    waste:{
        type:Number,
        required:true
    },

    reason:{
        type:String,
        default:""
    },

    notes:{
        type:String,
        default:""
    }

})

module.exports = mongoose.model("Waste", wasteSchema)