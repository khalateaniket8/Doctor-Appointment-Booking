const appointmentModel = require('../models/appointmentModel');
const doctorModel = require('../models/doctorModel');
const userModel = require('../models/userModel');

const bookAppointment = async (req, res) => {
    try {
        const {userId, docId, slotTime, slotDate} = req.body;

        const userData = await userModel.findById(userId).select('-password');

        if(!userData){
            return res.status(403).json({
                message: "userData Not Found"
            })
        };

        const docData = await doctorModel.findById(docId).select('-password');

        let slot_booked = docData.slots_booked

        //check availability check 
        if(slot_booked[slotDate]){
            if(slot_booked[slotDate].includes(slotTime)){
                return res.status(403).json({
                    message: "Slots not available",
                    success: false
                });
            }else {
                slot_booked[slotDate].push(slotTime);
            }
        } else {
            slot_booked[slotDate] = []
            slot_booked[slotDate].push(slotTime)
        };

        delete docData.slots_booked

        const newAppointment = await appointmentModel.create({
            docId,
            userId,
            slotDate,
            slotTime,
            userData,
            docData,
            amount: docData.fees,
            date: Date.now()
        });

        await newAppointment.save()

        //update docData slot data 
        await doctorModel.findByIdAndUpdate(docId,{slots_booked})

        res.status(201).json({
            message: "Book Appointment added successfully",
            success: true,
            newAppointment
        })
    } catch (error) {
        console.error(error);
       res.status(403).json({
        message: "error in book appointment"
       }) 
    }
};

module.exports = {bookAppointment};