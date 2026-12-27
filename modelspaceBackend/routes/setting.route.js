import express from 'express'
import { getData, storeData } from '../controller/setting.controller.js'

const settingRoute = express.Router()

settingRoute.post("/",storeData)
settingRoute.get("/",getData)

export default settingRoute