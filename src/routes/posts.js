const router = require("express").Router();
const PostController = require("../controllers/postController");

router.get("/", PostController.listPosts);
router.post("/", PostController.createPost);
router.get("/:id", PostController.getPost);
router.delete("/:id", PostController.deletePost);

module.exports = router;
