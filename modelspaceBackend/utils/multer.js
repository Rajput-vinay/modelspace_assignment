import multer from 'multer'
import { extname } from "node:path";
import { mkdirSync } from "node:fs";
import { randomUUID } from "node:crypto";

mkdirSync("uploads",{recursive:true});

 const upload = multer({
    storage:multer.diskStorage({
        destination:"uploads",
        filename:(req,file,cb) => cb(null,randomUUID() + extname(file.originalname).toLowerCase())
    }),
    limits:{fileSize:50*1024*1024},
    fileFilter: (req, file, cb) => cb(null, /\.(glb|gltf)$/i.test(file.originalname))
})

export default upload

