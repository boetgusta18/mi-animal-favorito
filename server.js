const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index');
});

app.post('/enviar', (req, res) => {
    const animal = req.body.animal.trim();
    console.log('Animal recibido:', animal);  // Interceptado en consola
    res.render('resultado', { animal: animal });
});

app.listen(3000, () => {
    console.log('Servidor funcionando en http://localhost:3000');
});