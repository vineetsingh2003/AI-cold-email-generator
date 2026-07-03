const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const UserSchema = new mongoose.Schema({
    email: String,
    otp: String,
});
const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function main() {
    try {
        const uri = process.env.MONGODB_URI;
        await mongoose.connect(uri);
        const user = await User.findOne({ email: 'test-bot@example.com' });
        if (user) {
            console.log(user.otp);
        } else {
            console.log("NOT_FOUND");
        }
    } catch (e) {
        console.error(e);
    } finally {
        await mongoose.disconnect();
    }
}
main();
