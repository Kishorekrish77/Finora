import {Router} from 'express';import {listTransactions,createTransaction,deleteTransaction} from '../controllers/transactionController.js';import protect from '../middleware/auth.js';
const router=Router();router.use(protect);router.get('/',listTransactions);router.post('/',createTransaction);router.delete('/:id',deleteTransaction);export default router;
