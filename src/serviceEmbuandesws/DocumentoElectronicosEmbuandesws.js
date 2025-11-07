import { PathService } from "../service/Path.Service";
import axios from "axios";

export class  DocumentoElectronicosEmbuandesws{

    constructor() {
        this.pathService = new PathService();
    }

    listarDocumentosElectronicosRecibidosEmbu(empresa, fechaIni,fechaFin, usuario,seriesGo,aniosAnteriores,tipoDoc,estado,filtro) {
        const ws_nombre = "EMBUANDESWS_DOCELEC_LISTAR";
        return this.pathService.getUrl(ws_nombre)
          .then((data) => {
            const nuevaWsUrl = data.object.wsUrl;
            //const nuevaWsUrl = "/embuandesws/ws/docselectronicos/listarDocumentosElectronicosRecibidos";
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
    }