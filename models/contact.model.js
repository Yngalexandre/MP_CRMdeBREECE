const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true
        },
        lastname: {
            type: String,
            required: true,
            trim: true,
        },
        firstname: {
            type: String,
            required: true,
            trim: true,
        },
        picture: {
            type: String,
            default: "./uploads/profil/random-user.png"
        },
        meetDate: {
            type: Date,
        },
        meetLocation: {
            type: String,
            trim: true,
        },
        email: {
            type: String,
            lowercase: true,
            trim: true,
        },
        phone: {
            type: String,
            trim: true,
        },
        company: {
            type: String,
            trim: true,
        },
        jobTitle: {
            type: String,
            trim: true,
        },
        socialLink: {
            type: String,
            trim: true,
        },
        category: {
            type: String,
            enum: ['Pro', 'Perso', 'Réseau'],
            default: 'Réseau'
        },
        notes: {
            type: String,
            maxlength: 1024,
        },
        status: {
            type: String,
            enum: ['actif', 'inactif', 'à recontacter'],
            default: 'actif'
        }
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('contact', contactSchema);
