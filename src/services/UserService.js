const User = require('../models/UserModel');

class UserService {
  async findByEmail(email) {
    return User.findOne({ where: { email } });
  }

  async findById(id) {
    return User.findByPk(id);
  }

  async createUser({ email, password, name, urlImage }) {
    return User.create({ email, password, name, urlImage });
  }

  async validatePassword(user, password) {
    return user.validPassword(password);
  }
}

module.exports = new UserService();
