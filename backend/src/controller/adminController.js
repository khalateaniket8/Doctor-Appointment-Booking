const cloudinary = require('../config/cloudinary');
const doctorModel = require('../models/doctorModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const addDoctor = async (req, res) => {
    try {
        const { name, email, password, degree, speciality, experience, fees, address, about } = req.body;
        const imageFile = req.file;

        if (!name || !email || !password || !degree || !experience || !fees || !address || !imageFile || !about || !speciality) {
            return res.status(403).json({
                message: "All feilds are required, something is missing",
                success: false

            })
        }


            
            const IsEmailValid = await doctorModel.findOne({ email });
            if (IsEmailValid) {
                return res.status(409).json({
                    message: "Email Is Already Exists",
                    success: false
                })
            };

            //password 
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            //image cloudinry 

            const imageUpload = await cloudinary.uploader.upload(imageFile.path);
            const imageUrl = imageUpload.secure_url;

            // newdoc 
            const newDoctor = await doctorModel.create({
                name,
                email,
                password: hashedPassword,
                degree,
                speciality,
                experience,
                fees,
                address: JSON.parse(address),
                about,
                image: imageUrl
            });

            const doctor = newDoctor.toObject();
            delete doctor.password;

            res.status(201).json({
                message: "Doctor added successfully",
                success: true,
                doctor
            })
        }catch (error) {
            console.log("Add Doctor Error:", error);

            res.status(500).json({
                message: error.message,
                success: false,

            });

        }
    };

    const adminLogin = async (req, res) => {

        try {
            const { email, password } = req.body;

            if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {

                const token = jwt.sign({ email, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "30d" });
                res.status(201).json({
                    message: "Admin Login Successfully",
                    success: true,
                    token,
                    role: "admin"
                });
            } else {
                return res.status(403).json({
                    message: "invalid email and password"
                })
            };
        } catch (error) {
            console.log("add admin login error:", error);

            res.status(500).json({
                message: "login doctor error"
            })
        }
    };

    const getAllDoctors = async(req, res) => {
        try {
            const doctors = await doctorModel.find({}).select('-password');
            if(!doctors){
                return res.status(403).json({
                    message: "Doctors not found"
                })
            };

            res.json({
                success: true,
                doctors
            });
        } catch (error) {
            res.status(500).json({
                message: "get all doctors error"
            })
        }
    };

    module.exports = { addDoctor, adminLogin, getAllDoctors};