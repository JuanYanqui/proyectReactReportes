import { PathService } from "../service/Path.Service";
import axios from "axios";

export class ReporteVentasCoralesIntermediaws {

    constructor() {
        this.pathService = new PathService();
    }

    centrologistico(sucursal, sociedad, centro, nombreCentro, tipoCentro) {
        const ws_nombre = "INTERMEDIAWS_LISTAR_CENTRO";
        return this.pathService.getUrl(ws_nombre)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                //const nuevaSerUrl = "http://192.168.56.167:8080";
                const nuevaSerUrl = data.object.serCodigo.serUrl;
                const url = nuevaSerUrl + nuevaWsUrl;
                //console.log(url);
                const requestData = {
                    object: JSON.stringify({
                        sucursal: sucursal,
                        sociedad: sociedad,
                        centro: centro,
                        nombreCentro: nombreCentro,
                        tipoCentro: tipoCentro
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
                        console.error('Error ReporteVentasCoralesIntermediaws metodo centrologistico', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                    });
            })
            .catch((error) => {
                console.error('Error ReporteVentasCoralesIntermediaws metodo centrologistico', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
            });
    }

    listarCentroLogisticoAlmacen(sucursal, sociedad, centro, nombreCentro, tipoCentro) {
        const ws_nombre = "INTERMEDIAWS_LISTAR_CENTRO_ALMACEN";
        return this.pathService.getUrl(ws_nombre)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                //const nuevaSerUrl = "http://192.168.56.167:8080";
                //const nuevaSerUrl = data.object.serCodigo.serUrl;
                const nuevaSerUrl = 'http://192.168.80.42:18080';
                const url = nuevaSerUrl + nuevaWsUrl;
                //console.log(url);
                const requestData = {
                    object: JSON.stringify({
                        sucursal: sucursal,
                        sociedad: sociedad,
                        centro: centro,
                        nombreCentro: nombreCentro,
                        tipoCentro: tipoCentro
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
                        console.error('Error ReporteVentasCoralesIntermediaws metodo centrologistico', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                    });
            })
            .catch((error) => {
                console.error('Error ReporteVentasCoralesIntermediaws metodo centrologistico', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
            });
    }


    centrologistico2(sucursal, sociedad, centro, almacen ,bodega,nombrealmacen, nombreCentro, tipoCentro, habilitaventra) {
        const ws_nombre = "INTERMEDIAWS_LISTAR_CENTRO_ALMACEN_V2";
        return this.pathService.getUrl(ws_nombre)
            .then((data) => {
                const nuevaWsUrl = data.object.wsUrl;
                const nuevaSerUrl = "http://192.168.56.167:8080";
                //const nuevaSerUrl = data.object.serCodigo.serUrl;
                const url = nuevaSerUrl + nuevaWsUrl;
                //console.log(url);
                const requestData = {
                    object: JSON.stringify({
                        sucursal: sucursal,
                        sociedad: sociedad,
                        centro: centro,
                        almacen:almacen,
                        bodega:bodega,
                        nombreAlmacen:nombrealmacen,
                        nombreCentro: nombreCentro,
                        tipoCentro: tipoCentro,
                        habilitaVenta:habilitaventra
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
                        console.error('Error ReporteVentasCoralesIntermediaws metodo centrologistico', error);
                        window.alert('Ocurrió un error: ' + error.message);
                        return null;
                    });
            })
            .catch((error) => {
                console.error('Error ReporteVentasCoralesIntermediaws metodo centrologistico', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
            });
    }

    loadVentas(numCaja, fechaInicio, fechaFin, serverseleccionado, tipocentro, currentPage, rowsPerPage) {
        const ws_nombre = "INTERMEDIAWS_LISTAR_CENTRO";
        return this.pathService.getUrl(ws_nombre)
            .then((data) => {
                const nuevaWsUrl = "/retailws/ws/vouchers/loadVentas";
                const nuevaSerUrl = serverseleccionado;
                const url = nuevaSerUrl + nuevaWsUrl;
                //console.log(url);
    
                numCaja = numCaja;
                fechaInicio = fechaInicio;
                fechaFin = fechaFin;
                tipocentro = tipocentro;
    
                const paginationInfo = {
                    count: false,
                    pagesize: rowsPerPage,
                    first: currentPage * rowsPerPage,
                    sortBy: {},
                    filterBy: {}
                };
    
                const requestData = {
                    object: JSON.stringify({
                        numCaja: numCaja,
                        fechaInicio: fechaInicio,
                        fechaFin: fechaFin,
                        tipocentro: tipocentro,
                        lazyInfo: JSON.stringify(paginationInfo)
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
                        return response.data ? JSON.parse(response.data.object) : null;
                    })
                    .catch((error) => {;
                        return null;
                    });
            })
            .catch((error) => {
                return null;
            });
    }

    loadVentasSinPaginacion(numCaja, fechaInicio, fechaFin, serverseleccionado, tipocentro) {
        const ws_nombre = "INTERMEDIAWS_LISTAR_CENTRO";
        return this.pathService.getUrl(ws_nombre)
            .then((data) => {
                const nuevaWsUrl = "/retailws/ws/vouchers/loadVentasSinPaginacion";
                const nuevaSerUrl = serverseleccionado;
                const url = nuevaSerUrl + nuevaWsUrl;
                console.log(url);
    
                numCaja = numCaja;
                fechaInicio = fechaInicio;
                fechaFin = fechaFin;
                tipocentro = tipocentro;
                const requestData = {
                    object: JSON.stringify({
                        numCaja: numCaja,
                        fechaInicio: fechaInicio,
                        fechaFin: fechaFin,
                        tipocentro: tipocentro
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
                        return response.data ? JSON.parse(response.data.object) : null;
                    })
                    .catch((error) => {;
                        return null;
                    });
            })
            .catch((error) => {
                return null;
            });
    }
    
    loadVentasPaginacion(numCaja, fechaInicio, fechaFin, serverseleccionado, tipocentro) {
        const ws_nombre = "INTERMEDIAWS_LISTAR_CENTRO";
        return this.pathService.getUrl(ws_nombre)
            .then((data) => {
                const nuevaWsUrl = "/retailws/ws/vouchers/loadVentas";
                const nuevaSerUrl = serverseleccionado;
                const url = nuevaSerUrl + nuevaWsUrl;
    
                numCaja = numCaja;
                fechaInicio = fechaInicio;
                fechaFin = fechaFin;
                tipocentro = tipocentro;
    
                const paginationInfo = {
                    count: true,
                    sortBy: {},
                    filterBy: {}
                };
                //console.log(url);
    
                const requestData = {
                    object: JSON.stringify({
                        numCaja: numCaja,
                        fechaInicio: fechaInicio,
                        fechaFin: fechaFin,
                        tipocentro: tipocentro,
                        lazyInfo: JSON.stringify(paginationInfo)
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
                        return response.data ? JSON.parse(response.data.object) : null;
                    })
                    .catch((error) => {
                        return null;
                    });
            })
            .catch((error) => {
                return null;
            });
    }
    
}