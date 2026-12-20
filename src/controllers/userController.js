const UserService = require("../services/userService");
const {success, fail} = require("../utils/response");

exports.listUsers = async (req, res) => {
    try {
        const users = await UserService.list();

        res.json(success(users));
    } catch (err) {
        res.status(500).json(fail(err.message || "Failed to list users"));
    }
};

exports.getUser = async (req, res) => {
    try {
        const user = await UserService.get(req.params.id);
        if(!user){
            return res.status(404).json(fail("User not found"));
        }

        res.json(success(user));
       } catch (err) {
        res.status(500).json(fail(err.message || "Failed to get user"));
    }
};



exports.register = async (req, res) => {

    try {
        const {email, password, name} = req.body;

        if(!email || !password){
            return res.status(400).json(fail("Email and password are required"));
        }

        const user = await UserService.register({email, password, name});

        res.status(201).json(success(user));
    } catch (err) {
        res.status(400).json(fail(err.message));
    }
};

exports.createUser = async (req, res) => {

    try {
        const {email, password, name} = req.body;

        if(!email || !password){
            return res.status(400).json(fail("Email and password are required"));
        }

        const user = await UserService.register({email, password, name});
        res.status(201).json(success(user));
    } catch (err) {
        res.status(400).json(fail(err.message));
    }
};

exports.login = async (req, res) =>{

    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json(fail("Email and password are required"));

        }
        const {token, user} = await UserService.login(email, password);

        res.json(success({
            token,
            user: {_id: user._id, id: user._id, email: user.email, name: user.name},
        }));
    } catch (err) {
        res.status(401).json(fail(err.message));
    }
};

exports.updateUser = async (req, res) => {

    try {
        const { id } = req.params;
        const updates = req.body;

        const user = await UserService.update(id, updates);

        if(!user){
            return res.status(404).json(fail("User not found "));
        }

        res.json(success(user));
    } catch (err) {
        res.status(400).json(fail(err.message));
    }
};


exports.deleteUser = async (req, res) => {
 try {
    const user = await UserService.delete(req.params.id);
    if(!user){
        return res.status(404).json(fail("User not found"));
    }

    res.json(success({ message: "User deleted successfully"}));

 } catch (err) {
    res.status(500).json(fail(err.message || "Failed to delete user"));
 }
};