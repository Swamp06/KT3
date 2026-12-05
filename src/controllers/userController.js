import User from "../models/User.js";
import passwordServices from "../services/passwordServices.js";
import tokenService from "../services/tokenService.js";

export default new class userController{
    async register(req , res){
        try {
            const {firstname , lastname , email , password , avatar} = req.body

        if (!firstname || !lastname || !email || !password) {
            return res.json({message: "Заполните все поля"})
        }

        const twin = await User.findOne({email})
        
        if (twin) {
            return res.json({message: "email занят"})
        }
        const hash = await passwordServices.hashPassword(password)
        
        const user = await User.create({
            firstname , 
            lastname , 
            email , 
            password:hash,
            avatar,
        })
        const token = tokenService.generateToken(user._id)
        res.json({
            token,
            user:{
                firstname:user.firstname , 
                lastname:user.lastname , 
                email:user.email , 
                avatar:user.avatar,
            }
        })
        } catch (error) {
            res.send("Ошибка при регистрации" + error)
        }
        
    }

    async login(req , res){
        try {
            const {email , password} = req.body

            if (!email || !password) {
                return res.json({message: "Email и пароль обязательны"})
            }

            const user = await  User.findOne({email}).select("+password")

            if (!user) {
                return res.json({message: "Неверные данные"})
            }

            const compare = await passwordServices.comparePassword(password , user.password)

            if (!compare) {
                return res.json({message: "Неверные данные"})
            }
            const token = tokenService.generateToken(user._id)

            res.json({
                token,
                user:{
                    firstname: user.firstname,
                    lastname: user.lastname,
                    email: user.email,
                    avatar: user.avatar,
                    role: user.role
                }
            })
        } catch (error) {
            res.send("Ошибка при входе" + error)
        }
    }
}