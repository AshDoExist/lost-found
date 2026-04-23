const Item = require("../models/Item");

exports.addItem = async (req, res) => {
  const item = await Item.create({
    ...req.body,
    user: req.user.id
  });

  res.json(item);
};

exports.getItems = async (req, res) => {
  const items = await Item.find().populate("user", "name");
  res.json(items);
};

exports.getItemById = async (req, res) => {
  const item = await Item.findById(req.params.id);
  res.json(item);
};

exports.updateItem = async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (item.user.toString() !== req.user.id)
    return res.status(403).json("Not allowed");

  const updated = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
};

exports.deleteItem = async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (item.user.toString() !== req.user.id)
    return res.status(403).json("Not allowed");

  await item.deleteOne();
  res.json("Deleted");
};

exports.searchItems = async (req, res) => {
  const { name } = req.query;

  const items = await Item.find({
    itemName: { $regex: name, $options: "i" }
  });

  res.json(items);
};