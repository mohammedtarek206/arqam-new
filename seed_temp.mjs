import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const MONGODB_URI = 'mongodb+srv://mt7592546_db_user:a2QebVSgAOCpcqlp@arqam-it.ke1yjzy.mongodb.net/it_spark?appName=arqam-it';

async function seed() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('Connected!');

        const UserSchema = new mongoose.Schema({
            name: String, email: String, password: String, role: String,
            status: { type: String, default: 'active' }
        }, { timestamps: true });

        const User = mongoose.model('User', UserSchema);

        const existing = await User.findOne({ email: 'admin@arqamacademy.com' });
        if (!existing) {
            const hashedPassword = await bcrypt.hash('admin_arqam_123', 10);
            await User.create({
                name: 'Admin Arqam',
                email: 'admin@arqamacademy.com',
                password: hashedPassword,
                role: 'admin',
                status: 'active'
            });
            console.log('✅ Admin Arqam Academy inserted into MongoDB!');
        } else {
            console.log('✅ Admin Arqam Academy already exists.');
        }

        await mongoose.disconnect();
        console.log('Disconnected.');
    } catch (error) {
        console.error('Error:', error);
    }
}
seed();
