import Company from '../models/Company.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

// Register a new company
export const registerCompany = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // In a real app we upload image to cloudinary. Using dummy right now.
        const image = req.body.image || 'dummy_logo_url';

        if (!name || !email || !password) {
            return res.json({ success: false, message: 'Missing Details' });
        }

        const companyExists = await Company.findOne({ email });

        if (companyExists) {
            return res.json({ success: false, message: 'Company already registered' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        const newCompany = new Company({
            name,
            email,
            password: hashPassword,
            image
        });

        const company = await newCompany.save();

        const token = jwt.sign({ id: company._id }, process.env.JWT_SECRET);

        res.json({
            success: true,
            company: {
                _id: company._id,
                name: company.name,
                email: company.email,
                image: company.image
            },
            token
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Company login
export const loginCompany = async (req, res) => {
    try {
        const { email, password } = req.body;
        const company = await Company.findOne({ email });

        if (!company) {
            return res.json({ success: false, message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, company.password);

        if (isMatch) {
            const token = jwt.sign({ id: company._id }, process.env.JWT_SECRET);
            res.json({
                success: true,
                company: {
                    _id: company._id,
                    name: company.name,
                    email: company.email,
                    image: company.image
                },
                token
            });
        } else {
            res.json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get company data
export const getCompanyData = async (req, res) => {
    try {
        const company = await Company.findById(req.company).select('-password');
        if (!company) {
            return res.json({ success: false, message: 'Company not found' });
        }
        res.json({ success: true, company });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get company job applicants
export const getCompanyJobApplicants = async (req, res) => {
    try {
        const companyId = req.company;
        
        // Dynamic import or require since JobApplication depends on Job/User
        // Mongoose automatically handles string-based refs if registered
        // but let's make sure it's populated locally
        const { default: JobApplication } = await import('../models/JobApplication.js');
        
        const applications = await JobApplication.find({ companyId })
            .populate('jobId')
            .populate('userId');
            
        res.json({ success: true, applications });
        
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Change Job Application Status
export const changeJobApplicationStatus = async (req, res) => {
    try {
        const { id, status } = req.body;
        const { default: JobApplication } = await import('../models/JobApplication.js');
        
        await JobApplication.findByIdAndUpdate(id, { status });
        
        res.json({ success: true, message: 'Status Updated' });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
