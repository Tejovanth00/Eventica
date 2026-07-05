const brcpt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const register = async (req, res) => {
    const { name, email, password, department, educationLevel, year, gender, rollno, college } = req.body;

    try {
        const checkUser = await User.findOne({email});
        if(checkUser) return res.status(400).json({message: "User already exists"});

        const hashedPassword = await brcpt.hash(password, 10);
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            department,
            educationLevel,
            year,
            gender,
            rollno,
            college
        });
        const token = jwt.sign({ id: newUser._id , role : newUser.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({ token , user: {
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            department: newUser.department,
            educationLevel: newUser.educationLevel,
            year: newUser.year,
            gender: newUser.gender,
            rollno: newUser.rollno,
            college: newUser.college,
        }});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const login = async (req, res) => {
   try{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({message: "No User Found with those credentials"});
    const isMatch = await brcpt.compare(password, user.password);
    if(!isMatch) return res.status(401).json({message: "Invalid credentials"});
    const token = jwt.sign({ id: user._id , role : user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(200).json({ token, user: {
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        educationLevel: user.educationLevel,
        year: user.year,
        gender: user.gender,
        rollno: user.rollno,
        college: user.college,
    }});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


module.exports = {
    register,
    login
};
