const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
{
    projectName: {
        type: String,
        required: true
    },

    taskName: {
        type: String,
        required: true
    },

    assignedTo: {
        type: String,
        required: true
    },

    status: {
        type: String,
        default: "Pending"
    }
},
{
    timestamps: true
}
);

module.exports = mongoose.model("Task", taskSchema);