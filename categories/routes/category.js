
const express = require('express');
const Category = require('../models/Category');
const router = express.Router();

router.get('/', async function (req, res, next) {
  const list_cate = await Category.find();
  res.json(list_cate);
});
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  console.log('🗑️ Xóa category ID:', id);
  try {
    const deleted = await Category.findOneAndDelete({ _id: id });
    if (!deleted) {
      return res.status(404).json({ message: 'Không tìm thấy danh mục' });
    }
    res.json({ message: 'Xoá thành công', deleted });
  } catch (err) {
    console.error('❌ Lỗi khi xoá:', err);
    res.status(500).json({ message: 'Lỗi server khi xoá' });
  }
});
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const updatedCategory = await Category.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updatedCategory) {
      return res.status(404).json({ message: 'Không tìm thấy danh mục' });
    }

    res.json(updatedCategory);
  } catch (error) {
    console.error('Lỗi khi cập nhật danh mục:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
});
router.post('/addcategory', async (req, res) => {
  try {
    const newCategory = new Category({
      name: req.body.name,
    });
    const savedCategory = await newCategory.save();
    res.status(201).json({
      message: 'Thêm danh mục thành công',
      category: savedCategory,
    });
  } catch (err) {
    console.error('Lỗi khi lưu danh mục:', err);
    res.status(500).json({ message: 'Lỗi server khi thêm danh mục' });
  }
});

module.exports = router;
