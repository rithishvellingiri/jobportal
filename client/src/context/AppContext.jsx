import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { useUser } from "@clerk/clerk-react";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

    const { user } = useUser();  // Clerk user

    const [searchFilter, setSearchFilter] = useState({ title: '', location: '' });
    const [isSearched, setIsSearched] = useState(false);
    const [jobs, setJobs] = useState([]);
    const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);

    // Recruiter / Company auth
    const [companyToken, setCompanyToken] = useState(localStorage.getItem('companyToken') || null);
    const [companyData, setCompanyData] = useState(null);

    // Current logged-in user data from our DB
    const [userData, setUserData] = useState(null);

    // ──────────────────────────────────────────────────────────────
    // 1. Sync Clerk user → MongoDB whenever user logs in
    //    This replaces the Clerk webhook (which needs a public URL)
    // ──────────────────────────────────────────────────────────────
    const syncUserToDb = async () => {
        if (!user) return;
        try {
            const payload = {
                _id: user.id,
                name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'User',
                email: user.primaryEmailAddress?.emailAddress || '',
                image: user.imageUrl || '',
            };
            const { data } = await axios.post(`${backendUrl}/api/users/sync`, payload);
            if (data.success) {
                setUserData(data.user);
            }
        } catch (error) {
            console.error("syncUserToDb error:", error.message);
        }
    };

    // Run sync every time the Clerk user object changes (login / logout)
    useEffect(() => {
        if (user) {
            syncUserToDb();
        } else {
            setUserData(null);
        }
    }, [user]);

    // ──────────────────────────────────────────────────────────────
    // 2. Fetch all public jobs from backend
    // ──────────────────────────────────────────────────────────────
    const fetchJobs = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/api/jobs`);
            if (data.success) {
                setJobs(data.jobs);
            } else {
                console.error("fetchJobs:", data.message);
            }
        } catch (error) {
            console.error("fetchJobs error:", error.message);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const value = {
        backendUrl,
        user,            // Clerk user object
        userData,        // Our DB user object
        setUserData,
        searchFilter, setSearchFilter,
        isSearched, setIsSearched,
        jobs, setJobs,
        showRecruiterLogin, setShowRecruiterLogin,
        companyToken, setCompanyToken,
        companyData, setCompanyData,
        fetchJobs,
    };

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};