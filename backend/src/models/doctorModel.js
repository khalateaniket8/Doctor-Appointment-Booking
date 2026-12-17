const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,

    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    image: {
        type:String,
        required: true
    },
    address:{
        type: Object,
        required: true,
    },
    fees: {
        type: Number,
        required: true
    },
    speciality:{
        type: String,
        required: true,
    },
    degree: {
        type: String,
        required: true,
    },
    about: {
        type: String,
        required: true,
    },
    available: {
        type: Boolean
    },
    date: {
        type: Number
    },
    role: {
       type: String,
       default: "doctor"
    },
    slots_booked: {
        type: Object,
        default: {}
    },
    experience: {
        type: String,
        required: true
    }
}, {timestamps: true});

const doctorModel = mongoose.model("Doctor", doctorSchema);

module.exports = doctorModel;