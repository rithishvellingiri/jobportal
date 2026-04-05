import jwt from 'jsonwebtoken';

export const protectCompany = async (req, res, next) => {
    try {
        const token = req.headers.token;
        if (!token) {
            return res.json({ success: false, message: 'Not authorized, Login Again' });
        }
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        req.company = await token_decode.id;
        next();
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
