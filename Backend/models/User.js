import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userId: String,
  name: String,
  email: String,
  phone: String,
  address: String,
  password: String,

  isVerified: {
    type: Boolean,
    default: false,
  },


});

export default mongoose.model("User", userSchema);