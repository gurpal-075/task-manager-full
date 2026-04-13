
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const schema = new mongoose.Schema({
  email: String,
  password: String,
  role: { type: String, default: "user" }
});

schema.pre("save", async function() {
  this.password = await bcrypt.hash(this.password, 10);
});

export default mongoose.model("User", schema);
