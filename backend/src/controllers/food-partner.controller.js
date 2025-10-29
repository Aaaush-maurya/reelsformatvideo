const foodPartnerModel = require('../models/foodPartner.model');
const foodModel = require('../models/food.model');

async function getFoodPartnerId(req, res) {
    const foodPartnerId = req.params.id;

    const foodPartner = await foodPartnerModel.findById(foodPartnerId);
    const foodItemsByFoodPartner = await foodModel.find({ foodPartner: foodPartnerId });
   
    if (!foodPartner) {
        return res.status(404).json({ message: 'Food Partner not found' });
    }   
    res.status(200).json({
        message: 'Food Partner fetched successfully',
        foodPartner : {
            ...foodPartner.toObject(),
            foodItems: foodItemsByFoodPartner
        }
     });
}

module.exports = {
    getFoodPartnerId
};