const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const tokenMiddleware = require("../middlewares/token.middleware");
const {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
} = require("../controllers/users.controller");

router.use(authMiddleware);

router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", tokenMiddleware, createUser);
router.put("/:id", tokenMiddleware, updateUser);
router.delete("/:id", tokenMiddleware, deleteUser);

module.exports = router;
