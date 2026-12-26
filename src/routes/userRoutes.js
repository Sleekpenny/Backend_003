import express from 'express';
import { getUsers, updateUser, getUser, filterUser, createUser} from '../controllers/userControllers.js';
import { checkSchema } from 'express-validator';
import { queryFilterValidation, createValidationSchema } from '../validations/validationSchema.js';

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUser);
router.get("/filter", checkSchema(queryFilterValidation), filterUser);
router.patch("/:id", updateUser);
router.post("/create",  checkSchema(createValidationSchema), createUser);

export default router;  