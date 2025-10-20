const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    const hashedPassword = await bcrypt.hash('123456', 10);
    const user = new User({
      nombre: 'Vanessa',
      email: 'vanessa@example.com',
      password: hashedPassword
    });
    await user.save();
    console.log('Usuario creado');
    mongoose.disconnect();
  })
  .catch(err => console.error(err));
