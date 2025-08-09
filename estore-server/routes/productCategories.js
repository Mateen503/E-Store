const express = require('express');
const productCategories = express.Router();
const pool = require('../shared/pool');

productCategories.get('/', async (req, res) => {
    try {
        const [categories] = await pool.query("SELECT * FROM categories");
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = productCategories;


