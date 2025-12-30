import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    title :{
        type: String,
        required: true
    },
    date:{
        type: Date,
        required: true
    },
    note:{
        type: String,
        required: true
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    isFavourite: {
    type: Boolean,
    default: false
  },

  mood: {
    type: String,
    default: ""
  }
})

const Note = mongoose.model("note",noteSchema)
export default Note;