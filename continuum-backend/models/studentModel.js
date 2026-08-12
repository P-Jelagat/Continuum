import mongoose,{ Schema }  from "mongoose";
import unitSchema from "./unitSchema.js";

const studentSchema = new Schema({
    username: String,
    course: String,
    units: [unitSchema],
});

const Student = mongoose.model("Student", studentSchema);

export default Student;