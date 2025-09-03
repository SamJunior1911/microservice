const Product = require('../models/Product');
const Category = require('../models/Category');

const Addpro = async (req, res) => {
    try {
        const categories = await Category.find();
        res.render('add-pro', { categories });
    } catch (error) {
        console.error(error);
        res.status(500).send('Không thể tải danh mục');
    }
};

const Postproduct = async (req, res) => {
    const { name, price, category, description, image } = req.body;

    try {
        const newProduct = new Product({
            name,
            price,
            category,
            description,
            image
        });

        await newProduct.save();
        res.status(200).json({
            success: true,
            redirect: '/home',
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Không thể thêm sản phẩm!'
        });
    }
};

module.exports = { Addpro, Postproduct };