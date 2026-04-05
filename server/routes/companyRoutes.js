import express from 'express';
import { registerCompany, loginCompany, getCompanyData, getCompanyJobApplicants, changeJobApplicationStatus } from '../controllers/companyController.js';
import { protectCompany } from '../middlewares/authCompany.js';

const router = express.Router();

// Register a new company
router.post('/register', registerCompany);

// Company login
router.post('/login', loginCompany);

// Get company data (protected)
router.get('/company', protectCompany, getCompanyData);

// Get applicants (protected)
router.get('/applicants', protectCompany, getCompanyJobApplicants);

// Change application status (protected)
router.post('/change-status', protectCompany, changeJobApplicationStatus);

export default router;
