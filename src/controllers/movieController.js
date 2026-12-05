import Movie from "../models/Movie.js";
import fileService from "../services/fileService.js";

export default new class movieController{
    async getMovies(req , res){
        try {
            const movies = await Movie.find()
            res.status(200).json(movies)
        } catch (error) {
            console.log("Ошибка при получениие фильмов: " + error)
        }
        
    }
    async getMovie(req , res){
        try {
            const {id} = req.params

            const movie = await Movie.findById(id)
            res.status(200).json(movie)
        } catch (error) {
            console.log("Ошибка при получениие фильма: " + error)
        }
        
    }
    async addMovie(req,res){
        try {
            let fileName = null;

            if (req.files && req.files.poster) {
                fileName = await fileService.saveFile(req.files.poster);
            }

            const {title, description, genre, year, userId , poster} = req.body
            const movie = await Movie.create({title, description, genre, year, userId , poster: poster})
            res.json(movie)
        } catch (error) {
            console.log("Ошибка при добавлении фильма: " + error);
            
        }
    }
    async deleteMovie(req,res){
        try {
            const {id} = req.params
            const movie = await Movie.findByIdAndDelete(id)
            if (!movie) {
                res.send("Такой фильм не найден")
            }
            res.send(`Фильм ${id} успешо удален`)
        } catch (error) {
            console.log("Ошибка при удалении фильма: " + error);
            
        }
    }
    async updateMovie(req,res){
        try {
            const {id} = req.params
            const {title, description, poster, genre, year, userId} = req.body
            const movie = await Movie.findByIdAndUpdate(id , {title, description, poster, genre, year, userId})
            if (!movie) {
                res.send("Такой фильм не найден")
            }
            res.json(movie)
        } catch (error) {
            console.log("Ошибка при обновлении фильма: " + error);
        }
    }
}