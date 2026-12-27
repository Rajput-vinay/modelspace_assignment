import mongoose from "mongoose";

const settingSchema = new mongoose.Schema({
    background:{
        type:String,
        required:true,
        match: /^#[0-9a-f]{6}$/i
    },
    wireframe:{
        type:Boolean,
        required:true
    }

},{
    timestamps:true
})

export default mongoose.model("Setting",settingSchema)