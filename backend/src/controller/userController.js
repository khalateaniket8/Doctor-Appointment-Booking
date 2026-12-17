
const userModel = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cloudinary = require('../config/cloudinary');

// REGISTER USER
const registerUser = async (req, res) => {
    try {
        const { fullname, email, password } = req.body;

        if (!fullname || !email || !password) {
            return res.status(400).json({
                message: "All fields are required",
                success: false
            });
        }

        const isEmailAlreadyExist = await userModel.findOne({ email });

        if (isEmailAlreadyExist) {
            return res.status(409).json({
                message: "Email Already Exists",
                success: false
            });
        }

        const hashed = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            name: fullname,
            email,
            password: hashed
        });

        res.status(201).json({
            message: "Account Created Successfully",
            success: true,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.log("Register Error:", error.message);

        res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


// LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
                success: false
            });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User Not Found",
                success: false
            });
        }

        const isValidPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!isValidPassword) {
            return res.status(401).json({
                message: "Password is not valid",
                success: false
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        });

        res.status(200).json({
            message: "Login Successfully",
            success: true,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            },
            token
        });

    } catch (error) {
        console.log("Login Error:", error.message);

        res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


// LOGOUT USER
const logoutUser = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        });

        res.status(200).json({
            message: "Logout successfully",
            success: true
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


// GET PROFILE
const getProfile = async (req, res) => {
    try {
        const userProfile = await userModel.findById(req.userId)
            .select('-password');

        if (!userProfile) {
            return res.status(404).json({
                message: "User profile not available",
                success: false
            });
        }

        res.status(200).json({
            message: "Get profile successfully",
            success: true,
            userProfile
        });

    } catch (error) {
        console.log("Profile Error:", error.message);

        res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


// UPDATE PROFILE
const updateProfile = async (req, res) => {
    try {
        const { name, email, phone, gender, dob, address } = req.body;

        const userId = req.userId;
        const imageFile = req.file;

        console.log("BODY:", req.body);
        console.log("FILE:", imageFile);

        if (!name || !phone || !gender || !dob || !address) {
            return res.status(400).json({
                message: "Name, phone, gender, dob and address are required",
                success: false
            });
        }

        const updateData = {
            name,
            phone,
            gender,
            dob,
            address: JSON.parse(address)
        };

        if (email) {
            const existingEmail = await userModel.findOne({
                email,
                _id: { $ne: userId }
            });

            if (existingEmail) {
                return res.status(409).json({
                    message: "Email already exists",
                    success: false
                });
            }

            updateData.email = email;
        }

        // CLOUDINARY IMAGE UPLOAD
        if (imageFile) {
            const imageUpload = await cloudinary.uploader.upload(
                `data:${imageFile.mimetype};base64,${imageFile.buffer.toString('base64')}`,
                { resource_type: 'image' }
            );

            updateData.image = imageUpload.secure_url;
        }

        const updatedUser = await userModel.findByIdAndUpdate(
            userId,
            updateData,
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found",
                success: false
            });
        }

        res.status(200).json({
            message: "Profile updated successfully",
            success: true,
            userProfile: updatedUser
        });

    } catch (error) {
        console.log("UPDATE PROFILE ERROR:", error.message);

        res.status(500).json({
            message: error.message,
            success: false
        });
    }
};


module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getProfile,
    updateProfile
};
