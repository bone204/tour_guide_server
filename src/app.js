const express = require('express')
const swaggerDocs = require('./utils/swagger');
const bodyParser = require('body-parser')
const cors = require('cors')
require('dotenv').config()

// const route = require('./routes')
const app = express()
const db = require('./configs/PostgreConfig')
const User = require('./models/UserModel')
const port = process.env.PORT || 5000

app.use(cors())
app.use(bodyParser.json())

// db.connect()
(async () => {
    try {
      await sequelize.authenticate();
      console.log('✅ PostgreSQL connected');
      await sequelize.sync({ alter: true }); // tạo bảng tự động
      console.log('✅ Database synced');
    } catch (err) {
      console.error('❌ DB error:', err);
    }
  })();
// route(app)

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`)
})

// Gắn swagger vào app
swaggerDocs(app);

// app.listen(portEmail, async () => {
//     await verifyConnection()
// })