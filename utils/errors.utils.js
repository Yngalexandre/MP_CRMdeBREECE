// Gestion des erreurs pour le signup
module.exports.signUpErrors = (err) => {
    let errors = { pseudo: '', email: '', password: '' };

    if (err.message.includes('pseudo'))
        errors.pseudo = 'Pseudo incorrect ou déjà pris';

    if (err.message.includes('email'))
        errors.email = 'Email incorrect ou déjà pris';

    if (err.message.includes('password'))
        errors.password = 'Le mot de passe doit faire au moins 6 caractères';

    if (err.code === 11000 && Object.keys(err.keyValue)[0].includes('pseudo')) // Erreur de doublon pour les champs uniques (comme email ou pseudo)  11000 = code d'erreur MongoDB pour les doublons
        errors.pseudo = 'Pseudo déjà enregistré';
    if (err.code === 11000 && Object.keys(err.keyValue)[0].includes('email')) // Erreur de doublon pour les champs uniques (comme email ou pseudo)  11000 = code d'erreur MongoDB pour les doublons
        errors.email = 'Email déjà enregistré';

    return errors;
}

// Gestion des erreurs pour le signin
module.exports.signInErrors = (err) => {
    let errors = { email: '', password: '' }

    if (err.message.includes('email')) // vérifie dans postman quand dans le terminal err -> message -> email alors ...
        errors.email = 'Email incorrect';

    if (err.message.includes('password'))
        errors.password = 'Mot de passe incorrect';

    return errors;
}       