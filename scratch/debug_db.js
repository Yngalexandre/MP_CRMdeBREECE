const mongoose = require('mongoose');
require('dotenv').config({path: './config/.env'});

const checkDB = async () => {
    try {
        const uri = "mongodb+srv://" + process.env.DB_user_mdp + "@cluster0.d1ryelx.mongodb.net/";
        await mongoose.connect(uri);
        console.log("Connecté à MongoDB Atlas");

        const User = mongoose.model('user', new mongoose.Schema({}, { strict: false }));
        const Contact = mongoose.model('contact', new mongoose.Schema({}, { strict: false }));

        const userCount = await User.countDocuments();
        const contactCount = await Contact.countDocuments();

        console.log(`Nombre d'utilisateurs : ${userCount}`);
        console.log(`Nombre de contacts : ${contactCount}`);

        const users = await User.find().limit(10);
        console.log("\nAperçu des utilisateurs :");
        users.forEach(u => {
            console.log(`- ID: ${u._id.toString()}, Email: ${u.email}, GoogleAuth: ${u.googleId ? 'OUI' : 'NON'}`);
        });

        const contacts = await Contact.find().limit(10);
        console.log("\nAperçu des contacts :");
        contacts.forEach(c => {
            console.log(`- ID: ${c._id.toString()}, userId (dans le doc): ${c.userId}, Nom: ${c.lastname}`);
        });

        process.exit();
    } catch (err) {
        console.error("Erreur debug DB :", err);
        process.exit(1);
    }
};

checkDB();
