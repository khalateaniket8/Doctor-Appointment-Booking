const doctorModel = require('../models/doctorModel');

const checkAvailability = async (req, res) => {
    try {
        const {docId} = req.body;

        const docData = await doctorModel.findById(docId)
        if(!docData){
            return res.status(403).json({
                message: "doctors not availble"
            })
        };

        const doctors = await doctorModel.findByIdAndUpdate(
            docId,
            {available: !docData.available},
            {new: true}

        );
        
        res.status(201).json({
            message: "Availability updated",
            success: true,
            doctors
        })
    } catch (error) {
        res.status(500).json({
            message: "availble error"
        })  
    }
};

module.exports = {checkAvailability};