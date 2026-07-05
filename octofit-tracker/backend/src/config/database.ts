import mongoose from 'mongoose';

const connectToDatabase = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';
  await mongoose.connect(uri);
};

export default connectToDatabase;
