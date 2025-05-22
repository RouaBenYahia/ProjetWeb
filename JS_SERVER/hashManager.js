const bcrypt = require('bcrypt');
const saltRounds = 10;

module.exports = {
    hash: password => bcrypt.hash(password, saltRounds),

    compare : (clearPassword, hashedPassword) => bcrypt.compare(clearPassword, hashedPassword),
};