import mongoose from 'mongoose';
import UserSchema from '../../schemas/mongoDBSchema';

const User = mongoose.models.User || mongoose.model('User', UserSchema);

export default User;