import { Router } from "express";
import movieController from "../controllers/movieController.js";

const movieRouter = Router()

movieRouter.get("/getmovies" , movieController.getMovies)
movieRouter.get("/getmovie/:id" , movieController.getMovie)
movieRouter.post("/addmovie" , movieController.addMovie)
movieRouter.delete("/deletemovie/:id" , movieController.deleteMovie)
movieRouter.patch("/updatemovie/:id" , movieController.updateMovie)


export default movieRouter