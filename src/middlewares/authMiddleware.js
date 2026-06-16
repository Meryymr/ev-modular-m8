import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/env.js';

export const verificarToken = (req, res, next) => {
    //Obtener el token
    const authHeader = req.headers['authorization'];

    // El formato estándar es "Bearer TOKEN_AQUÍ"
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            error: "Unauthorized",
            mensaje: "Acceso denegado. No se proporcionó un token válido."
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        // Verificar el token con nuestra clave secreta
        const decodificado = jwt.verify(token, JWT_SECRET);
        
        //Inyectar los datos del usuario dentro del objeto 'req'
        req.usuario = decodificado;
        
        next();
    } catch (error) {
        return res.status(401).json({
            error: "Unauthorized",
            mensaje: "Token inválido, expirado o adulterado."
        });
    }
};