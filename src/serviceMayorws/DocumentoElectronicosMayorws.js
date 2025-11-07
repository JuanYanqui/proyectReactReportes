import { PathService } from "../service/Path.Service";
import axios from "axios";

export class  DocumentoElectronicosMayorws{

    constructor() {
        this.pathService = new PathService();
    }

    listarDocumentosElectronicosRecibidos(empresa, fechaIni,fechaFin, usuario,seriesGo,aniosAnteriores,tipoDoc,estado,filtro) {
        const ws_nombre = "MAYORWS_LISTAR_DOCUMENTOS_ELECTRONICOS_RECIBIDOS";
        return this.pathService.getUrl(ws_nombre)
          .then((data) => {
            const nuevaWsUrl = data.object.wsUrl;
            //const nuevaWsUrl = "/mayorws/ws/docselectronicos/listarDocumentosElectronicosRecibidos";
            //const nuevaSerUrl = "http://localhost:8080";
            const nuevaSerUrl = data.object.serCodigo.serUrl;
            const url = nuevaSerUrl + nuevaWsUrl;
            //console.log(url);
            const requestData = {
                object: JSON.stringify({
                    empresa: empresa,
                    fechaIni: fechaIni,
                    fechaFin: fechaFin,
                    usuario:usuario,
                    seriesGo:seriesGo,
                    aniosAnteriores:aniosAnteriores,
                    tipoDoc:tipoDoc,
                    estado:estado,
                    filtro:filtro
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
                console.error('Error DocumentoElectronicosMayorws metodo listarDocumentosElectronicosRecibidos', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
              });
          })
          .catch((error) => {
            console.error('Error DocumentoElectronicosMayorws metodo listarDocumentosElectronicosRecibidos', error);
            window.alert('Ocurrió un error: ' + error.message);
            return null;
          });
      }

      getRideDocumentoElectronicoRecibido(clave) {
        const ws_nombre = "MAYORWS_GETRIDE_DOCUMENTOS_ELECTRONICOS_RECIBIDOS";
        return this.pathService.getUrl(ws_nombre)
          .then((data) => {
            const nuevaWsUrl = data.object.wsUrl;
            //const nuevaWsUrl = "/mayorws/ws/docselectronicos/getRideDocumentoElectronicoRecibido";
            //const nuevaSerUrl = "http://localhost:8080";
            const nuevaSerUrl = data.object.serCodigo.serUrl;
            const url = nuevaSerUrl + nuevaWsUrl;
            const requestData = {
                object: JSON.stringify({
                    clave:clave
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
                console.error('Error DocumentoElectronicosMayorws metodo getRide', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
              });
          })
          .catch((error) => {
            console.error('Error DocumentoElectronicosMayorws metodo getRide', error);
            window.alert('Ocurrió un error: ' + error.message);
            return null;
          });
      }

      getXml(clave) {
        const ws_nombre = "MAYORWS_DOCELEC_XML";
        return this.pathService.getUrl(ws_nombre)
          .then((data) => {
            const nuevaWsUrl = data.object.wsUrl;
            //const nuevaWsUrl = "/mayorws/ws/docselectronicos/listarEmpresas";
            //const nuevaSerUrl = "http://localhost:8080";
            const nuevaSerUrl = data.object.serCodigo.serUrl;
            const url = nuevaSerUrl + nuevaWsUrl;
            //console.log(url);
            const requestData = {
                object: JSON.stringify({
                    clave:clave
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
                //console.log(objectData);
                return objectData;
              
              })
              .catch((error) => {
                console.error('Error DocumentoElectronicosMayorws metodo getXml', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
              });
          })
          .catch((error) => {
            console.error('Error DocumentoElectronicosMayorws metodo getXml', error);
            window.alert('Ocurrió un error: ' + error.message);
            return null;
          });
      }

    
}