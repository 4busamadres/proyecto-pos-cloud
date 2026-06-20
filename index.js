const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 3000;

// Permite que S3 se comunique con EC2 sin bloqueos de seguridad
app.use(cors());
app.use(express.json());

// 🔴 ¡IMPORTANTE! AQUÍ DEBES PONER LOS DATOS DE TU AWS RDS
const db = mysql.createConnection({
    host: 'TU_ENDPOINT_DE_RDS.rds.amazonaws.com', // El Endpoint que te da AWS
    user: 'admin',                                // Tu usuario
    password: 'TU_PASSWORD',                      // Tu contraseña
    database: 'pos_db'                            // Creada en el script SQL
});

// Probar conexión a la base de datos
db.connect((err) => {
    if (err) {
        console.error('❌ Error conectando a RDS:', err.message);
        return;
    }
    console.log('✅ ¡Conectado exitosamente a la base de datos Amazon RDS!');
});

// Ruta de prueba (si entras a la IP de tu EC2 en el navegador, verás esto)
app.get('/', (req, res) => {
    res.send('✅ El Backend del POS está funcionando correctamente en AWS EC2.');
});

// Ruta para enviar los productos a la página web
app.get('/api/productos', (req, res) => {
    db.query('SELECT * FROM productos', (err, results) => {
        if (err) {
            console.error('Error en consulta SQL:', err);
            res.status(500).send('Error interno del servidor');
        } else {
            res.json(results);
        }
    });
});

// Iniciar el servidor
app.listen(port, '0.0.0.0', () => {
    console.log(`🚀 Backend corriendo y escuchando en el puerto ${port}`);
});
