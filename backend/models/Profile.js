import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  username: {
    type: String,
    unique: true,
    sparse: true
  },
  displayName: String,
  desc: String,
  picture: String,
  links: [{
    title: String,
    url: String
  }]
});

export default mongoose.model('Profile', profileSchema);