export const getAcercaDe = (req, res) => {
    res.status(200).json({
        nombreAPI: "API REST - Gestión de Centro Médico",
        version: "1.0.0",
        descripcion: "Aplicación empresarial modularizada para la gestión interna de pacientes, médicos y subida de exámenes en PDF.",
        desarrolladoPor: "María",
        estado: "Operacional"
    });
};