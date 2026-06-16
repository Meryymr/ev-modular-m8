import { Router } from 'express';
import { 
    obtenerMedicos, 
    obtenerMedicoPorId, 
    crearMedico, 
    actualizarMedico, 
    eliminarMedico 
} from '../controllers/doctorController.js';
import { verificarToken } from '../middlewares/authMiddleware.js';

const router = Router();

router.use(verificarToken);

router.get('/', obtenerMedicos);
router.get('/:id', obtenerMedicoPorId);
router.post('/', crearMedico);
router.put('/:id', actualizarMedico);
router.delete('/:id', eliminarMedico);

export default router;