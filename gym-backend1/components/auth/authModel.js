const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;



const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    members_range: { type: Number, required: false },
    gym_name: { type: String, required: true },
    gym_address: { type: String, required: true },
    contact_number: { type: String, required: true },
    provider: { type: String },
    otp: { type: Number, required: false },
    isVerified: { type: Boolean, default: false },
    // address: { type: String, required: true },
    },
   { timestamps: true },
);

const authTokenSchema = new mongoose.Schema({
    user_id: { type: ObjectId, ref: 'users', required: true },
    token: { type: String, required: true, unique: true },
    expires_at: { type: Date, required: true },
}, { timestamps: true });

const User = mongoose.model("users", userSchema);
const AuthToken = mongoose.model("auth_tokens", authTokenSchema);


module.exports = {
    User,
    AuthToken,
}