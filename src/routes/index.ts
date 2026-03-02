import { Router } from 'express';
import userRoutes from './users.routes';
import todoRoutes from './todos.routes';

const router = Router();

router.use('/user', userRoutes);
router.use('/todo', todoRoutes);

export default router;
