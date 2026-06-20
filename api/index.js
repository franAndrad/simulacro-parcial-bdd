const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const config = {
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || 'SuperSecretPassword123!',
  server: process.env.DB_SERVER || 'localhost', 
  database: process.env.DB_NAME || 'SimulacroDB',
  options: {
    encrypt: true, 
    trustServerCertificate: true
  }
};

app.post('/api/query', async (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    const pool = await sql.connect(config);
    const transaction = new sql.Transaction(pool);
    await transaction.begin();

    try {
      let finalQuery = query;
      // Truco para verificar CREATE TABLE MOTOS sin chocar con la tabla existente
      if (finalQuery.match(/CREATE\s+TABLE\s+MOTOS/i)) {
        finalQuery = finalQuery.replace(/CREATE\s+TABLE\s+MOTOS/i, 'CREATE TABLE MOTOS_TEST');
      }

      const request = new sql.Request(transaction);
      const result = await request.query(finalQuery);
      
      // Siempre hacemos rollback para no afectar a otras consultas del examen
      await transaction.rollback();
      
      res.json({ success: true, data: result.recordset || [], rowsAffected: result.rowsAffected });
    } catch (err) {
      // Si la consulta falla (ej. error de sintaxis), también hacemos rollback
      await transaction.rollback();
      res.status(400).json({ success: false, error: err.message });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: 'Error connecting or starting transaction: ' + err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  // Attempt connection on startup
  try {
    await sql.connect(config);
    console.log("Connected to SQL Server");
  } catch(e) {
    console.error("Initial connection failed. Will retry on query:", e.message);
  }
});
