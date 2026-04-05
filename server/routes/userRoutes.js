import express from 'express';
import { applyForJob, getUserApplications, getUserData, updateUserResume, syncUser } from '../controllers/userController.js';
import { protectUser } from '../middlewares/authUser.js';

const router = express.Router();

// Sync Clerk user to MongoDB — call this on every login from frontend
router.post('/sync', syncUser);

// Get current user profile
router.get('/me', protectUser, getUserData);

// Update resume URL
router.post('/update-resume', protectUser, updateUserResume);

// Apply for a job
router.post('/apply', protectUser, applyForJob);

// Get user's applied jobs
router.get('/applications', protectUser, getUserApplications);

export default router;
