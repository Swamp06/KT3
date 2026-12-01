import User from "../models/User";

export default new class userController{
    async register(req , res){
        const {firstname , lastname , email , password , avatar} = req.body

        if (!firstname || !lastname || !email || !password) {
            return res.json({message: "Заполните все поля"})
        }

        const twin = await User.findOne({email})
        if (twin) {
            return res.json({message: "email занят"})
        }
    }
}