const express = require("express")
const router = express.Router()
const { addPost, getPosts, getOneData, updatePost, deletePost } = require("../controllers/postControllers")
const { checkValidId } = require("../MiddleWare/postsError")


router.post("/addPosts", addPost)
router.get("/getPosts", getPosts)
router.get("/getOneData/:id", checkValidId, getOneData)
router.patch("/updatePost/:id", checkValidId, updatePost)
router.delete("/deletePost/:id", checkValidId, deletePost)






module.exports = router