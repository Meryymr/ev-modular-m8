//Simulando la base de datos:

export const usuarios = [
    {
        id: 1,
        email: "admin@clinica.com",
        password: "admin123"
    }
];

export const pacientes = [
    { id: 1, nombre: "Juan Pérez", edad: 35, diagnostico: "Control general" },
    { id: 2, nombre: "María Loreto", edad: 28, diagnostico: "Chequeo dental" }
];

export const medicos = [
    { id: 1, nombre: "Dr. Carlos Astudillo", especialidad: "Pediatría" },
    { id: 2, nombre: "Dra. Ana María Silva", especialidad: "Cardiología" }
];

// Archivos PDF que se suban al servidor
export const archivosSubidos = [
    "examen_ejemplo_base.pdf"
];