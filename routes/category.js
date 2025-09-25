var express = require("express");
var router = express.Router();
let categoryModel = require("../schemas/category");

// Lấy tất cả category
router.get("/", async (req, res) => {
  let items = await categoryModel.find({});
  res.send({ success: true, data: items });
});

// Lấy 1 category theo id
router.get("/:id", async (req, res) => {
  try {
    let item = await categoryModel.findById(req.params.id);
    if (!item) throw new Error("Không tìm thấy");
    res.send({ success: true, data: item });
  } catch (err) {
    res.status(404).send({ success: false, message: err.message });
  }
});

// Thêm category
router.post("/", async (req, res) => {
  try {
    let newItem = new categoryModel({ name: req.body.name });
    await newItem.save();
    res.send({ success: true, data: newItem });
  } catch (err) {
    res.status(400).send({ success: false, message: err.message });
  }
});

// Cập nhật category
router.put("/:id", async (req, res) => {
  try {
    let updatedItem = await categoryModel.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    res.send({ success: true, data: updatedItem });
  } catch (err) {
    res.status(400).send({ success: false, message: err.message });
  }
});

// Xóa category
router.delete("/:id", async (req, res) => {
  try {
    let deletedItem = await categoryModel.findByIdAndDelete(req.params.id);
    res.send({ success: true, data: deletedItem });
  } catch (err) {
    res.status(400).send({ success: false, message: err.message });
  }
});

module.exports = router;
