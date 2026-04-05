export const protectUser = async (req, res, next) => {
    try {
        const userId = req.headers.authorization;
        if (!userId) {
            return res.json({ success: false, message: 'Not authorized, Login Again' });
        }
        // Assuming the frontend passes the Clerk User ID as Bearer token for now
        // In a strict production system, you would verify this snippet via Clerk SDK
        // e.g., using clerkClient.verifyToken
        req.userId = userId.split(' ')[1] || userId;
        next();
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
