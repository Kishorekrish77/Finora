import {Router} from 'express';import {listBudgets,saveBudget} from '../controllers/budgetController.js';import protect from '../middleware/auth.js';
const router=Router();router.use(protect);router.get('/',listBudgets);router.put('/',saveBudget);export default router;
