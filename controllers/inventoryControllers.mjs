// import Inventory from "../models/Inventory.mjs";

// export const getInventoryPage =(req,res)=>{
//     res.render('addInventory')
// }

// export const addInventory =async (req,res)=>{
//     try {
//          const newItem = new Inventory(req.body)
//      await newItem.save()
//       res.render('inventory');
//       console.log(req.body);
//       res.send('inventory added successfully');
//       //req.flash('success','Inventory added successfully2');
//       //res.redirect('/inventory/add-inventory');
//       //res.redirect('inventory/signup')
//       }catch(error){
//        console.error('Error saving inventory:', error);
//       }
// }   

import Inventory from "../models/Inventory.mjs";

export const getInventoryPage = (req, res) => {
    res.render('addInventory');
};

export const addInventory = async (req, res) => {
    try {
        const { itemName, itemCategory, itemSupplier, itemCost, itemQty, reorderLevel } = req.body;

        const newItem = new Inventory({
            itemName,
            itemCategory,
            itemSupplier,
            itemCost: Number(itemCost) || 0,
            itemQty: Number(itemQty) || 0,
            reorderLevel: Number(reorderLevel) || 0
        });

        await newItem.save();

        // Redirect back to dashboard/inventory page after saving
        res.redirect('/inventory');
    } catch (error) {
        console.error('Error saving inventory:', error);

        // Always send a response on error to prevent the request from hanging
        res.status(500).render('addInventory', {
            error: 'Failed to add item. Please fill out all required fields correctly.'
        });
    }
};
