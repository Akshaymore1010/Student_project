import mongoose from "mongoose";
const StudentSchema = new mongoose.Schema({
    StudentName: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true,
        default: 0
    },
    place: {
        type: String,
        required: false,
        default: ""
    },
    Std: {
        type: Number,
        required: true,
        default: 0

    },
    RowStatus:
    {
        type: Number,
        default: 1
    }

},
    {
        timestamps: true,
    }


)

const studentModel = mongoose.model("student", StudentSchema);
export default studentModel;