const mongoose = require("mongoose");

mongoose
  .connect(
    // on veut pas que id et mdp transite alors variable d'environnement
    "mongodb+srv://" + process.env.DB_user_mdp + "@cluster0.d1ryelx.mongodb.net/",
  )

  .then(() =>
    // alors ...
    console.log("MongoDB connected successfully"))
  .catch((err) =>
    // sinon on catch le parametre erreur
    console.error("MongoDB connection error:", err));
