import { PathService } from "../service/Path.Service";
import axios from "axios";

export class VentasTargetasPosws {

  constructor() {
    this.pathService = new PathService();
  }

  ventasTargetas(sociedad, centro, fechaini, fechafin, ptoemi) {
    let ws_nombre = "";
    if (sociedad === '1009') {
      ws_nombre = "ECUARETAILWS_VENTAS_TARJETAS";
    } else {
      ws_nombre = "POSWS_VOUCHERS_DATOSCENTRO";
    }
    return this.pathService.getUrl(ws_nombre)
      .then((data) => {
        const nuevaWsUrl = data.object.wsUrl;
        //const nuevaSerUrl = "http://192.168.56.103:8080";
        const nuevaSerUrl = data.object.serCodigo.serUrl;
        const url = nuevaSerUrl + nuevaWsUrl;
        const requestData = {
          object: JSON.stringify({
            sociedad: sociedad,
            centro: centro,
            fechaini: fechaini,
            fechafin: fechafin,
            ptoemi: ptoemi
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
            if (response.data.status === 1) {
              const objectData = JSON.parse(response.data.object);
              return objectData;
            } else {
              console.error('Error VentasTargetasPosws metodo ventasTargetas', response.data.message);
              window.alert(response.data.message || "Error desconocido");
            }
          })
          .catch((error) => {
            console.error('Error VentasTargetasPosws metodo ventasTargetas', error);
            window.alert('Ocurrió un error: ' + error.message);
            return null;
          });
      })
      .catch((error) => {
        console.error('Error VentasTargetasPosws metodo ventasTargetas', error);
        window.alert('Ocurrió un error: ' + error.message);
        return null;
      });
  }

  generateVouchersReport(centro, sociedad) {


    //const nuevaSerUrl = data.object.serCodigo.serUrl;
    const nuevaSerUrl = "http://192.168.56.167:8080";
    const url = "http://localhost:8080/posws/ws/vouchers/generateVouchersReport";
    const requestData = {
      object: JSON.stringify({
        centro: centro,
        sociedad: sociedad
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
        console.error('Error EstadosCuentaIntermediaws metodo getPdfEf25Fi', error);
        window.alert('Ocurrió un error: ' + error.message);
        return null;
      });
  }
}