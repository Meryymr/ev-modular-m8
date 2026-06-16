import { pacientes } from '../config/db.js';

// GET: Listar todos los pacientes
export const obtenerPacientes = (req, res) => {
    res.status(200).json(pacientes);
};

// GET: Obtener un paciente por ID
export const obtenerPacientePorId = (req, res) => {
    const id = parseInt(req.params.id);
    const paciente = pacientes.find(p => p.id === id);

    if (!paciente) {
        return res.status(404).json({ error: "Not Found", mensaje: "Paciente no encontrado" });
    }
    res.status(200).json(paciente);
};

// POST: Crear un nuevo paciente
export const crearPaciente = (req, res) => {
    const { nombre, edad, diagnostico } = req.body;

    if (!nombre || !edad || !diagnostico) {
        return res.status(400).json({ error: "Bad Request", mensaje: "Todos los campos (nombre, edad, diagnostico) son requeridos." });
    }

    const nuevoPaciente = {
        id: pacientes.length > 0 ? pacientes[pacientes.length - 1].id + 1 : 1,
        nombre,
        edad: parseInt(edad),
        diagnostico
    };

    pacientes.push(nuevoPaciente);
    res.status(201).json({ mensaje: "Paciente registrado con éxito", paciente: nuevoPaciente });
};

// PUT: Actualizar un paciente
export const actualizarPaciente = (req, res) => {
    const id = parseInt(req.params.id);
    const { nombre, edad, diagnostico } = req.body;

    const paciente = pacientes.find(p => p.id === id);

    if (!paciente) {
        return res.status(404).json({ error: "Not Found", mensaje: "Paciente no encontrado" });
    }

    if (nombre) paciente.nombre = nombre;
    if (edad) paciente.edad = parseInt(edad);
    if (diagnostico) paciente.diagnostico = diagnostico;

    res.status(200).json({ mensaje: "Paciente actualizado con éxito", paciente });
};

// DELETE: Eliminar un paciente
export const eliminarPaciente = (req, res) => {
    const id = parseInt(req.params.id);
    const indice = pacientes.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({ error: "Not Found", mensaje: "Paciente no encontrado" });
    }

    const eliminado = pacientes.splice(indice, 1);
    res.status(200).json({ mensaje: "Paciente eliminado correctamente", paciente: eliminado[0] });
};