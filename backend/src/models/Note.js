import mongoose from "mongoose";

// 1st step: You need to create a schema
// 2nd step: you would create a model based off of that scheme

const noteSchema = new mongoose.Schema({
        title: {
            type: String,
            required: true,
        },
        content: {
            type: String,
            required: true,
        },
        // createdAt: {
        //     type: Date,
        //     default: Date.now
        // }
        // updatedAt: {
        //     type: Date,
        //     default: Date.now, // Sets when created
        //   },
    }, { timestamps: true } // createAt ,updatedAt
);

const Note = mongoose.model("Note", noteSchema);
export default Note;