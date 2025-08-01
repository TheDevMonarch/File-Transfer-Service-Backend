import express from 'express';
import multer from 'multer';
import { sendEmail } from '../controllers/emailController.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { files: 10 },
});

router.post('/', upload.array('files', 10), sendEmail);

export default router;