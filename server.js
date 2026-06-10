const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const connectionString = process.env.DATABASE_URL;
const poolConfig = connectionString
  ? {
      connectionString,
      ssl: { rejectUnauthorized: false },
    }
  : {
      host: process.env.DB_HOST || 'db',
      port: Number(process.env.DB_PORT) || 5432,
      database: process.env.DB_NAME || 'salesforce_demo',
      user: process.env.DB_USER || 'demo_user',
      password: process.env.DB_PASSWORD || 'demo_pass',
    };

const pool = new Pool(poolConfig);

// ─── Health Check ────────────────────────────────────────────────
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// ─── ACCOUNTS ────────────────────────────────────────────────────

// GET all accounts
app.get('/api/accounts', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT *, (SELECT COUNT(*) FROM contacts WHERE account_id = accounts.id) AS contact_count FROM accounts ORDER BY name'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single account
app.get('/api/accounts/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM accounts WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Account not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create account
app.post('/api/accounts', async (req, res) => {
  const { name, industry, website, phone } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });
  try {
    const result = await pool.query(
      'INSERT INTO accounts (name, industry, website, phone) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, industry, website, phone]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update account
app.put('/api/accounts/:id', async (req, res) => {
  const { name, industry, website, phone } = req.body;
  try {
    const result = await pool.query(
      'UPDATE accounts SET name=$1, industry=$2, website=$3, phone=$4 WHERE id=$5 RETURNING *',
      [name, industry, website, phone, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Account not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE account
app.delete('/api/accounts/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM accounts WHERE id=$1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Account not found' });
    res.json({ message: 'Account deleted', account: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── CONTACTS ────────────────────────────────────────────────────

// GET all contacts for an account
app.get('/api/accounts/:id/contacts', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM contacts WHERE account_id = $1 ORDER BY last_name, first_name',
      [req.params.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create contact
app.post('/api/accounts/:id/contacts', async (req, res) => {
  const { first_name, last_name, email, phone, title } = req.body;
  if (!first_name || !last_name) return res.status(400).json({ error: 'First and last name are required' });
  try {
    const result = await pool.query(
      'INSERT INTO contacts (account_id, first_name, last_name, email, phone, title) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [req.params.id, first_name, last_name, email, phone, title]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update contact
app.put('/api/contacts/:id', async (req, res) => {
  const { first_name, last_name, email, phone, title } = req.body;
  try {
    const result = await pool.query(
      'UPDATE contacts SET first_name=$1, last_name=$2, email=$3, phone=$4, title=$5 WHERE id=$6 RETURNING *',
      [first_name, last_name, email, phone, title, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Contact not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE contact
app.delete('/api/contacts/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM contacts WHERE id=$1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Contact not found' });
    res.json({ message: 'Contact deleted', contact: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
