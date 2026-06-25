function validatorCreateOrder(req, res, next) {
    const { user_id, items, note } = req.body;
    const errors = [];

    if (!user_id) 
        errors.push("user_id is required");
    else if (!Number.isInteger(user_id) || user_id <= 0) 
        errors.push("user_id must be a positive integer");

    if (!items) 
        errors.push("Items is required");
    else if (!Array.isArray(items))
        errors.push("Items must be an array");
    else if (items.length === 0)
        errors.push("Items cannot be empty");
    else {
        items.forEach( (item, index) => {
            if (!item.product_id || !Number.isInteger(item.product_id) || item.product_id <= 0)
                errors.push(`Item ${index + 1}: product_id must be a positive integer`);
            if (!item.quantity || !Number.isInteger(item.quantity) || item.quantity <= 1)
                errors.push(`Item ${index + 1}: quantity must be a positive integer greater than 1`);
        });
    }   

    if (note !== undefined && typeof note !== 'string')
        errors.push("Note must be a string");
    
    if (errors.length > 0) {
        return res.status (400).json({
            success: false,
            message: "Validation failed",
            errors,
        });
    }
   
    next();
}

module.exports = {validatorCreateOrder}