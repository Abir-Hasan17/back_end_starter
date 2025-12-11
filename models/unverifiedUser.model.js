import mongoose from 'mongoose';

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

unverifiedUserSchema.index({ tokenExpires: 1 }, { expireAfterSeconds: 0 });

const UnverifiedUser = mongoose.model('UnverifiedUser', unverifiedUserSchema);

export default UnverifiedUser;
