import express from 'express';
import {engine} from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';

import indexRoutes from './routes/indexRoutes.js'
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//render engine
app.engine("hbs", engine({
    extname: '.hbs',
    defaultLayout: 'main', 
    layoutsDir: path.join(__dirname, 'views', 'layouts')
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({extend: true}));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

//rutas
app.use('/', indexRoutes);

app.listen(8080, () => {
    console.log("Servidor corriendo en http://localhost:8080");
});