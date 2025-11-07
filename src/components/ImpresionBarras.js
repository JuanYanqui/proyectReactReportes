
import React, { useState, useRef } from 'react';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import "../assets/theme/indigo/theme-light.css";
import ZebraBrowserPrintWrapper from 'zebra-browser-print-wrapper';
import * as Validacion from './Validacion'; 
const ImpresionBarras = () => {
    const [loading, setLoading] = useState(false);
    const [rInicio, setRInicio] = useState("");
    const [rFin, setRFin] = useState("");
    const toast = useRef(null);
    const browserPrint = new ZebraBrowserPrintWrapper();
    const isNumeric = (value) => !isNaN(value) && value !== "";

    //Mensajes Mostrar
    const exitoGenerado = () => {
        toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Impreso Correctamente' })
    }
    const showRangoFCero = () => {
        toast.current.show({ severity: 'warn', summary: 'Advertencia ', detail: 'Rango Fin menor a 0' })
    }
    const showRangoICero = () => {
        toast.current.show({ severity: 'warn', summary: 'Advertencia', detail: 'Rango Inicio menor a 0' })
    }
    const showRangoInicio = () => {
        toast.current.show({ severity: 'warn', summary: 'Advertencia', detail: 'Rango Inicio no es un número' })
    }
    const showRangoFin = () => {
        toast.current.show({ severity: 'warn', summary: 'Advertencia', detail: 'Rango Fin no es un número' })
    }
    const showRango = () => {
        toast.current.show({ severity: 'warn', summary: 'Advertencia', detail: 'Rango Inicio mayor a Rango Fin' })
    }

    const erroPersonalizado = (detalle) => {
        toast.current.show({
            severity: 'error',
            summary: 'Error',
            detail: detalle,
            life: 6000,
            style: { maxHeight: '900px', overflowY: 'auto' }
        });
    };

    //Metodo de Imprimir en Zebra
    const printBarcode = async (start, end) => {
        setLoading(true);
        try {
            const defaultPrinter = await browserPrint.getDefaultPrinter();
            browserPrint.setPrinter(defaultPrinter);
            const printerStatus = await browserPrint.checkPrinterStatus();

            if (printerStatus.isReadyToPrint) {
                for (let serial = start; serial <= end; serial++) {
                    const zplCombined = `^XA
                        ^FO10,42^A0N,80,80^FDubi.#${serial}^FS
                        ^FO50,120^BY5^BEN,190,Y,N^FD${serial}^FS
                        ^XZ`;

                    browserPrint.print(zplCombined);
                }
                exitoGenerado();
                setLoading(false);
                setRInicio("");
                setRFin("");
            } else {
                erroPersonalizado(printerStatus.errors);
                setLoading(false);
            }
        } catch (error) {
            erroPersonalizado(error);
            setLoading(false);
        }
    };


    //Metodo de validacion de parametros de entrada
    const cargaDatos = async () => {
        if (isNumeric(rInicio)) {
            if (isNumeric(rFin)) {
                if (rInicio > 0) {
                    if (rFin > 0) {
                        if (rInicio <= rFin) {
                            printBarcode(rInicio, rFin);
                        } else {
                            showRango();
                        }
                    } else {
                        showRangoFCero();
                    }
                } else {
                    showRangoICero();
                }
            } else {
                showRangoFin();
            }
        } else {
            showRangoInicio();
        }
    }


    //Metodos para limpiar.
    const limpiar = async () => {
        setRInicio("");
        setRFin("");
    };

    //Evento de obtencion de inputs
    const handleInputChangerInicio = (event) => {
        setRInicio(event.target.value);

    };
    const handleInputChangerFin = (event) => {
        setRFin(event.target.value);

    };

    
    //Lo que se va  mostrar
    return (
        <div className='layout-wrapper menu-layout-overlay'>
            <div style={{ height: '15px' }}></div>
            <div className='content-layout'>
                <form>
                    <div className="p-col-12">
                        <div >
                            <div >
                                <span className="Fs20 FontBold">Impresión de Barras</span>
                            </div>
                            <div style={{ height: '1px' }}></div>
                            <hr className="ui-separator ui-state-default ui-corner-all" />
                            <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                <input
                                    id="inputrInicio"
                                    className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${rInicio ? 'ui-state-filled' : ''}`}
                                    value={rInicio}
                                    onChange={handleInputChangerInicio}
                                    onKeyDown={(event) => Validacion.allowOnlyNumbers(event)}
                                    onPaste={(event) => Validacion.allowOnlyNumbers(event)}
                                    style={{ width: '100%' }}
                                />
                                <label className={rInicio ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Rango Inicio</label>
                            </span>

                            &nbsp;
                            &nbsp;

                            <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                <input
                                    id="inputrFin"
                                    className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${rFin ? 'ui-state-filled' : ''}`}
                                    value={rFin}
                                    onChange={handleInputChangerFin}
                                    onKeyDown={(event) => Validacion.allowOnlyNumbers(event)}
                                    onPaste={(event) => Validacion.allowOnlyNumbers(event)}
                                    style={{ width: '100%' }}
                                />
                                <label className={rFin ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Rango Fin</label>
                            </span>

                            &nbsp;
                            &nbsp;

                            <span style={{ position: 'relative', top: '-1px' }}>
                                <button
                                    id="btnGenerar"
                                    className="ui-button ui-widget ui-state-default ui-corner-all ui-button-text-icon-left MarRight10 ui-button-success"
                                    onClick={cargaDatos}
                                    disabled={loading}
                                    type="button"
                                    role="button"
                                    aria-disabled="false"
                                >
                                    <span className="ui-button-text ui-c"><i className="pi pi-print" /> &nbsp;Generar</span>
                                </button>

                            </span>
                            <button style={{ position: 'relative', top: '-1px' }}
                                id="btnLimpiar"
                                className="ui-button ui-widget ui-state-default ui-corner-all ui-button-text-icon-left MarRight10 ui-button-warn"
                                onClick={limpiar}
                                disabled={loading}
                                type="button"
                                role="button"
                                aria-disabled="false"
                            >
                                <span className="ui-button-text ui-c"><i className="ui-button-icon-left ui-icon ui-c pi pi pi-trash" /> &nbsp;Limpiar</span>
                            </button>
                        </div>

                    </div>
                    &nbsp;

                    &nbsp;
                </form>


                <Toast ref={toast} />


                <Dialog visible={loading} modal closable={false} showHeader={false} style={{ width: '50px', height: '53px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div className="d-flex justify-content-center align-items-center h-100" style={{ borderRadius: '4px' }}>
                        <i className="pi pi-spin pi-spinner loading-icon" aria-hidden="true" style={{ transform: 'scale(0.5)', marginTop: '18px' }}></i>
                    </div>
                </Dialog>
                <Toast ref={toast} />

            </div>
        </div>

    );


};

export default ImpresionBarras;
