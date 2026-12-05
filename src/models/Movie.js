import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    title:{
        type:String ,
        required: true,
        trim: true
    },
    description:{
        type:String ,
        required: true,
        trim: true
    },
    poster:{
        type: Object ,
        required: true,
        trim: true,
    },
    genre:{
        type: String,
        required: true,
        trim: true
    },
    year:{
        type: Number,
        required: true,
        trim: true
    },
    userId:{
        type: Number,
        required: true,
        trim: true
    }
})

export default mongoose.model("Movie" , movieSchema)