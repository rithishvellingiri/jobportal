import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    status: { type: String, default: 'Pending' },
    date: { type: Number, default: Date.now }
})

const JobApplication = mongoose.model('JobApplication', jobApplicationSchema);
export default JobApplication;
