const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const User = require('../models/UserModel')

const { verifyFirebaseToken, gennerateAccessToken, gennerateRefreshToken } = require('../util/TokenUtil')

class UserController{
      async register(req, res, next) {
    try {
        const { email, password, name } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'Vui lòng nhập đầy đủ thông tin' });
  
        const existUser = await UserService.findByEmail(email);
        if (existUser) return res.status(400).json({ message: 'Email đã tồn tạiiiiiii' });
  
        const user = await UserService.createUser({ email, password, name });
        return res.status(201).json({ user: { id: user.id, email: user.email } });
      } catch (err) {
        next(err);
      }
    }
  
    async login(req, res, next) {
      try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'Không có tài khoản' });
  
        const user = await UserService.findByEmail(email);
        if (!user || user.isBlocked) return res.status(400).json({ message: 'Tài khoản không tồn tại hoặc bị khóa' });
  
        const isMatch = await UserService.validatePassword(user, password);
        if (!isMatch) return res.status(400).json({ message: 'Mật khẩu không đúng' });
  
        const accessToken = await gennerateAccessToken({ data: user });
        const refreshToken = await gennerateRefreshToken({ data: user });
  
        return res.status(200).json({ token: accessToken, refreshToken, user });
      } catch (err) {
        next(err);
      }
    }
  
    // Ví dụ route cần role admin
    async getAllUsers(req, res, next) {
      try {
        const users = await UserService.getAllUsers(); // bạn có thể thêm method trong service
        res.json({ users });
      } catch (err) {
        next(err);
      }
    }
  }
  
  module.exports = new UserController();