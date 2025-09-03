
const express = require('express');
const Category = require('../models/Category');
const router = express.Router();

router.get('/', async function (req, res, next) {
    const list_cate = await Category.find();
    res.json(list_cate);
});
module.exports = router;