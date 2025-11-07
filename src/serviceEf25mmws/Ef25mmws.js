import { PathService } from "../service/Path.Service";
import axios from "axios";


export class Ef25mmws {

    constructor() {
        this.pathService = new PathService();
    }

    consulta(conteoId) {
        const asignacion = "EF25MM_SAPINV_CONSULTA";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = "/intermediaws/ws/inventarioconteodetalle/listaStockSap";
                const nuevaSerUrl = "http://localhost:8080";
                //const nuevaSerUrl = data.object.serCodigo.serUrl;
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
                        console.error('Error Ef25mmws metodo consulta', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                    });
            })
            .catch((error) => {
                console.error('Error Ef25mmws metodo consulta', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
            });
    }

    /*consulta(centros, materiales) {
        const asignacion = "EF25MM_SAPINV_CONSULTA";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                const nuevaSerUrl = "https://wsback.gerardoortiz.com:8443";
                const url = nuevaSerUrl + nuevaWsUrl;
                
                // Construir el objeto de datos que se enviará en la solicitud POST
                const requestData = {
                    centros: centros,
                    materiales: materiales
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
                        console.error('Error Ef25mmws metodo consulta', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                    });
            })
            .catch((error) => {
                console.error('Error Ef25mmws metodo consulta', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
            });
    }*/
}