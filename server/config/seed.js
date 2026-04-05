import mongoose from "mongoose";
import 'dotenv/config';
import bcrypt from 'bcrypt';

const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("DB Connected");
};

// --- Models inline to avoid circular import issues ---
const companySchema = new mongoose.Schema({
    name: String, email: { type: String, unique: true }, password: String, image: String
});
const Company = mongoose.models.Company || mongoose.model('Company', companySchema);

const jobSchema = new mongoose.Schema({
    title: String, description: String, location: String, category: String,
    level: String, salary: Number, date: { type: Number, default: Date.now },
    visible: { type: Boolean, default: true },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' }
});
const Job = mongoose.models.Job || mongoose.model('Job', jobSchema);

const companies = [
    { name: "TechCorp", email: "hr@techcorp.com", password: "demo1234", image: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
    { name: "InnoSoft", email: "hr@innosoft.com", password: "demo1234", image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
    { name: "DataSystems", email: "hr@datasystems.com", password: "demo1234", image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
];

const jobTemplates = [
    { title: "Full Stack Developer", location: "Bangalore", level: "Senior Level", description: "<p>We are seeking a highly skilled <strong>Full Stack Developer</strong> to join our team. You will work on React, Node.js, and MongoDB-based applications.</p><p>Requirements: 3+ years experience, strong JS skills, good communication.</p>", salary: 82000, category: "Programming" },
    { title: "Frontend Developer", location: "Chennai", level: "Intermediate Level", description: "<p>Looking for a talented <strong>Frontend Developer</strong> with deep expertise in React and TailwindCSS. You will craft pixel-perfect UIs.</p><p>Requirements: 2+ years React experience.</p>", salary: 65000, category: "Programming" },
    { title: "Backend Developer", location: "Hyderabad", level: "Senior Level", description: "<p>We need a strong <strong>Backend Developer</strong> skilled in Node.js, Express, and database design (SQL/NoSQL).</p>", salary: 78000, category: "Programming" },
    { title: "Data Scientist", location: "Pune", level: "Intermediate Level", description: "<p>Join our analytics team as a <strong>Data Scientist</strong>. You will build ML models, analyze data, and present insights using Python.</p>", salary: 72000, category: "Data Science" },
    { title: "Machine Learning Engineer", location: "Mumbai", level: "Senior Level", description: "<p>Looking for an experienced <strong>ML Engineer</strong> to deploy production ML pipelines using TensorFlow, PyTorch.</p>", salary: 95000, category: "Data Science" },
    { title: "Data Analyst", location: "Delhi", level: "Beginner Level", description: "<p>Entry-level <strong>Data Analyst</strong> role. You'll work with Excel, SQL and Tableau to build dashboards and reports.</p>", salary: 45000, category: "Data Science" },
    { title: "UI/UX Designer", location: "Bangalore", level: "Intermediate Level", description: "<p>Create intuitive and beautiful digital experiences as a <strong>UI/UX Designer</strong>. Proficiency in Figma required.</p>", salary: 61000, category: "Designing" },
    { title: "Graphic Designer", location: "Mumbai", level: "Beginner Level", description: "<p>We need a creative <strong>Graphic Designer</strong> for brand assets, social media content, and marketing material.</p>", salary: 40000, category: "Designing" },
    { title: "DevOps Engineer", location: "Hyderabad", level: "Senior Level", description: "<p>Enhance our deployment pipeline as a <strong>DevOps Engineer</strong>. Skills needed: Docker, Kubernetes, CI/CD, AWS.</p>", salary: 90000, category: "Programming" },
    { title: "Cloud Architect", location: "Bangalore", level: "Senior Level", description: "<p>Design and manage scalable cloud infrastructure as a <strong>Cloud Architect</strong>. AWS/Azure/GCP certification preferred.</p>", salary: 110000, category: "Programming" },
    { title: "Network Engineer", location: "Chennai", level: "Intermediate Level", description: "<p>Manage enterprise networks as a <strong>Network Engineer</strong>. CCNA/CCNP certifications are a plus.</p>", salary: 60000, category: "Networking" },
    { title: "Cybersecurity Analyst", location: "Pune", level: "Senior Level", description: "<p>Protect our infrastructure as a <strong>Cybersecurity Analyst</strong>. Experience with SIEM tools, penetration testing required.</p>", salary: 85000, category: "Cybersecurity" },
    { title: "Project Manager", location: "Delhi", level: "Senior Level", description: "<p>Lead cross-functional teams as a <strong>Project Manager</strong>. PMP certification preferred. Strong communication required.</p>", salary: 70000, category: "Management" },
    { title: "Product Manager", location: "Bangalore", level: "Intermediate Level", description: "<p>Define product vision and roadmap as a <strong>Product Manager</strong>. Work closely with engineering and design teams.</p>", salary: 80000, category: "Management" },
    { title: "Scrum Master", location: "Mumbai", level: "Intermediate Level", description: "<p>Facilitate Agile ceremonies as a <strong>Scrum Master</strong>. CSM certification required. Guide teams to high performance.</p>", salary: 65000, category: "Management" },
    { title: "Marketing Specialist", location: "Bangalore", level: "Beginner Level", description: "<p>Support our marketing efforts as a <strong>Marketing Specialist</strong>. Experience with Google Ads, social media marketing needed.</p>", salary: 42000, category: "Marketing" },
    { title: "SEO Analyst", location: "Chennai", level: "Beginner Level", description: "<p>Improve our organic traffic as an <strong>SEO Analyst</strong>. Knowledge of keyword research, backlinks, and on-page SEO required.</p>", salary: 38000, category: "Marketing" },
    { title: "Content Writer", location: "Remote", level: "Beginner Level", description: "<p>Create compelling technical and marketing content as a <strong>Content Writer</strong>. Strong command of English required.</p>", salary: 35000, category: "Marketing" },
    { title: "Mobile Developer (React Native)", location: "Hyderabad", level: "Intermediate Level", description: "<p>Build cross-platform mobile apps as a <strong>React Native Developer</strong>. Experience with iOS and Android deployment needed.</p>", salary: 75000, category: "Programming" },
    { title: "iOS Developer (Swift)", location: "Bangalore", level: "Senior Level", description: "<p>Build premium iOS apps as a <strong>Swift Developer</strong>. Strong knowledge of UIKit, SwiftUI, and App Store deployment.</p>", salary: 92000, category: "Programming" },
    { title: "Business Analyst", location: "Delhi", level: "Intermediate Level", description: "<p>Bridge the gap between business and IT as a <strong>Business Analyst</strong>. Excellent analytical and documentation skills required.</p>", salary: 58000, category: "Management" },
    { title: "QA Engineer", location: "Pune", level: "Intermediate Level", description: "<p>Ensure quality through manual and automated testing as a <strong>QA Engineer</strong>. Selenium, Cypress experience preferred.</p>", salary: 55000, category: "Programming" },
];

const seedData = async () => {
    try {
        await connectDB();

        // Clear existing data
        await Job.deleteMany({});
        await Company.deleteMany({});
        console.log("Cleared existing jobs and companies.");

        // Insert companies with hashed passwords
        const hashedCompanies = await Promise.all(
            companies.map(async (c) => ({
                ...c,
                password: await bcrypt.hash(c.password, 10)
            }))
        );
        const insertedCompanies = await Company.insertMany(hashedCompanies);
        console.log(`Inserted ${insertedCompanies.length} companies.`);

        // Round-robin assign companies to jobs
        const jobs = jobTemplates.map((job, i) => ({
            ...job,
            companyId: insertedCompanies[i % insertedCompanies.length]._id,
        }));

        await Job.insertMany(jobs);
        console.log(`Inserted ${jobs.length} jobs successfully!`);
        process.exit(0);
    } catch (error) {
        console.error("Seed Error:", error.message);
        process.exit(1);
    }
};

seedData();
