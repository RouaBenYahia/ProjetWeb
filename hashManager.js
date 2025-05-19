const bcrypt = require('bcrypt');
const saltRounds = 10;

module.exports = {
    hash: (password) => {
        return bcrypt.hash(password, saltRounds);
    },

    compare : (clearPassword, hashedPassword) => {
        return bcrypt.compare(clearPassword, hashedPassword);
    }
};