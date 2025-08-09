const express = require('express');
const products = express.Router();
const pool = require('../shared/pool');

products.get('/', async (req, res) => {
    const mainCategoryId = req.query.mainCategoryId;
    const subCategoryId = req.query.subCategoryId;
    const keyword = req.query.keyword;

    let query = "SELECT * FROM products";
    let queryParams = [];
    let conditions = [];

    if (mainCategoryId) {
        query = `SELECT products.* FROM products JOIN categories ON products.category_id = categories.id`;
        conditions.push("categories.parent_category_id = ?");
        queryParams.push(mainCategoryId);
    } else if (subCategoryId) {
        conditions.push("category_id = ?");
        queryParams.push(subCategoryId);
    }

    if (keyword) {
        conditions.push("keywords LIKE ?");
        queryParams.push(`%${keyword}%`);
    }

    if (conditions.length > 0) {
        query += " WHERE " + conditions.join(" AND ");
    }

    try {
        const [result] = await pool.query(query, queryParams);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

products.get('/:id', async (req, res) => {
    let id = req.params.id;
    try {
        const [result] = await pool.query('select * from products where id = ?', [id]);
        if (result.length > 0) res.status(200).json(result[0]);
        else res.status(404).json({ error: 'Product not found' });
    } catch (error) {
        res.status(500).send(error);
    }
});

module.exports = products;