const tokenMiddleware = (req, res, next) => {
    const token = req.headers["token"];
    if (token !== "HIZe4D32twWOUP9h0I1IVTlr") {
        return res.status(401).json({ message: "Invalid token" });
    }
    next();
};

module.exports = tokenMiddleware;
