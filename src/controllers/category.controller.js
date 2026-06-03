const pool = require('../config/db');

async function createCategory(req, res) {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Category name is required' });
  }

  try {
    const exists = await pool.query('SELECT id FROM categories WHERE name = $1', [name]);
    if (exists.rows.length > 0) {
      return res.status(409).json({ error: 'Category already exists' });
    }

    const result = await pool.query(
      'INSERT INTO categories (name) VALUES ($1) RETURNING *',
      [name]
    );

    return res.status(201).json({ category: result.rows[0] });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}

async function getCategories(req, res) {
  try {
    const result = await pool.query('SELECT * FROM categories ORDER BY name');
    return res.json({ categories: result.rows });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = { createCategory, getCategories };