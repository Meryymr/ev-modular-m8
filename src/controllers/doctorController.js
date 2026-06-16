import { medicos } from '../config/db.js';

// GET: Listar todos los médicos
export const obtenerMedicos = (req, res) => {
    res.status(200).json(medicos);
};

// GET: Obtener un médico por ID
export const obtenerMedicoPorId = (req, res) => {
    const id = parseInt(req.params.id);
    const medico = medicos.find(m => m.id === id);

    if (!medico) {
        return res.status(404).json({ error: "Not Found", mensaje: "Médico no encontrado." });
    }
    res.status(200).json(medico);
};

// POST: Registrar un nuevo médico 
export const crearMedico = (req, res) => {
    const { nombre, especialidad } = req.body;

    if (!nombre || !especialidad) {
        return res.status(400).json({ 
            error: "Bad Request", 
            mensaje: "Todos los campos (nombre, especialidad) son requeridos." 
        });
    }

    const nuevoMedico = {
        id: medicos.length > 0 ? medicos[medicos.length - 1].id + 1 : 1,
        nombre,
        especialidad
    };

    medicos.push(nuevoMedico);
    res.status(201).json({ mensaje: "Médico registrado con éxito", medico: nuevoMedico });
};

// PUT: Actualizar un médico
export const actualizarMedico = (req, res) => {
    const id = parseInt(req.params.id);
    const { nombre, especialidad } = req.body;

    const medico = medicos.find(m => m.id === id);

    if (!medico) {
        return res.status(404).json({ error: "Not Found", mensaje: "Médico no encontrado." });
    }

    if (nombre) medico.nombre = nombre;
    if (especialidad) medico.especialidad = especialidad;

    res.status(200).json({ mensaje: "Médico actualizado con éxito", medico });
};

// DELETE: Eliminar un médico
export const eliminarMedico = (req, res) => {
    const id = parseInt(req.params.id);
    const indice = medicos.findIndex(m => m.id === id);

    if (indice === -1) {
        return res.status(404).json({ error: "Not Found", mensaje: "Médico no encontrado." });
    }

    const eliminado = medicos.splice(indice, 1);
    res.status(200).json({ mensaje: "Médico eliminado correctamente", medico: eliminado[0] });
};