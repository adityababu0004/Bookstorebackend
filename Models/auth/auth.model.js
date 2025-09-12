import mongoose from "mongoose";
import validator from "validator";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    userName: {
      type: String,
      required: [true, "User name is required"],
      unique: [true, "User name must be unique"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, "Email must be unique"],
      lowercase: true,
      validate: {
        validator: (value) => validator.isEmail(value),
        message: "Invalid email address",
      },
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters long"]
    },
    dob: {
      type: Date
    },
    country: {
      type: String,
      required: [true, "Country is required"],
    },
    currency: {
      type: String,
      required: [true, "Currency is required"],
    },
    image: {
      type: String,
      default:
        "https://firebasestorage.googleapis.com/v0/b/learning-63a18.appspot.com/o/users%2F21bed273-2706-4708-a35b-7d9bd0b8140e-1733399052578.jpeg?alt=media&token=b235cc0c-d341-4216-9e33-e95bded48224",
    },
    referralCode: {
      type: String,
      unique: [true, "Referral should be unique"],
      minlength: [6, "Referral code must be at least 6 characters"],
      maxlength: [10, "Referral code must be at most 10 characters"],
    },

    referedBy: {
      type: String,
    },
    totalBalance: {
      type: Number,
      default: 0,
    },
    totalIncome: {
      type: Number,
      default: 0,
    },
    totalSaving: {
      type: Number,
      default: 0,
    },
    totalExpenses: {
      type: Number,
      default: 0,
    },
    isActive:{
        type:Boolean,
        default:false
    },
    isBlocked:{
        type:Boolean,
        default:false
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    createdBy:{
      type:mongoose.Schema.ObjectId,
      ref:'user'
    },
    updatedBy:{
      type:mongoose.Schema.ObjectId,
      ref:'users'
    }
  },
  { timestamps: true }
);

const userModel = mongoose.model("users", userSchema);
export default userModel;
