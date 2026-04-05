import Job from '../models/Job.js';

// Get all jobs
export const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ visible: true }).populate({ path: 'companyId', select: '-password' });
        res.json({ success: true, jobs });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get a single job by ID
export const getJobById = async (req, res) => {
    try {
        const { id } = req.params;
        const job = await Job.findById(id).populate({ path: 'companyId', select: '-password' });
        if (!job) {
            return res.json({ success: false, message: 'Job not found' });
        }
        res.json({ success: true, job });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Create a new job
export const createJob = async (req, res) => {
    try {
        const newJob = new Job({ ...req.body, companyId: req.company });
        await newJob.save();
        res.json({ success: true, message: 'Job created effectively', job: newJob });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Delete a Job
export const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;
        await Job.findByIdAndDelete(id);
        res.json({ success: true, message: 'Job Deleted' });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get Company Jobs
export const getCompanyJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ companyId: req.company });
        res.json({ success: true, jobsData: jobs });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
