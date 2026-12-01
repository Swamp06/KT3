import bcrypt from "bcrypt"

SALT_ROUNDS = 10

export default new class passwordService{
    async hashPassword(password , SALT_ROUNDS){
        return bcrypt.hash(password, SALT_ROUNDS)
    }

    async comparePassword(password , hash) {
        return bcrypt.compare(password , hash)
        
    }
    
}