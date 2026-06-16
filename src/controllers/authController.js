import jwt from 'jsonwebtoken';
import { usuarios } from '../config/db.js';
import { JWT_SECRET } from '../config/env.js';

export const login = (req, res) => {
    const { email, password } = req.body;

    // Validando datos
    if (!email || !password) {
        return res.status(400).json({ 
            error: "Bad Request",
            mensaje: "El email y la contraseña son obligatorios." 
        });
    }

    //Buscar al usuario en nuestro arreglo en memoria
    const usuario = usuarios.find(u => u.email === email);

    //Verificando existencia
    if (!usuario || usuario.password !== password) {
        return res.status(401).json({ 
            error: "Unauthorized",
            mensaje: "Credenciales incorrectas. Inténtalo de nuevo." 
        });
    }

    //Generar el Token JWT (Expira en 1 hora por seguridad)
    const token = jwt.sign(
        { id: usuario.id, email: usuario.email },
        JWT_SECRET,
        { expiresIn: '1h' }
    );

    // Respuesta: código HTTP 200 y el Token
    res.status(200).json({
        mensaje: "Autenticación exitosa",
        token: token
    });
};