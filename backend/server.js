// backend/server.js
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Configuration PostgreSQL
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'purchase_db',
  password: process.env.DB_PASSWORD || 'admin',
  port: process.env.DB_PORT || 5432,
});

// ============ ROUTES CUSTOMER ============

// GET all customers
app.get('/api/customers', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM purchase.customer ORDER BY customer_code');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single customer
app.get('/api/customers/:code', async (req, res) => {
  try {
    const { code } = req.params;
    const result = await pool.query(
      'SELECT * FROM purchase.customer WHERE customer_code = $1',
      [code]
    );
    res.json(result.rows[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create customer
app.post('/api/customers', async (req, res) => {
  try {
    const {
      customer_code,
      customer_name,
      customer_inn,
      customer_kpp,
      customer_legal_address,
      customer_postal_address,
      customer_email,
      customer_code_main,
      is_organization,
      is_person
    } = req.body;

    const result = await pool.query(
      `INSERT INTO purchase.customer (
        customer_code, customer_name, customer_inn, customer_kpp,
        customer_legal_address, customer_postal_address, customer_email,
        customer_code_main, is_organization, is_person
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`,
      [
        customer_code,
        customer_name,
        customer_inn,
        customer_kpp || null,
        customer_legal_address || null,
        customer_postal_address || null,
        customer_email || null,
        customer_code_main || null,
        is_organization || false,
        is_person || false
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update customer - CORRECTION : ENLEVER updated_at
app.put('/api/customers/:code', async (req, res) => {
  try {
    const { code } = req.params;
    const {
      customer_name,
      customer_inn,
      customer_kpp,
      customer_legal_address,
      customer_postal_address,
      customer_email,
      customer_code_main,
      is_organization,
      is_person
    } = req.body;

    const result = await pool.query(
      `UPDATE purchase.customer SET
        customer_name = $1,
        customer_inn = $2,
        customer_kpp = $3,
        customer_legal_address = $4,
        customer_postal_address = $5,
        customer_email = $6,
        customer_code_main = $7,
        is_organization = $8,
        is_person = $9
      WHERE customer_code = $10
      RETURNING *`,
      [
        customer_name,
        customer_inn,
        customer_kpp || null,
        customer_legal_address || null,
        customer_postal_address || null,
        customer_email || null,
        customer_code_main || null,
        is_organization || false,
        is_person || false,
        code
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE customer
app.delete('/api/customers/:code', async (req, res) => {
  try {
    const { code } = req.params;

    const checkResult = await pool.query(
      'SELECT * FROM purchase.customer WHERE customer_code = $1',
      [code]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    const deleteResult = await pool.query(
      'DELETE FROM purchase.customer WHERE customer_code = $1 RETURNING customer_code',
      [code]
    );

    res.json({
      message: 'Customer successfully deleted',
      customer_code: deleteResult.rows[0].customer_code
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST pour delete (alternative)
app.post('/api/customers/delete', async (req, res) => {
  try {
    const { customer_code } = req.body;

    const result = await pool.query(
      'DELETE FROM purchase.customer WHERE customer_code = $1 RETURNING customer_code',
      [customer_code]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json({
      message: 'Customer deleted via POST',
      customer_code: result.rows[0].customer_code
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ ROUTES LOT ============

// GET all lots
app.get('/api/lots', async (req, res) => {
  try {
    const query = `
      SELECT l.*, c.customer_name
      FROM purchase.lot l
      LEFT JOIN purchase.customer c ON l.customer_code = c.customer_code
      ORDER BY l.lot_id
    `;
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single lot
app.get('/api/lots/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const query = `
      SELECT l.*, c.customer_name
      FROM purchase.lot l
      LEFT JOIN purchase.customer c ON l.customer_code = c.customer_code
      WHERE l.lot_id = $1
    `;
    const result = await pool.query(query, [id]);
    res.json(result.rows[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create lot - CORRECTION : ENLEVER status
app.post('/api/lots', async (req, res) => {
  try {
    const {
      lot_name,
      customer_code,
      price,
      currency_code,
      nds_rate,
      place_delivery,
      date_delivery
    } = req.body;

    const result = await pool.query(
      `INSERT INTO purchase.lot (
        lot_name, customer_code, price, currency_code,
        nds_rate, place_delivery, date_delivery
      ) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [
        lot_name,
        customer_code,
        price,
        currency_code || 'RUB',
        nds_rate || '20%',
        place_delivery || null,
        date_delivery || null
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update lot - CORRECTION : ENLEVER status et updated_at
app.put('/api/lots/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      lot_name,
      customer_code,
      price,
      currency_code,
      nds_rate,
      place_delivery,
      date_delivery
    } = req.body;

    const result = await pool.query(
      `UPDATE purchase.lot SET
        lot_name = $1,
        customer_code = $2,
        price = $3,
        currency_code = $4,
        nds_rate = $5,
        place_delivery = $6,
        date_delivery = $7
      WHERE lot_id = $8
      RETURNING *`,
      [
        lot_name,
        customer_code,
        price,
        currency_code,
        nds_rate,
        place_delivery || null,
        date_delivery || null,
        id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Lot not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE lot
app.delete('/api/lots/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const checkResult = await pool.query(
      'SELECT * FROM purchase.lot WHERE lot_id = $1',
      [id]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({ error: 'Lot not found' });
    }

    const deleteResult = await pool.query(
      'DELETE FROM purchase.lot WHERE lot_id = $1 RETURNING lot_id',
      [id]
    );

    res.json({
      message: 'Lot successfully removed',
      lot_id: deleteResult.rows[0].lot_id
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST pour delete lot (alternative)
app.post('/api/lots/delete', async (req, res) => {
  try {
    const { lot_id } = req.body;

    const result = await pool.query(
      'DELETE FROM purchase.lot WHERE lot_id = $1 RETURNING lot_id',
      [lot_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Lot not found' });
    }

    res.json({
      message: 'Lot deleted via POST',
      lot_id: result.rows[0].lot_id
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route pour les statistiques
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const [customers, lots, totalValue] = await Promise.all([
      pool.query('SELECT COUNT(*) as count FROM purchase.customer'),
      pool.query('SELECT COUNT(*) as count FROM purchase.lot'),
      pool.query('SELECT SUM(price) as total FROM purchase.lot')
    ]);

    res.json({
      totalCustomers: parseInt(customers.rows[0].count),
      totalLots: parseInt(lots.rows[0].count),
      totalValue: parseFloat(totalValue.rows[0].total || 0)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route de vérification de santé
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server started on port ${PORT}`);
  console.log('Available routes:');
  console.log('  GET  /api/customers');
  console.log('  GET  /api/customers/:code');
  console.log('  POST /api/customers');
  console.log('  PUT  /api/customers/:code');
  console.log('  DELETE /api/customers/:code');
  console.log('  POST /api/customers/delete');
  console.log('  GET  /api/lots');
  console.log('  POST /api/lots');
  console.log('  PUT  /api/lots/:id');
  console.log('  DELETE /api/lots/:id');
  console.log('  POST /api/lots/delete');
  console.log('  GET  /api/dashboard/stats');
  console.log('  GET  /api/health');
});