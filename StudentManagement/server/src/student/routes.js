import { Router } from "express";
import controller from "./controller.js";

const router = Router();

//DISPLAY STUDENT
router.get("/",controller.getStudents);

//ADD STUDENT
router.post("/",controller.addStudent)

//ADD STUDENT BY ID
router.get("/:id",controller.getStudentById)

//UPDATE STUDENT
router.put("/:id", controller.updateStudent)

//REMOVE STUDENT
router.delete("/:id",controller.removeStudent)

export default router;
