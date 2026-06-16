import multer from 'multer';
import path from 'path';

// Dónde y con qué nombre se guarda)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const timestamp = Date.now();
        const extension = path.extname(file.originalname);
        const nombreLimpio = path.basename(file.originalname, extension).replace(/\s+/g, '_');
        
        cb(null, `${timestamp}_${nombreLimpio}${extension}`);
    }
});

// Solo permitir archivos con extensión .pdf o tipo MIME pdf
const fileFilter = (req, file, cb) => {
    const filetypes = /pdf/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true); // Archivo aceptado
    } else {
        cb(new Error('Formato no permitido. Solo se aceptan archivos PDF.'));
    }
};

// Exportamos el middleware configurado
export const uploadPdf = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }
}).single('examen'); 