import express from 'express';
import {
    createProduct,
    getAllProducts,
    updateProduct,
    deleteProduct,
} from '../controllers/productControllers.js';

const router = express.Router();

// route to Create a new product
router.post('/add', createProduct);

router.get('', getAllProducts);

router.put('/update/:id', updateProduct);

router.delete('/delete/:id', deleteProduct);

export default router;