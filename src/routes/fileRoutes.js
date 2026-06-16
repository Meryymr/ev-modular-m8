import { Router } from 'express';
import { subirExamen, listarArchivos } from '../controllers/fileController.js';
import { verificarToken } from '../middlewares/authMiddleware.js';
import { uploadPdf } from '../middlewares/uploadMiddleware.js';

const router = Router();

router.use(verificarToken);

// Endpoint para listar archivos subidos
router.get('/', listarArchivos);

// Endpoint para subir archivos
router.post('/subir', (req, res, next) => {
    uploadPdf(req, res, function (err) {
        if (err) {
            return res.status(400).json({ 
                error: "Bad Request", 
                mensaje: err.message 
            });
        }
        subirExamen(req, res);
    });
});

export default router;