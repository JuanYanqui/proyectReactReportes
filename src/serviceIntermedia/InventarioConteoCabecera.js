import axios from 'axios';
import { PathService } from '../service/Path.Service';


export class InventarioConteoCabeceraIntermediaws {

    constructor() {
        this.pathService = new PathService();
    }

    invConteCabListar(centro, usuario,conteo, sociedad, fechaInicio, fechaFin,estados) {
        const asignacion = "INTERMEDIAWS_INV_LISTARCAB";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                const nuevaSerUrl = data.object.serCodigo.serUrl;
                const url = nuevaSerUrl + nuevaWsUrl;
                const requestData = {
                    object: JSON.stringify({
                        centro: centro,
                        usuario: usuario,
                        conteo:conteo,
                        sociedad:sociedad,
                        fechaInicio:fechaInicio,
                        fechaFin:fechaFin,
                        estados:estados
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
                        console.error('Error InventarioConteoCabeceraIntermediaws metodo invConteCabListar', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoCabeceraIntermediaws metodo invConteCabListar', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }

    listarDetalleConteo(conteoId) {
        const asignacion = "INTERMEDIAWS_INV_LISTARDET";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                const nuevaSerUrl = data.object.serCodigo.serUrl;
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
                        console.error('Error InventarioConteoCabeceraIntermediaws metodo listarDetalleConteo', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoCabeceraIntermediaws metodo listarDetalleConteo', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }

    listarSociedadesUsuario(usuario) {
        const asignacion = "INTERMEDIA_SOCIEDADES_USUARIO";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                const nuevaSerUrl = data.object.serCodigo.serUrl;
                const url = nuevaSerUrl + nuevaWsUrl;
                const requestData = {
                    object: JSON.stringify({
                        usuario: usuario,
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
                        return objectData;
                    })
                    .catch((error) => {
                        console.error('Error InventarioConteoCabeceraIntermediaws metodo listarSociedadesUsuario', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoCabeceraIntermediaws metodo listarSociedadesUsuario', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }

    getSociedades(estado) {
        const asignacion = "INTERMEDIA_GET_SOCIEDADES";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                //const nuevaSerUrl = "http://192.168.56.105:8080";
                const nuevaWsUrl = data.object.wsUrl;
                //const nuevaWsUrl = "/intermediaws/ws/centroslogisticos/getSociedades";
                const nuevaSerUrl = data.object.serCodigo.serUrl;
                const url = nuevaSerUrl + nuevaWsUrl;
                const requestData = {
                    object: JSON.stringify({
                        estado: estado,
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
                        return objectData;
                    })
                    .catch((error) => {
                        console.error('Error InventarioConteoCabeceraIntermediaws metodo listarSociedadesUsuario', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoCabeceraIntermediaws metodo listarSociedadesUsuario', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }

    invConteCabSave(sucursal, empresa, centro, almacen, zona, mueble, referencia, observacion, usuario, estadoconteo) {
        const asignacion = "INTERMEDIAWS_INV_SAVECAB";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                const nuevaSerUrl = data.object.serCodigo.serUrl;
                const url = nuevaSerUrl + nuevaWsUrl;
                const requestData = {
                    object: JSON.stringify({
                        sucursal: sucursal,
                        empresa: empresa,
                        centro:centro,
                        almacen:almacen,
                        zona:zona,
                        mueble:mueble,
                        referencia:referencia,
                        observacion:observacion,
                        usuario:usuario,
                        estadoconteo:estadoconteo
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
                        console.error('Error InventarioConteoCabeceraIntermediaws metodo invConteCabSave', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoCabeceraIntermediaws metodo invConteCabSave', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }


    invConteUpdateEstado(conteoId, estadoConteo,usuariomodifica,fechamodifica) {
        const asignacion = "INTERMEDIAWS_INV_UPDATECAB";
        return this.pathService.getUrl(asignacion)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                const nuevaSerUrl = data.object.serCodigo.serUrl;
                const url = nuevaSerUrl + nuevaWsUrl;
                const requestData = {
                    object: JSON.stringify({
                        conteoId:conteoId,
                        estadoConteo:estadoConteo,
                        usuariomodifica:usuariomodifica,
                        fechamodifica:fechamodifica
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
                        console.error('Error InventarioConteoCabeceraIntermediaws metodo invConteUpdateEstado', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                      });
                  })
                  .catch((error) => {
                    console.error('Error InventarioConteoCabeceraIntermediaws metodo invConteUpdateEstado', error);
                    window.alert('Ocurrió un error: ' + error.message);
                    return null;
                  });
    }

}