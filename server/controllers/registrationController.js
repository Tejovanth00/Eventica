const Register = require('../models/Registration');
const Event = require('../models/Event');
const User = require('../models/User');
const QRCode = require('qrcode');

const registerForEvent = async (req, res) => {
    try{
        const {event,paymentScreenshot, transactionId} = req.body;
        const EventDetails = await Event.findById(event);
        const UserDetails = await User.findById(req.user.id);
        if(!EventDetails) return res.status(404).json({message: "Event not found"});
        if(!UserDetails) return res.status(404).json({message: "User not found"});
        if(EventDetails.status === "cancelled") return res.status(400).json({message: "Event is cancelled"});
        if(EventDetails.deadline && new Date() > EventDetails.deadline) return res.status(400).json({message: "Registration deadline has passed"});
        if (EventDetails.eligibility.collegeOnly) {
            const creator = await User.findById(EventDetails.createdBy)
            if (creator.college !== UserDetails.college) {
                return res.status(403).json({ message: 'this event is for the host college only' })
            }
        }
        const eligibleDepartments = EventDetails.eligibility.departments || EventDetails.eligibility.department || [];
        const eligibleEducationLevels = EventDetails.eligibility.educationLevels || [];

        if (eligibleDepartments.length > 0 && !eligibleDepartments.includes(UserDetails.department)) {
            return res.status(403).json({ message: 'department not eligible' })
        }
        if(eligibleEducationLevels.length > 0 && !eligibleEducationLevels.includes(UserDetails.educationLevel)){
            return res.status(403).json({message: "Your programme level is not eligible for this event"});
        }
        if(EventDetails.eligibility.year.length > 0 && !EventDetails.eligibility.year.includes(UserDetails.year)){
            return res.status(403).json({message: "You are not eligible to register for this event"});
        }
        if(EventDetails.eligibility.gender !== "all" && EventDetails.eligibility.gender !== UserDetails.gender){
            return res.status(403).json({message: "You are not eligible to register for this event"});
        }
        if(EventDetails.eligibility.maxParticipants > 0 && await Register.countDocuments({event}) >= EventDetails.eligibility.maxParticipants){
            return res.status(400).json({message: "Event is full"});
        }

        const existingRegistration = await Register.findOne({event, user: req.user.id});

        if(existingRegistration) return res.status(400).json({message: "You have already registered for this event"});

        const registration = await Register.create({ event, user: req.user.id, paymentScreenshot, transactionId })

        registration.qrcode = await QRCode.toDataURL(`Registration ID: ${registration._id}`);
        await registration.save();
        res.status(201).json({message: "Registration successful", registration});
    } catch (error) {
        res.status(500).json({message: "Error registering for event", error});  
    }
};

const getMyRegistrations = async (req, res) => {
    try{
        const registrations = await Register.find({user: req.user.id}).populate('event');
        res.status(200).json({registrations});
    } catch (error) {
        res.status(500).json({message: "Error fetching registrations", error});
    }
};

const getEventRegistrations = async (req, res) => {
    try{
        const registrations = await Register.find({event: req.params.eventId}).populate('user');
        res.status(200).json({registrations});
    } catch (error) {
        res.status(500).json({message: "Error fetching event registrations", error});
    }
};

const cancelRegistration = async (req, res) => {
    try{
        const registration = await Register.findById(req.params.id);
        if(!registration){
            return res.status(404).json({message: "Registration not found"});
        }
        const EventDetails = await Event.findById(registration.event);
        if(!EventDetails){
            return res.status(404).json({message: "Event not found"});
        }
        if(req.user.id !== EventDetails.createdBy.toString()){
            return res.status(403).json({message: "You are not authorized to cancel this registration"});
        }
        registration.status = "cancelled";
        await registration.save();
        res.status(200).json({message: "Registration cancelled", registration});
    } catch (error) {
        res.status(500).json({message: "Error cancelling registration", error});
    }
};

const getRegistrationCount = async (req, res) => {
    try {
        const eventId = req.params.id;
        const count = await Register.countDocuments({ event: eventId });
        const clubhead = await Event.findById(eventId).populate('createdBy');
        res.status(200).json({ count ,headName : clubhead.createdBy.name , headEmail : clubhead.createdBy.email, headDepartment : clubhead.createdBy.department });
    } catch (error) {
        res.status(500).json({ message: "Error fetching registration count", error });
    }
};

module.exports = {
    registerForEvent,
    getMyRegistrations,
    getEventRegistrations,
    cancelRegistration,
    getRegistrationCount
};
