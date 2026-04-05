import express from 'express';
import { getJobs, getJobById, createJob, deleteJob, getCompanyJobs } from '../controllers/jobController.js';
import { protectCompany } from '../middlewares/authCompany.js';

const router = express.Router();

// Public routes for job seekers
router.get('/', getJobs);
router.get('/:id', getJobById);

// Protected routes for recruiters
router.get('/list-company-jobs', protectCompany, getCompanyJobs);
router.post('/', protectCompany, createJob);
router.delete('/:id', protectCompany, deleteJob);

export default router;
