import express from "express";
import usersController from "../controller/users.controller.js";
import validationMiddleware from "../middleware/validation.middleware.js";

const router = express.Router();


router.post("/users", validationMiddleware.validateUserCreate, usersController.postUser);

router.get("/users", usersController.getUsers);

router.get("/users/age/:range", usersController.getUsersByAgeRange);

router.put("/users/:id", validationMiddleware.validateUserPut, usersController.putUser);

export default router;