require ('dotenv').config();
const { Pool } = require('pg');
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000
});
async function verificarConexion(){
    try {
        const client = await pool.connect();
        console.log('Conexión exitosa a la base de datos');
        client.release();
    }
catch (err) {
        console.error('Error al verificar la conexión:', err);
    }
}
verificarConexion();