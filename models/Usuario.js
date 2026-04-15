const bcrypt = require('bcryptjs');
class Usuario {
    static async hashPassword(password) {
        return await bcrypt.hash(password, 10);
    }
    static async comparePassword(password, hash) {
        return await bcrypt.compare(password, hash);
    }
}
module.exports = Usuario;
