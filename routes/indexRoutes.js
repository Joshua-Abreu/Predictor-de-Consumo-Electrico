import {Router} from 'express';
import { calcularPrediccion } from '../services/predictor.js';

const router = Router();

router.get('/', (req,res) => {
    const filas = [1, 2, 3, 4, 5, 6, 7, 8, 9,10, 11, 12];

    res.render('home', {
        title: 'Predictor de Consumo Eléctrico',
        filas: filas
    });
});
router.post('/calcular', (req,res)=> {
    const {fechas, consumos, modoPrediccion} = req.body;
    const filas = [1, 2, 3, 4, 5, 6, 7, 8, 9,10, 11, 12];

    if(!fechas || !consumos || fechas.length !== 12 || consumos.length !== 12){
        return res.render('home', {
            title: 'Predictor de Consumo Eléctrico',
            filas: filas,
            error: "Por favor, complete todos los campos de fechas y consumos."
        });
    }

    const consumosNumericos = [];
    for (let i = 0; i < 12; i++){
        if(!fechas[i] || !consumos[i]){
            return res.render('home', {
                title: 'Predictor de Consumo Eléctrico',
                filas: filas,
                error: "Todos los campos de fechas y valores deben estar completos."
            });
        }
        consumosNumericos.push(parseFloat(consumos[i]));
    }

    const resultadoPrediccion = calcularPrediccion(fechas, consumosNumericos, modoPrediccion);
    res.render('result', {
        title: 'Resultado de la Predicción',
        modo: modoPrediccion,
        datos: resultadoPrediccion
    });
});
export default router;