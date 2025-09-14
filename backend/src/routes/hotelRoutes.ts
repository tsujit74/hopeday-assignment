import { Router } from "express";
import {
  addHotel,
  getHotelsByDestination,
  updateHotel,
  deleteHotel,
  getHotelById
} from "../controllers/hotelController";

const router = Router();

router.post("/", addHotel);
router.get("/destination/:destinationId", getHotelsByDestination);
router.get("/:id", getHotelById);
router.put("/:id", updateHotel);
router.delete("/:id", deleteHotel);

export default router;
