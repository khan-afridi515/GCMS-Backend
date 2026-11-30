import jwt from "jsonwebtoken";

const requireAccessToken = (req, res, next) => {
    const authorization = req.headers.authorization?.trim();
    const match = authorization?.match(/^Bearer\s+(.+)$/i);
    const token = match?.[1];


    if (!token) {
        return res.status(401).json({ message: "A valid access token is required." });
    }

    const secret = process.env.ACCESS_TOKEN_SECRET;
    if (!secret) {
        return res.status(500).json({ message: "Access token authentication is not configured." });
    }

    try {
        const payload = jwt.verify(token, secret);
        if (
            typeof payload === "string" ||
            typeof payload.sub !== "string"
        ) {
            return res.status(401).json({ message: "A valid access token is required." });
        }

        if (payload.tokenType !== "access") {
            return res.status(401).json({
                message: "Use the accessToken from login, not the refreshToken.",
            });
        }

        req.auth = { userId: payload.sub, role: payload.role };
        return next();
    } catch {
        return res.status(401).json({
            message: "A valid access token is required.",
        });
    }
};

const requireAdmin = (req, res, next) => {
    if (req.auth?.role !== "admin") {
        return res.status(403).json({ message: "Administrator access is required." });
    }

    return next();
};

export { requireAccessToken, requireAdmin };
