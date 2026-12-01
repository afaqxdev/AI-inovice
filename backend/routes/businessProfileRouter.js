import express from 'express';
import multer from 'multer';
import path from 'path'
import fs from 'fs';

import { requireAuth } from '../middleware/requireAuth.js';
import { createBusinessProfile, getMyBusinessProfile, updateBusinessProfile } from '../controllers/businessProfileController.js';

const businessProfileRouter = express.Router();

businessProfileRouter.use(requireAuth);

// uploads/ is gitignored, so it doesn't exist on a fresh clone
const UPLOAD_DIR = path.join(process.cwd(), "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// multer setup
const storage = multer.diskStorage({
    destination: (req, file, cb) =>{
        cb(null, UPLOAD_DIR);
    },
    filename:(req, file, cb)=>{
       const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
       const ext = path.extname(file.originalname);
       cb(null, `business-${unique}${ext}`);
    },

});

const upload = multer({storage});

// field names must match what BusinessProfile.jsx appends to FormData
const profileFiles = upload.fields([
    {name: "logo", maxCount:1},
    {name: "stamp", maxCount:1},
    {name: "signature", maxCount:1},
]);

// create
businessProfileRouter.post("/", profileFiles, createBusinessProfile);

// to update
businessProfileRouter.put("/:id", profileFiles, updateBusinessProfile);

businessProfileRouter.get("/me", getMyBusinessProfile);

export default businessProfileRouter;
