const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// ✅ Define User Schema
const userSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  address: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  tokens: [
    {
      token: {
        type: String,
        required: true,
      },
    },
  ],
}, { timestamps: true }); // ✅ adds createdAt, updatedAt automatically

// ✅ Hash password before saving
userSchema.pre('save', async function (next) {
  try {
    if (this.isModified('password')) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
    next();
  } catch (error) {
    console.error('Error hashing password:', error);
    next(error);
  }
});

// ✅ JWT Token Generator
userSchema.methods.generateToken = async function () {
  try {
    const token = jwt.sign(
      { _id: this._id },
      process.env.JWT_SECRET, // use JWT_SECRET (not SECRET_KEY)
      { expiresIn: '1d' } // optional: token expires in 1 day
    );

    this.tokens = this.tokens.concat({ token });
    await this.save();

    return token;
  } catch (error) {
    console.error('Error generating token:', error);
    throw new Error('Token generation failed');
  }
};

// ✅ Create and export model
const Users = mongoose.model('Users', userSchema);
module.exports = Users;
