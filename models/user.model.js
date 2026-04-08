const mongoose = require('mongoose');
const {isEmail} = require('validator');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    pseudo: {                 
        type: String,
        required: true,
        minlength: 3,
        maxlength: 50,
        unique: true,
        trim: true,
    },             
    email: {
        type: String,
        required: true,
        unique: true,
        validate: [isEmail],
        lowercase: true,
        trim: true,
    },                          
    password: {
        type: String,
        minlength: 6,
        maxlength: 1024, 
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true,
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date,
    picture: {
        type: String,   
        default: './uploads/profil/random-user.png',
    }
},
{
  timestamps: true,
})

// Pre-save password hashing
userSchema.pre("save", async function(next) {
    if (!this.isModified("password") || !this.password) return next();
    const salt = await bcrypt.genSalt();
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Static login method
userSchema.statics.login = async function(email, password) {
    const user = await this.findOne({ email });
    if (user) {    
        const auth = await bcrypt.compare(password, user.password);
        if (auth) {
            return user;
        }
        throw Error('Mot de passe incorrect');
    }       
    throw Error('Email incorrect');
}; 

const UserModel = mongoose.model('user', userSchema);
module.exports = UserModel;