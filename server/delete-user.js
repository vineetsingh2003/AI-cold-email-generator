const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const UserSchema = new mongoose.Schema({
    email: String,
});
const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function main() {
    try {
        const uri = process.env.MONGODB_URI;
        await mongoose.connect(uri);
        await User.deleteMany({ email: 'test-bot@example.com' });
        console.log("DELETED");
    } catch (e) {
        console.error(e);
    } finally {
        await mongoose.disconnect();
    }
}
main();
