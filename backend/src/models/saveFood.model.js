const mongoose = require("mongoose");

const saveFoodSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
  food: { type: mongoose.Schema.Types.ObjectId, ref: "food", required: true },
},{ timestamps: true });

const saveFoodModel = mongoose.model("saveFood", saveFoodSchema);

module.exports = saveFoodModel;