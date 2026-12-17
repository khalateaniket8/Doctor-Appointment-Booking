const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const userRouter = require('./routes/userRouter');
const adminRouter = require('./routes/adminRouter');
const appointmentRouter = require('./routes/appointmentRouter');

const app = express();

const corsOption = {
    origin: 'http://localhost:5173',
    credentials: true
};

app.use(cors(corsOption));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/api/auth', userRouter);
app.use('/api/admin',adminRouter);
app.use('/api/appointment', appointmentRouter);

module.exports = app;