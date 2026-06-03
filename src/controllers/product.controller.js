const pool = require('../config/db');

async function createProduct(req, res) {
  const { name, description, price, stock, category_id } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO products (name, description, price, stock, category_id, owner_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, description, price, stock || 0, category_id || null, req.user.id]
    );

    return res.status(201).json({ product: result.rows[0] });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}

async function getProducts(req, res) {
  try {
    const result = await pool.query(
      `SELECT p.*, c.name AS category_name, u.name AS owner_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       LEFT JOIN users u ON p.owner_id = u.id
       ORDER BY p.created_at DESC`
    );

    return res.json({ products: result.rows });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}

async function getProductById(req, res) {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `SELECT p.*, c.name AS category_name, u.name AS owner_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       LEFT JOIN users u ON p.owner_id = u.id
       WHERE p.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found1' });
    }

    return res.json({ product: result.rows[0] });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}

async function updateProduct(req, res) {
  const { id } = req.params;
  const { name, description, price, stock, category_id } = req.body;

  try {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    const product = result.rows[0];

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.owner_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'No permission to edit this product' });
    }

    const updated = await pool.query(
      `UPDATE products
       SET name = COALESCE($1, name),
           description = COALESCE($2, description),
           price = COALESCE($3, price),
           stock = COALESCE($4, stock),
           category_id = COALESCE($5, category_id)
       WHERE id = $6
       RETURNING *`,
      [name, description, price, stock, category_id, id]
    );

    return res.json({ product: updated.rows[0] });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}

async function deleteProduct(req, res) {
  const { id } = req.params;

  try {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    await pool.query('DELETE FROM products WHERE id = $1', [id]);

    return res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = { createProduct, getProducts, getProductById, updateProduct, deleteProduct };