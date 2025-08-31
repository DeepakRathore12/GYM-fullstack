const User = require('./authModel').User;
const AuthToken = require('./authModel').AuthToken;
const bcrypt = require('bcryptjs');

const globalCalls = require("../../utils/functions");

const jwt = require("jsonwebtoken");

const SALT_ROUNDS = 10; // typical value


const register = async (req, res) => {
  try {
    console.log("Register request body:", req.body);
    const {
      email,
      name,
      contact_number,
      user_type,
      password,
      gym_name,
      gym_address,
      provider,
      members
    } = req.body;

    // Basic validation (adjust as needed)
    if (!email || !password) {
      return globalCalls.badRequestError("Email and password are required");
    }

    // Check existing user
    const existing = await User.findOne({ email });
    console.log('existing: ', existing);
    if (existing) {
      return globalCalls.badRequestError("Email already registered");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Generate OTP (use a static code only in dev if you want)
    let otp = Math.floor(100000 + Math.random() * 900000).toString();
    otp = 123456;
    // if (process.env.NODE_ENV === "development" && process.env.FORCE_OTP) {
    //   otp = '123456';
    // }

    const user = new User({
      email,
      contact_number,
      user_type,
      name,
      password: hashedPassword,
      otp,
      gym_name,
      gym_address,
      provider,
      members_range: members,
      // isVerified: false, // optional: add if you track email/otp verification
    });
    // console.log("Mongoose readyState:", require("mongoose").connection.readyState);

//     console.log('user to be saved: ', user);
//     console.log("About to save user...");
// console.log("Mongoose readyState:", require("mongoose").connection.readyState);

    let newUser;
    try {
       newUser = await user.save();
       console.log('newUser: ', newUser);
    } catch (err) {
      console.error("Save failed:", err);
    }    
   console.log('newUser: ', newUser);
    if (!newUser) {
      return globalCalls.badRequestError( "Error occurred while registering user");
    }

    // TODO: send OTP email/SMS here (async). Avoid blocking the response.
    // await sendOtpEmailOrSms(newUser.email, otp);

    const user_id = {
      user_id: newUser._id
    }
    console.log('user_id: ', user_id);
    return globalCalls.successData("OTP sent to your email. Please verify to complete registration.", user_id);
  } catch (error) {
    console.log(error.stack)
    return globalCalls.badRequestError(err.message);
  }
};
const verifyOtp = async (req, res) => {
    try {
        const { user_id, otp } = req.body;
        const user = await User.findById(user_id);
        if (!user) {
            return globalCalls.badRequestError("User not found");
        }
        if (user.otp !== otp) {
            return globalCalls.badRequestError("Invalid OTP");
        }

        user.otp = undefined;
        await user.save();
        const savedUser = await User.findById(user_id);
        if (!savedUser) {
            return globalCalls.badRequestError("User not found after verification");
        }

        const payload = {
            _id: savedUser._id,
            name: savedUser.name,
            email: savedUser.email,
            user_role: savedUser.user_role,
            // is_deleted: savedUser.is_deleted,
        };
        let expires_at = new Date();
        expires_at.setDate(expires_at.getDate() + 7); // Token valid for 7 days
        const token = jwt.sign(payload, process.env.JWT_SECRET);
        const authRecord = new AuthToken({
            user_id: savedUser._id,
            token: token,
            expires_at: expires_at
        });
        // console.log('authRecord: ', authRecord);

        await authRecord.save();

        const response = {
            setHeaders: 'setTokenInHeader',
            user_id: savedUser._id,
            token,
            user: savedUser,
            verified: true
        };

        return globalCalls.successData('OTP verified successfully', response);
    } catch (error) {
        return globalCalls.badRequestError(error.message);
    }
};


const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return globalCalls.badRequestError("Please provide Email and Password");
        }

        const savedUser = await User.findOne({ email });
        if (!savedUser) {
            return globalCalls.badRequestError("Invalid Email or Password");
        };
        // if (savedUser?.is_deleted === true){
        //     return globalCalls.badRequestError("User has been archived.");
        // }
        const clientId = savedUser?._id;
        // console.log('clientId: ', clientId);
        // console.log('savedUser: ', savedUser);
        // const companydetails = await Company.findOne({ user_id: clientId });
        // // console.log('companydetails: ', companydetails);
        // const brand = companydetails?.brand_name;
        // // console.log('brand: ', brand);
        
        // if (!savedUser.user_profile_status) {
        //     const collections = [
        //         { model: WarehouseAdd, status: 'Warehouse-Add' },
        //         { model: Warehouse, status: 'warehouse-form' },
        //         { model: Logistic, status: 'logistic-form' },
        //         { model: Finance, status: 'finance-form' },
        //         { model: Banking, status: 'banking-form' },
        //         { model: Billing, status: 'billing-form' },
        //         { model: Company, status: 'company-form' }
        //     ];
        //     for (const { model, status } of collections) {
        //         const record = await model.findOne({ user_id: savedUser._id });
        //         if (record) {
        //             savedUser.user_profile_status = status;
        //             await savedUser.save();
        //             break;
        //         }
        //     }
        // }
        if (savedUser && savedUser.provider === 'Google') {
            return globalCalls.badRequestError("Please login through Google.");
        }

        const doMatch = await bcrypt.compare(password, savedUser.password);
        if (doMatch) {
            const payload = {
                _id: savedUser._id,
                name: savedUser.name,
                email: savedUser.email,
                user_role: savedUser.user_role,
                is_deleted: savedUser.is_deleted,
            };
        
            const token = jwt.sign(payload, process.env.JWT_SECRET);

            let expires_at = new Date();
            expires_at.setDate(expires_at.getDate() + 7); // Token valid for 7 days
            const authRecord = new AuthToken({
                user_id: savedUser._id,
                token: token,
                expires_at: expires_at
            });
            // console.log('authRecord: ', authRecord);

            await authRecord.save();

            const response = {
                setHeaders: 'setTokenInHeader',
                user_id: savedUser._id,
                token,
                user: savedUser,
                // brand: brand || "",
            }
            return globalCalls.successData('Login successful', response);
        } else {
            return globalCalls.badRequestError("Invalid Email or Password");
        }
    } catch (error) {
        return globalCalls.badRequestError(error.message);
    }
};


module.exports = {
  register,
  login,
  verifyOtp,
};