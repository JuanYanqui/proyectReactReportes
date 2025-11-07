import { PathService } from "../service/Path.Service";
import axios from "axios";

export class  DocumentoElectronicosJavaws{

    constructor() {
        this.pathService = new PathService();
    }
      listarEmpresas(dbconexion) {
        const ws_nombre = "JAVAWS_LISTAR_EMPRESAS";
        return this.pathService.getUrl(ws_nombre)
          .then((data) => {
            const nuevaWsUrl = data.object.wsUrl;
            //const nuevaWsUrl = "/javaws/ws/empresa/listarEmpresas";
            //const nuevaSerUrl = "http://localhost:8080";
            const nuevaSerUrl = data.object.serCodigo.serUrl;
            const url = nuevaSerUrl + nuevaWsUrl;
            const requestData = {
                object: JSON.stringify({
                    dbconexion:dbconexion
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
                console.error('Error DocumentoElectronicosMayorws metodo listarEmpresas', error);
                window.alert('Ocurrió un error: ' + error.message);
                return null;
              });
          })
          .catch((error) => {
            console.error('Error DocumentoElectronicosMayorws metodo listarEmpresas', error);
            window.alert('Ocurrió un error: ' + error.message);
            return null;
          });
      }

}