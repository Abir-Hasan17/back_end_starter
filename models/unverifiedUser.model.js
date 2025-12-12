import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const unverifiedUserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  verificationToken: {
    type: String,
    required: true,
  },
  tokenExpires: {
    type: Date,
    required: true,
  },
});

unverifiedUserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

unverifiedUserSchema.index({ tokenExpires: 1 }, { expireAfterSeconds: 0 });

const UnverifiedUser = mongoose.model('UnverifiedUser', unverifiedUserSchema);

export default UnverifiedUser;
