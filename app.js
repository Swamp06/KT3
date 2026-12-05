import express from "express"
import {movieRouter} from "./src/routers/movieRouter.js"
import connect from "./src/config/db.js"
import { userRouter } from "./src/routers/userRouter.js"
import fileUpload from "express-fileupload";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors"

const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)

const app = express()
app.use(cors())
app.use(fileUpload({}))
app.use('/uploads' , express.static(path.resolve(__dirname,"uploads")))
app.use(express.json())
app.use("/api/movies" , movieRouter)
app.use("/api/user" , userRouter)
connect()

const PORT = 5000

app.listen(PORT , ()=>{
    console.log("Сервер успешно запущен:" , "http://localhost:5000");
    
})