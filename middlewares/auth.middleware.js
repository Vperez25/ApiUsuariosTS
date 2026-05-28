const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if(authHeader !== "fha5HpDXSXSjKU0QCbdXiz1a"){
        return res.status(401).json({message: "Unauthorized"})
    }
    next();
};

module.exports = authMiddleware;