var express = require('express')
var router = express.Router()
const { authenticateToken, authorizeRole } = require('../middlewares/AuthMiddleware')

const userController = require('../controllers/UserController')


router.post('/login', userController.login)
router.post('/refresh-token', userController.refreshToken)
router.post('/register', userController.register)

module.exports = router