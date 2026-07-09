const Event  = require('../models/Event');

const createEvent = async (req, res) => {
    const {title, description, date,time,venue, eligibility,isPaid, registrationFee, deadline} = req.body;
    try{
        const newEvent = await Event.create({
            title,
            description,
            date,
            time,
            venue,
            createdBy : req.user._id,
            eligibility,
            isPaid,
            registrationFee,
            deadline
        });
        res.status(201).json(newEvent);
    }
    catch(error){
        if(error.code === 11000){   
            return res.status(400).json({message : "Event with this title already exists"});
        }
        res.status(500).json({message : error.message});
    }
}

const getAllEvents = async (req, res) => {
    try{
        const events = await Event.find({status : "upcoming"});
        res.status(200).json(events);
    }
    catch(error){
        res.status(500).json({message : error.message});
    }
}

const getMyEvents = async (req, res) => {
    try{
        const events = await Event.find({createdBy : req.user._id});
        res.status(200).json(events);
    }
    catch(error){
        res.status(500).json({message : error.message});
    }
}

const getEventById = async (req, res) => {
    try{   
        const event = await Event.findById(req.params.id);
        if(!event) return res.status(404).json({message : "Event not found"});
        res.status(200).json(event);
    }  
    catch(error){
        res.status(500).json({message : error.message});
    }
}

const updateEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event || event.status === "cancelled") {
            return res.status(404).json({ message: "Event not found" });
        }

        if (event.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "You are not authorized to update this event" });
        }

        const allowedFields = [
            "title",
            "description",
            "date",
            "time",
            "venue",
            "eligibility",
            "isPaid",
            "registrationFee",
            "deadline"
        ];

        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json(updatedEvent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const cancelEvent = async (req, res) => {
    try{
        const event = await Event.findById(req.params.id);
        if(!event) return res.status(404).json({message : "Event not found"});
        if(event.status === "cancelled"){
            return res.status(400).json({message : "Event is already cancelled"});
        }
        if(event.createdBy.toString() !== req.user._id.toString()){
            return res.status(403).json({message : "You are not authorized to cancel this event"});
        }
        event.status = "cancelled";
        await event.save();
        res.status(200).json({message : "Event cancelled successfully"});
    }   
    catch(error){
        res.status(500).json({message : error.message});
    }
}

module.exports = {
    createEvent,
    getAllEvents,
    getMyEvents,
    getEventById,
    updateEvent,
    cancelEvent
}