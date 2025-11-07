import { PathService } from "../service/Path.Service";
import axios from "axios";

export class  ProcesarListasMayorws{

    constructor() {
        this.pathService = new PathService();
    }

    listarProcesar(empresa, proveedor,responsable, estado,usuario,filusuario,currentPage, rowsPerPage) {
        const ws_nombre = "MAYORWS_LISTAS_PROCESAR";
        return this.pathService.getUrl(ws_nombre)
          .then((data) => {
            const nuevaWsUrl = data.object.wsUrl;
            //const nuevaWsUrl = "/mayorws/ws/portalprov/listarProcesar";
            //const nuevaSerUrl = "http://localhost:8080";
            const nuevaSerUrl = data.object.serCodigo.serUrl;
            const url = nuevaSerUrl + nuevaWsUrl;
            //console.log(url);
            const paginationInfo = {
                count: false,
                pagesize: rowsPerPage,
                first: currentPage * rowsPerPage,
                sortBy: {},
                filterBy: {}
            };

            const requestData = {
                object: JSON.stringify({
                    empresa: empresa,
                    proveedor: proveedor,
                    responsable: responsable,
                    estado:estado,
                    usuario:usuario,
                    filusuario:filusuario,
                    lazy: JSON.stringify(paginationInfo)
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
                //console.log("objeto",objectData)
                return objectData;
              })
              .catch((error) => {
                console.error('Error ProcesarListasMayorws metodo listarProcesar', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
              });
          })
          .catch((error) => {
            console.error('Error ProcesarListasMayorws metodo listarProcesar', error);
            window.alert('Ocurrió un error: ' + error.message);
            return null;
          });
      }

      listarProcesarPaginacion(empresa, proveedor,responsable, estado,usuario,filusuario,currentPage, rowsPerPage) {
        const ws_nombre = "MAYORWS_LISTAS_PROCESAR";
        return this.pathService.getUrl(ws_nombre)
          .then((data) => {
            const nuevaWsUrl = data.object.wsUrl;
            //const nuevaWsUrl = "/mayorws/ws/portalprov/listarProcesar";
            //const nuevaSerUrl = "http://localhost:8080";
            const nuevaSerUrl = data.object.serCodigo.serUrl;
            const url = nuevaSerUrl + nuevaWsUrl;
            //console.log(url);
            const paginationInfo = {
                count: true,
                sortBy: {},
                filterBy: {}
            };

            const requestData = {
                object: JSON.stringify({
                    empresa: empresa,
                    proveedor: proveedor,
                    responsable: responsable,
                    estado:estado,
                    usuario:usuario,
                    filusuario:filusuario,
                    lazy: JSON.stringify(paginationInfo)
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
                //console.log("objeto",objectData)
                return objectData;
              })
              .catch((error) => {
                console.error('Error ProcesarListasMayorws metodo listarProcesar', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
              });
          })
          .catch((error) => {
            console.error('Error ProcesarListasMayorws metodo listarProcesar', error);
            window.alert('Ocurrió un error: ' + error.message);
            return null;
          });
      }


      getPdfProcesarListas(cab) {
        const ws_nombre = "MAYORWS_PDF_LISTAS_PROCESAR";
        return this.pathService.getUrl(ws_nombre)
          .then((data) => {
            const nuevaWsUrl = data.object.wsUrl;
            //const nuevaWsUrl = "/mayorws/ws/portalprov/getPdfProcesarListas";
            //const nuevaSerUrl = "http://localhost:8080";
            const nuevaSerUrl = data.object.serCodigo.serUrl;
            const url = nuevaSerUrl + nuevaWsUrl;
            //console.log(url);
            const requestData = {
                object: JSON.stringify({
                    cab: cab,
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
                //console.log("objeto",objectData)
                return objectData;
              })
              .catch((error) => {
                console.error('Error ProcesarListasMayorws metodo getPdfProcesarListas', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
              });
          })
          .catch((error) => {
            console.error('Error ProcesarListasMayorws metodo getPdfProcesarListas', error);
            window.alert('Ocurrió un error: ' + error.message);
            return null;
          });
      }
    
}