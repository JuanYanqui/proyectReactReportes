import axios from 'axios';
import { PathService } from '../service/Path.Service';


export class InventarioConteoDetalleIntermediaws {

    constructor() {
        this.pathService = new PathService();
    }

    listarDetalleConteo(conteoId) {
        const asignacion = "INTERMEDIAWS_INV_LISTARDET";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                //const nuevaSerUrl = data.object.serCodigo.serUrl;
                const nuevaSerUrl = 'http://192.168.80.42:18080';
                const url = nuevaSerUrl + nuevaWsUrl;
                const requestData = {
                    object: JSON.stringify({
                        conteoId:conteoId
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
                        console.error('Error InventarioConteoDetalleIntermediaws metodo listarDetalleConteo', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoDetalleIntermediaws metodo listarDetalleConteo', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }

    actualizarCantidadPorConteoDet(conteoDet, cantidad) {
        const asignacion = "INTERMEDIAWS_INV_UPDATEDET";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                //const nuevaSerUrl = data.object.serCodigo.serUrl;
                const nuevaSerUrl = 'http://192.168.80.42:18080';
                const url = nuevaSerUrl + nuevaWsUrl;
                const requestData = {
                    object: JSON.stringify({
                       conteoDet:conteoDet,
                       cantidad:cantidad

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
                        console.error('Error InventarioConteoDetalleIntermediaws metodo actualizarCantidadPorConteoDet', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoDetalleIntermediaws metodo actualizarCantidadPorConteoDet', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }
}