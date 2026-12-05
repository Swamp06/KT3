import { Router } from "express";
import movieController from "../controllers/movieController.js";
import auth from "../middleware/auth.js";

export const movieRouter = Router()

movieRouter.get("/getmovies" , movieController.getMovies)
movieRouter.get("/getmovie/:id" , movieController.getMovie)
movieRouter.post("/addmovie" , movieController.addMovie)
movieRouter.delete("/deletemovie/:id" , movieController.deleteMovie)
movieRouter.patch("/updatemovie/:id" , movieController.updateMovie)


 