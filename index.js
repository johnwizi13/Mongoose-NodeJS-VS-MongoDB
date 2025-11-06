// Importer les modules requis
require('dotenv').config();
const mongoose = require('mongoose');

// Se connecter à la base de données MongoDB en utilisant la variable d'environnement
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Définir le schéma Person avec les champs requis et les validations
const personSchema = new mongoose.Schema({
  // Champ nom : chaîne de caractères obligatoire
  name: {
    type: String,
    required: true
  },
  // Champ âge : nombre facultatif
  age: {
    type: Number
  },
  // Champ aliments préférés : tableau de chaînes de caractères
  favoriteFoods: {
    type: [String],
    default: []
  }
});

// Créer le modèle Person à partir du schéma
const Person = mongoose.model('Person', personSchema);

// 1. Créer et enregistrer un seul enregistrement
function createAndSavePerson(done) {
  // Créer une nouvelle instance de personne avec des données d'exemple
  const person = new Person({
    name: 'John Doe',
    age: 30,
    favoriteFoods: ['pizza', 'pasta']
  });

  // Enregistrer la personne dans la base de données
  person.save(function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

// 2. Créer plusieurs enregistrements en utilisant Model.create()
function createMultiplePeople(arrayOfPeople, done) {
  // Créer plusieurs personnes à la fois et enregistrer dans la base de données
  Person.create(arrayOfPeople, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

// 3. Trouver toutes les personnes avec un nom donné
function findPeopleByName(name, done) {
  // Rechercher dans la base de données toutes les personnes correspondant au nom
  Person.find({ name: name }, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

// 4. Trouver une seule personne avec un aliment donné dans ses favoris
function findOneByFood(food, done) {
  // Rechercher une seule personne dont les aliments préférés incluent l'aliment spécifié
  Person.findOne({ favoriteFoods: food }, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

// 5. Trouver une personne par son _id
function findPersonById(personId, done) {
  // Rechercher une seule personne par son _id unique MongoDB
  Person.findById(personId, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

// 6. Trouver, modifier et enregistrer une personne
function findEditThenSave(personId, done) {
  // D'abord, trouver la personne par son _id
  Person.findById(personId, function(err, person) {
    if (err) return done(err);

    // Ajouter un hamburger à ses aliments préférés
    person.favoriteFoods.push('hamburger');

    // Marquer le tableau favoriteFoods comme modifié (requis pour les types mixtes)
    person.markModified('favoriteFoods');

    // Enregistrer la personne mise à jour
    person.save(function(err, data) {
      if (err) return done(err);
      done(null, data);
    });
  });
}

// 7. Trouver une personne par son nom et mettre à jour son âge
function findAndUpdate(personName, done) {
  // Trouver une personne par son nom et mettre à jour son âge à 20
  // Passer { new: true } pour retourner le document mis à jour
  Person.findOneAndUpdate(
    { name: personName },
    { age: 20 },
    { new: true },
    function(err, data) {
      if (err) return done(err);
      done(null, data);
    }
  );
}

// 8. Supprimer une personne par son _id
function removeById(personId, done) {
  // Supprimer une personne de la base de données par son _id
  Person.findByIdAndRemove(personId, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

// 9. Supprimer toutes les personnes avec un nom spécifique
function removeManyByName(name, done) {
  // Supprimer de la base de données toutes les personnes correspondant au nom donné
  Person.remove({ name: name }, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
}

// 10. Enchaîner les aides de requête de recherche pour affiner les résultats
function queryChain(done) {
  // Trouver les personnes qui aiment les burritos, les trier par nom, limiter à 2 et masquer l'âge
  Person.find({ favoriteFoods: 'burritos' })
    .sort({ name: 1 })
    .limit(2)
    .select('-age')
    .exec(function(err, data) {
      if (err) return done(err);
      done(null, data);
    });
}

// Exporter toutes les fonctions pour utilisation externe
exports.createAndSavePerson = createAndSavePerson;
exports.createMultiplePeople = createMultiplePeople;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.removeById = removeById;
exports.removeManyByName = removeManyByName;
exports.queryChain = queryChain;
