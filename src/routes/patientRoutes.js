import { Router } from 'express';
import { 
    obtenerPacientes, 
    obtenerPacientePorId, 
    crearPaciente, 
    actualizarPaciente, 
    eliminarPaciente 
} from '../controllers/patientController.js';
import { verificarToken } from '../middlewares/authMiddleware.js';

const router = Router();

router.use(verificarToken);

router.get('/', obtenerPacientes);
router.get('/:id', obtenerPacientePorId);
router.post('/', crearPaciente);
router.put('/:id', actualizarPaciente);
router.delete('/:id', eliminarPaciente);

export default router;