import axios from 'axios';
import { PathService } from '../service/Path.Service';


export class InventarioConteoResumenIntermediaws {

    constructor() {
        this.pathService = new PathService();
    }

    invConteResumenSave(centro, sociedad, almacen,fechaInicio, fechaFin) {
        const asignacion = "INTERMEDIAWS_INV_SAVERESUMEN";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
               // const nuevaSerUrl = data.object.serCodigo.serUrl;
               const nuevaSerUrl = 'http://192.168.80.42:18080';
                const url = nuevaSerUrl + nuevaWsUrl;
                const requestData = {
                    object: JSON.stringify({
                        centro:centro,
                        sociedad:sociedad,
                        almacen:almacen,
                        fechaInicio:fechaInicio,
                        fechaFin:fechaFin
                    }),
                    rowCount: 0,
                };

                return axios
                    .post(url, requestData, {
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    })
                    .then((response) => {
                        const objectData = JSON.parse(response.data.object);
                        return response;
                    })
                    .catch((error) => {
                        console.error('Error InventarioConteoResumenIntermediaws metodo invConteResumenSave', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoResumenIntermediaws metodo invConteResumenSave', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }
    invConteResumenList(centro, sociedad,almacen) {
        const asignacion = "INTERMEDIAWS_INV_LISTRESUMEN";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                const nuevaSerUrl = 'http://192.168.80.42:18080';
                const url = nuevaSerUrl + nuevaWsUrl;
                const requestData = {
                    object: JSON.stringify({
                        centro: centro,
                        almacen: almacen,
                        sociedad:sociedad
                    }),
                    rowCount: 0,
                };

                return axios
                    .post(url, requestData, {
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    })
                    .then((response) => {
                        const objectData = JSON.parse(response.data.object);
                        return response;
                    })
                    .catch((error) => {
                        console.error('Error InventarioConteoResumenIntermediaws metodo invConteResumenList', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoResumenIntermediaws metodo invConteResumenList', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }

    invConteResumenListConteo(conteo,centro, sociedad, almacen,fechaInicio, fechaFin) {
        const asignacion = "INTERMEDIAWS_INV_LISTRESUMEN_CONTEO";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                const nuevaSerUrl = 'http://192.168.80.42:18080';
                const url = nuevaSerUrl + nuevaWsUrl;
                const requestData = {
                    object: JSON.stringify({
                        conteo:conteo,
                        centro:centro,
                        sociedad:sociedad,
                        almacen:almacen,
                        fechaInicio:fechaInicio,
                        fechaFin:fechaFin
                    }),
                    rowCount: 0,
                };

                return axios
                    .post(url, requestData, {
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    })
                    .then((response) => {
                        const objectData = JSON.parse(response.data.object);
                        return response;
                    })
                    .catch((error) => {
                        console.error('Error InventarioConteoResumenIntermediaws metodo invConteResumenListConteo', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoResumenIntermediaws metodo invConteResumenListConteo', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }

}