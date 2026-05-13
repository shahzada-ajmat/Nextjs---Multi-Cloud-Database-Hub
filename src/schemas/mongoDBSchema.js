import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { 
    type: Number, 
    required: true 
  }
}, { 
  timestamps: true,
  collection: 'nextTableOn' // Swapped back to nextTableOn
});

export default UserSchema;