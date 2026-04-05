import JobApplication from '../models/JobApplication.js';
import Job from '../models/Job.js';
import User from '../models/User.js';

// Sync Clerk user to MongoDB (upsert). Called from frontend on login.
// This bypasses the webhook requirement for local development.
export const syncUser = async (req, res) => {
    try {
        const { _id, name, email, image } = req.body;

        if (!_id || !email) {
            return res.json({ success: false, message: 'Missing user data' });
        }

        // Upsert: create if not exists, update if exists
        const user = await User.findByIdAndUpdate(
            _id,
            { name, email, image, resume: '' },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );

        res.json({ success: true, user });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Apply for a job
export const applyForJob = async (req, res) => {
    try {
        const userId = req.userId;
        const { jobId } = req.body;

        const jobData = await Job.findById(jobId);
        if (!jobData) {
            return res.json({ success: false, message: 'Job not found' });
        }

        const isAlreadyApplied = await JobApplication.findOne({ userId, jobId });
        if (isAlreadyApplied) {
            return res.json({ success: false, message: 'Already applied' });
        }

        const application = new JobApplication({
            userId,
            companyId: jobData.companyId,
            jobId
        });

        await application.save();

        res.json({ success: true, message: 'Applied Successfully' });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get user data
export const getUserData = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await User.findById(userId);
        if (!user) {
            return res.json({ success: false, message: 'User not found' });
        }
        res.json({ success: true, user });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Update user resume URL
export const updateUserResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeUrl } = req.body;
        
        await User.findByIdAndUpdate(userId, { resume: resumeUrl });
        res.json({ success: true, message: 'Resume updated successfully' });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get user applications
export const getUserApplications = async (req, res) => {
    try {
        const userId = req.userId;
        const applications = await JobApplication.find({ userId })
            .populate('jobId')
            .populate({ path: 'companyId', select: '-password' });
            
        res.json({ success: true, applications });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
