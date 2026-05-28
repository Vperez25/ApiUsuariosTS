const express = require("express");
const router = express.Router();
const {getHome, postHome} = require("../controllers/index.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.get("/", getHome);
router.post("/", authMiddleware, postHome);

module.exports = router;