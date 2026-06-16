import { archivosSubidos } from '../config/db.js';

// POST: Manejar la subida del examen en PDF
export const subirExamen = (req, res) => {
    if (!req.file) {
        return res.status(400).json({ 
            error: "Bad Request", 
            mensaje: "No se ha seleccionado ningún archivo o no cumple con los requisitos." 
        });
    }
    archivosSubidos.push(req.file.filename);

    res.status(201).json({
        mensaje: "Archivo PDF subido y validado correctamente.",
        archivo: {
            nombreOriginal: req.file.originalname,
            nombreServidor: req.file.filename,
            size: `${(req.file.size / 1024).toFixed(2)} KB`,
            ubicacion: req.file.path
        }
    });
};

// GET -  Listar todos los nombres de archivos subidos
export const listarArchivos = (req, res) => {
    res.status(200).json({
        totalArchivos: archivosSubidos.length,
        archivos: archivosSubidos
    });
};