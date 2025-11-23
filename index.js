const express = require('express');
const mongoRoutes = require('./routes/mongoRoutes');
const mysqlRoutes = require('./routes/mysqlRoutes');


const { somme: somme1, produit: produit1 } = require('./modules/math1');
const { somme: somme2, produit: produit2 } = require('./modules/math2');
const math3 = require('./modules/math3');

const app = express();
app.use(express.json());

// Routes MongoDB et MySQL
app.use('/mongo', mongoRoutes);
app.use('/mysql', mysqlRoutes);

// Tests des modules
console.log("Math1:", somme1(2, 5), produit1(2, 5));
console.log("Math2:", somme2(2, 5), produit2(2, 5));
console.log("Math3:", math3.somme(2, 5), math3.produit(2, 5));

app.get('/test-modules', (req, res) => {
  res.json({
    math1: { somme: somme1(2, 5), produit: produit1(2, 5) },
    math2: { somme: somme2(2, 5), produit: produit2(2, 5) },
    math3: { somme: math3.somme(2, 5), produit: math3.produit(2, 5) }
  });
});

app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
});
