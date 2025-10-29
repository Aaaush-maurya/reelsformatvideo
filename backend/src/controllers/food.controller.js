const foodModel = require("../models/food.model");
const likeModel = require("../models/likes.model");
const saveFoodModel = require("../models/saveFood.model");
const storageService = require("../services/storage.service");
const { v4: uuid } = require("uuid");

async function createFood(req, res) {

    const uploadedFile = await storageService.uploadFile(req.file.buffer,uuid());

    const foodItem = await foodModel.create({
        name: req.body.name,
        video: uploadedFile.url,
        description: req.body.description,
        foodPartner: req.foodPartner._id,
    })
    res.status(201).json({message:"Food item created successfully",food:foodItem});
}

async function getAllFoodItems(req,res){
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message:"Food items fetched successfully",
        foodItems
    });
}

async function likeFood(req, res) {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeModel.findOne({ user: user._id, food: foodId });

    if (isAlreadyLiked) {
        await likeModel.deleteOne({ 
            user: user._id,
            food : foodId
         });
        
        await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: -1 } });
        
        return res.status(200).json({ message: "Food item unliked successfully" });
    }

    const like = await likeModel.create({
        user: user._id,
        food: foodId
    })
    
    await foodModel.findByIdAndUpdate(foodId, 
        { $inc: { likeCount: 1 } 
    });

    res.status(201).json({ message: "Food item liked successfully", like });
}

async function savedFood(req,res){
    const { foodId } = req.body;
    const user = req.user;
    const isAlreadySaved = await saveFoodModel.findOne({ user: user._id, food: foodId });
    if (isAlreadySaved) {
        await saveFoodModel.deleteOne({ 
            user: user._id,
            food : foodId
         });    
        return res.status(200).json({ message: "Food item unsaved successfully" });
    }
    const saveFood = await saveFoodModel.create({
        user: user._id,
        food: foodId
    })    
    res.status(201).json({ message: "Food item saved successfully", saveFood });
}

module.exports = { createFood, getAllFoodItems, likeFood, savedFood};