import { Schema } from "mongoose";
import topicSchema from "./topicSchema.js";

 const unitSchema = new Schema({
    name: String,
    topics: [topicSchema]
});


export default unitSchema;