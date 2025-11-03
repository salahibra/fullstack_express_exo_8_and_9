require('dotenv').config({path: './.env'});
const express = require('express');
const path = require('path');
const expressLayouts = require("express-ejs-layouts");




const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'));


app.use(expressLayouts);
app.set('layout', "../views/layouts/layout");



app.get('/user/:id_user',(req, res) => {
    const userId = req.params.id_user;
    res.render('pages/show_route_params', {user_id: userId});
});
app.get('/', (req, res) => {
    const query = req.query;
    res.render('pages/show_get_params', {query}); 
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

