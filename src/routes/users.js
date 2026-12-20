const router = require("express").Router();

const {
    listUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
    login,
    register,
} = require("../controllers/userController");

router.post("/register", register);
router.post("/login", login);

router.get("/", listUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;