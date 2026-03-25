import { Router } from "express";
import * as PlayerController from "./controllers/playersController";
import * as ClubController from "./controllers/clubController";


const router = Router();

router.get("/players", PlayerController.getPlayer)
router.post("/players", PlayerController.postPlayer)
router.delete("/players/:id", PlayerController.deletePlayer)
router.patch("/players/:id", PlayerController.updatePLayer)
router.get("/players/:id", PlayerController.getPlayerById)

router.get("/clubs", ClubController.getClub)



export default router;