var express = require('express');
const Product = require('../models/Product');
var router = express.Router();

router.get('/', async function (req, res, next) {
  const list_product = await Product.find();
  res.json(list_product);
});
router.post('/addproducts', async function (req, res, next) {
  const { name, price, category, description, image, quantity } = req.body;
  console.log('Nhận dữ liệu:', req.body);

  try {
    const newProduct = new Product({
      name,
      price,
      category,
      description,
      image,
      quantity
    });

    await newProduct.save();
    res.status(200).json({
      success: true,
    });
  } catch (error) {
    console.error('Lỗi khi lưu sản phẩm:', error); // <- in lỗi ra
    res.status(500).json({
      success: false,
      message: 'Không thể thêm sản phẩm!'
    });
  }
});
router.delete('/:id', async function (req, res) {
  const { id } = req.params;
  try {
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    }
    res.json({ message: 'Xoá thành công', deleted });
  } catch (err) {
    console.error('Lỗi khi xoá:', err);
    res.status(500).json({ message: 'Lỗi server khi xoá' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    }

    res.json(updatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});
router.get("/:id", async (req, res) => {
  try {
    console.log("⏳ Lấy sản phẩm với ID:", req.params.id);
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    res.json(product);
  } catch (err) {
    console.error("❌ Lỗi khi lấy sản phẩm:", err);
    res.status(500).json({ message: "Lỗi server khi lấy sản phẩm" });
  }
});
router.post("/batch", async function (req, res) {
  const { ids } = req.body;
  console.log("📦 Nhận yêu cầu batch với các ID:", ids);

  try {
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: "Danh sách ID không hợp lệ" });
    }

    const products = await Product.find({ _id: { $in: ids } });

    const result = products.map((p) => ({
      id: p._id.toString(),
      name: p.name,
      price: p.price,
    }));

    res.json(result);
  } catch (err) {
    console.error("❌ Lỗi khi lấy danh sách sản phẩm:", err);
    res.status(500).json({ message: "Lỗi server khi lấy sản phẩm theo batch" });
  }
});




module.exports = router;
