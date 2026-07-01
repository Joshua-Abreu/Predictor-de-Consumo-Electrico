export const calcularPrediccion = (fechas, consumos, modo) => {
    let resultado = {};

    const consumoMasReciente = consumos[11];

    switch (modo){
        case 'SMA':
            const ultimosTresMeses = consumos.slice(9, 12);
            const sumaTresMeses = ultimosTresMeses.reduce((acc, val) => acc + val, 0);
            const promedioSMA = sumaTresMeses / 3;
            
            let tendenciaSMA = 'Estable';
            if(consumoMasReciente > promedioSMA){
                tendenciaSMA = 'Alcista';
            }else if(consumoMasReciente < promedioSMA){
                tendenciaSMA = 'Bajista';
            }
            resultado = {
                promedio: promedioSMA.toFixed(2),
                consumoSiguienteMes: promedioSMA.toFixed(2),
                tendencia: tendenciaSMA,
                mensaje: `La tendencia del consumo es ${tendenciaSMA.toLowerCase()}.` 
            };
            break;

            case 'Regresion':
                const n = consumos.length;            
                let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;

                for (let i = 0; i < n; i++) {
                    const x = i + 1; 
                    const y = consumos[i]; 
                    
                    sumX += x;
                    sumY += y;
                    sumXY += (x * y);
                    sumX2 += (x * x);
                }

                const m = (sumXY - ((sumX * sumY) / n)) / (sumX2 - (Math.pow(sumX, 2) / n));

                const promedioX = sumX / n;
                const promedioY = sumY / n;
                const b = promedioY - (m * promedioX);
                const prediccionMes13 = (m * 13) + b;

                let tendenciaRegresion = 'Estable';
                if (m > 0) {
                    tendenciaRegresion = 'Alcista';
                } else if (m < 0) {
                    tendenciaRegresion = 'Bajista';
                }

                resultado = {
                    pendiente: m.toFixed(4), 
                    consumoSiguienteMes: prediccionMes13.toFixed(2), 
                    tendencia: tendenciaRegresion,
                    mensaje: `La tendencia del consumo es ${tendenciaRegresion.toLowerCase()}.`
                };
                break;

            case 'Variacion':
                const mesAnterior = consumos[10];
                const mesActual = consumos[11];
                
                let variacionPorcentual = 0;
                if (mesAnterior !== 0) {
                    variacionPorcentual = ((mesActual - mesAnterior) / mesAnterior) * 100;
                }
                const prediccionMes13Var = mesActual * (1 + (variacionPorcentual / 100));

                let tendenciaVariacion = 'Estable';
                if(tendenciaVariacion > 0){
                    tendenciaVariacion = 'Alcista';
                } else if(variacionPorcentual < 0){
                    tendenciaVariacion = 'Bajista';
                }
                resultado = {
                    porcentaje: variacionPorcentual.toFixed(2),
                    consumoSiguienteMes: prediccionMes13Var.toFixed(2),
                    tendencia: tendenciaVariacion,
                    mensaje: `La tendencia del consumo es ${tendenciaVariacion.toLowerCase()}.`
                }
            break;
            
            case 'Tendencia':
                let subidas = 0;
                let bajadas = 0;

                for (let i = 1; i< consumos.length; i++){
                    if(consumos[i] > consumos[i - 1]){
                        subidas++;
                    } else if(consumos[i] < consumos[i -1]){
                        bajadas++;
                    }
                }
                let tendenciaDetectada = 'Estable';
                if (subidas > bajadas) {
                    tendenciaDetectada = 'Alcista';
                } else if (bajadas > subidas) {
                    tendenciaDetectada = 'Bajista';
                }

                const prediccionMes13Tendencia = consumos[11];

                resultado = {
                    subidas: subidas,
                    bajadas: bajadas,
                    consumoSiguienteMes: prediccionMes13Tendencia.toFixed(2),
                    tendencia: tendenciaDetectada,
                    mensaje: `La tendencia del consumo es ${tendenciaDetectada.toLowerCase()}.`
                };
                break;

            default:
                resultado = { mensaje: "Modo de predicción no reconocido" };
        }
        return resultado;
};