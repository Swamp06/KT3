import express from "express"
import movieRouter from "./src/routers/movieRouter.js"
import connect from "./src/config/db.js"


const app = express()
app.use(express.json())
app.use("/api/movies" , movieRouter)
connect()

const PORT = 5000

app.listen(PORT , ()=>{
    console.log("Сервер успешно запущен:" , "http://localhost:5000");
    
})