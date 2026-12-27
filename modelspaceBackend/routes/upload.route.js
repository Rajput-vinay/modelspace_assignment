import express from 'express'
import upload from '../utils/multer.js'
import uploadController from '../controller/upload.controller.js'
const uploadRouter = express.Router()


uploadRouter.post("/",upload.single("model"), uploadController)

export default uploadRouter