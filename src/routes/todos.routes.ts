import { Router } from 'express';
import { CreateTodoController } from "../controllers/todo/CreateTodoController"
import { ListTodoController } from "../controllers/todo/ListTodoController";
import { DeleteTodoController } from "../controllers/todo/DeleteTodoController";
import { UpdateTodoController } from '../controllers/todo/UpdateTodoController';
import { isAuthenticated } from '../middlewares/isAuthenticated';

const router = Router();

router.post('/',  isAuthenticated, new CreateTodoController().handle);
router.get('/', isAuthenticated, new ListTodoController().handle);
router.delete('/:id', isAuthenticated, new DeleteTodoController().handle);
router.patch('/:id', isAuthenticated, new UpdateTodoController().handle);

export default router;
