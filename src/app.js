import express from 'express';
import mainRoutes from './routes/mainRoutes.js'
import authRoutes from './routes/authRoutes.js'
import patientRoutes from './routes/patientRoutes.js'
import doctorRoutes from './routes/doctorRoutes.js'
import fileRoutes from './routes/fileRoutes.js'

const app = express();

//Middlewares globales
app.use(express.json()); 

app.use('/api', mainRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/pacientes', patientRoutes);
app.use('/api/medicos', doctorRoutes);
app.use('/api/archivos', fileRoutes);

app.get('/', (req, res) => {
    res.status(200).json({ mensaje: "API de la Clínica funcionando correctamente" });
});

export default app;