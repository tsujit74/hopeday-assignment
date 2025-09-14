import { Router } from "express";
import { addDestination, getDestinations } from "../controllers/destinationController";

const router = Router();

router.post("/", addDestination);
router.get("/", getDestinations);

export default router;
