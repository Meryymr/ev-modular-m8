import { Router } from "express";
import { getAcercaDe } from '../controllers/mainController.js'

const router = Router();

router.get('/acerca', getAcercaDe); 

export default router;