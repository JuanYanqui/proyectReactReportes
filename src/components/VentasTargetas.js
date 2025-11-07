
import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import "../assets/theme/indigo/theme-light.css";
import { Dropdown } from 'primereact/dropdown';
import * as XLSX from 'xlsx';
import { VentasTargetasPosws } from '../servicePosws/VentasTargetasPosws';
import { Calendar } from 'primereact/calendar';
import * as Validacion from './Validacion';
import { InventarioConteoCabeceraIntermediaws } from '../serviceIntermedia/InventarioConteoCabecera';
const VentasTargetas = () => {
    const toast = useRef(null);
    const [centro, setCentro] = useState("");
    const [ptoemi, setPtoemi] = useState("");
    const fechaActual = new Date();
    fechaActual.setHours(0, 0, 0, 0);
    const [isSelecionarCliked, setIsSelecionarCliked] = useState(false);
    const fechaInicio = new Date(fechaActual);
    fechaInicio.setMonth(fechaInicio.getMonth() - 1);
    const [fechaini, setFechaini] = useState(fechaInicio);
    const [fechafin, setFechafin] = useState(fechaActual);
    const ventastarjetadata = new VentasTargetasPosws();
    const inteventarioConteoCabws = new InventarioConteoCabeceraIntermediaws();
    const [DataEstadoCuenta, setDataEstadoCuenta] = useState("");
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [listasociedades, setlistasociedades] = useState([]);
    const [sociedadSeleccionado, setSociedadSeleccionado] = useState('');
    const [sociedadseleccionadosociedad, setSociedadseleccionadosociedad] = useState("");
    const sociedad = [];
    sociedad.push({ label: `SOCIEDAD  ${1006}`, value: ` SOCIEDAD ${1006}` });
    sociedad.push({ label: `SOCIEDAD  ${1021}`, value: ` SOCIEDAD ${1021}` });


    useEffect(() => {
        inteventarioConteoCabws.getSociedades(9).then((data) => {
            setlistasociedades(data);

        })
    }, []);

    //Cambiar de pagina
    const onPageChange = (event) => {
        const newPage = Math.floor(event.first / event.rows);
        setLoading(true);
        setRowsPerPage(event.rows);
        setCurrentPage(newPage);
        cargaDatos();
    };


    //Incono Para Tabla
    const paginatorLeft = <i />;
    const paginatorRight = (
        <div>
            <div className="flex flex-wrap gap-2" style={{ display: 'inline-block' }}>
                <img
                    src="../assets/layout/images/exelimg.png"
                    alt="Descripción de la imagen"
                    style={{ width: '40px', height: '35px' }} onClick={() => generarexelpeti()}
                />
            </div>
        </div>
    );


    //Creación Tabla de Datos
    const DataTablaar = ({ dataar }) => {
        const startRecord = currentPage * rowsPerPage + 1;
        return (
            <div>
                <DataTable value={dataar}
                    paginator
                    totalRecords={totalRecords}
                    onPage={onPageChange}
                    rows={rowsPerPage}
                    first={currentPage * rowsPerPage}
                    rowsPerPageOptions={[5, 10, 25]}
                    paginatorPosition="both"
                    paginatorLeft={paginatorLeft} paginatorRight={paginatorRight}
                    paginatorTemplate={`CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown`}
                    currentPageReportTemplate={`Registros ${startRecord} -  de {totalRecords}`}
                >
                    <Column field="1" style={{ minWidth: '50px' }} header="Centro" />
                    <Column field="2" style={{ minWidth: '50px' }} header="Ptoemi" />
                    <Column field="3" style={{ minWidth: '50px' }} header="Comprobante" />
                    <Column field="4" style={{ minWidth: '350px' }} header="Descripción" />
                    <Column field="8" style={{ minWidth: '50px' }} header="Recap" />
                    <Column field="6" style={{ minWidth: '50px' }} header="Lote" />
                    <Column field="5" style={{ minWidth: '50px' }} header="Bin" />
                    <Column field="7" style={{ minWidth: '50px' }} header="Autorización" />
                    <Column field="22" style={{ minWidth: '50px' }} header="Cuota" />
                    <Column field="9" style={{ minWidth: '200px' }} header="Factura" />
                    <Column field="10" style={{ minWidth: '200px' }} header="Fecha E." />
                    <Column field="11" style={{ minWidth: '100px' }} header="Identificación" />
                    <Column field="12" style={{ minWidth: '300px' }} header="Cliente" />
                    <Column field="3" style={{ minWidth: '50px' }} header="#Tarjeta" />
                    <Column field="0" style={{ minWidth: '50px' }} header="Val Recap." />
                    <Column field="21" style={{ minWidth: '50px' }} header="Valor V." />
                    <Column field="23" style={{ minWidth: '50px' }} header="Tipo Pago" />
                </DataTable>
            </div>
        );
    }


    //Generar Pdf
    const generarpfdpeti = (centroingre) => {
        ventastarjetadata.generateVouchersReport(centroingre).then((data) => {
            const pdfURL = convertirBase64APDF(data);
            const a = document.createElement('a');
            a.href = pdfURL;
            a.download = 'documento.pdf';
            a.textContent = 'Descargar PDF';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        });
    }


    //Convertir en pdf lo que viene en base64
    function convertirBase64APDF(base64Data) {
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);

        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'application/pdf' });

        return URL.createObjectURL(blob);
    }


    //LLama a Generar Exel
    const generarexelpeti = () => {
        generarExcelpropio();
    }


    //Generar Exel
    const generarExcelpropio = () => {
        if (DataEstadoCuenta == null || DataEstadoCuenta.length == 0) {
            showWarnexe();
        } else {
            const wb = XLSX.utils.book_new();
            const ws = XLSX.utils.aoa_to_sheet([
                ['Ventas de Tarjeta'],
                [
                    'Centro',
                    'Ptoemi',
                    'Comprobante',
                    'Descripción',
                    'Recap',
                    'Lote',
                    'Bin',
                    'Autorización',
                    'Cuota',
                    'Factura',
                    'Fecha E.',
                    'Identificación',//11
                    'Cliente',//12
                    'Base Iva',//13
                    'Otros',//14
                    'Iva',//15
                    'Val Recap',//21
                    '#Tarjeta',//3
                    'Dif',//19
                    'NombreBanco',//17
                    'TCredito',//18
                    'Descripcion',//20
                    'Valor Total',//16
                    'Tipo Pago',//23
                ],
                ...DataEstadoCuenta.map(item => [
                    item[1],
                    item[2],
                    item[3],
                    item[4],
                    item[8],
                    item[6],
                    item[5],
                    item[7],
                    item[22],
                    item[9],
                    item[10],
                    item[11],
                    item[12],
                    item[13],
                    item[14],
                    item[15],
                    item[0],
                    item[3],
                    item[19],
                    item[17],
                    item[18],
                    item[20],
                    item[21],
                    item[23],
                ]),
            ]);

            const mergeTitle = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: 0, c: 9 } });
            ws['!merges'] = [XLSX.utils.decode_range(mergeTitle)];
            ws['A1'].s = { halign: 'center', valign: 'center' };

            XLSX.utils.book_append_sheet(wb, ws, 'VentasdeTarjetas');
            XLSX.writeFile(wb, 'VentasdeTarjetas.xlsx');
        }

    };


    //Mensajes de salida
    const showWarnexe = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'No hay datos existentes' })
    }



    //Activador de Espera Dailog Recarga
    const [loading, setLoading] = useState(false);



    //Metodo Para boton Filtro Trar Datos Filtrados
    const cargaDatos = () => {
        const sociedad = sociedadseleccionadosociedad;
        setLoading(true);
        if (fechaini == null || fechafin == null) {
            ventastarjetadata.ventasTargetas(sociedad, centro, fechaini, fechafin, ptoemi).then((data) => {
                setDataEstadoCuenta(data);
                setLoading(false);
            });
        } else {
            const fechaFormateadaini = `${fechaini.getFullYear()}-${(fechaini.getMonth() + 1).toString().padStart(2, '0')}-${fechaini.getDate().toString().padStart(2, '0')} ${fechaini.getHours().toString().padStart(2, '0')}:${fechaini.getMinutes().toString().padStart(2, '0')}:${fechaini.getSeconds().toString().padStart(2, '0')}`;
            const fechaFormateadafin = `${fechafin.getFullYear()}-${(fechafin.getMonth() + 1).toString().padStart(2, '0')}-${fechafin.getDate().toString().padStart(2, '0')} ${fechafin.getHours().toString().padStart(2, '0')}:${fechafin.getMinutes().toString().padStart(2, '0')}:${fechafin.getSeconds().toString().padStart(2, '0')}`;
            ventastarjetadata.ventasTargetas(sociedad, centro, fechaFormateadaini, fechaFormateadafin, ptoemi).then((data) => {
                setDataEstadoCuenta(data);
                setLoading(false);
            });
        }

    }


    //Inputs y Varibles de entrada Para Busquea
    const handleInputChange = (event) => {
        setCentro(event.target.value);

    };

    const handleInputChange2 = (event) => {
        setPtoemi(event.target.value);

    };

    const handleDateChange = (event) => {
        setFechaini(event.value);
    };
    const handleDateChange2 = (event) => {
        setFechafin(event.value);
    };
    const [isCalendarClicked, setIsCalendarClicked] = useState(false);
    const calendarRef = useRef(null);

    const [isCalendarClicked2, setIsCalendarClicked2] = useState(false);
    const calendarRef2 = useRef(null);

    const handleCalendarClick = () => {
        setIsCalendarClicked(true);
    };

    const handleCalendarClick2 = () => {
        setIsCalendarClicked2(true);
    };

    const handleOutsideClick = (event) => {
        if (calendarRef.current && !calendarRef.current.contains(event.target)) {
            setIsCalendarClicked(false);
        }
    };

    const handleOutsideClick2 = (event) => {
        if (calendarRef2.current && !calendarRef2.current.contains(event.target)) {
            setIsCalendarClicked2(false);
        }
    };

    const handleSelectChangeS = (event) => {
        const selectedSociedad = event.value;
        if (!selectedSociedad) {
            setSociedadSeleccionado(null);
            setSociedadseleccionadosociedad(null);
            return;
        }
        setSociedadSeleccionado(selectedSociedad);
        const selectedSociedadData = listasociedades.find(item => item.codigoSociedad === selectedSociedad.codigoSociedad);
        if (selectedSociedadData) {
            const sociedadseleccionado = selectedSociedadData.codigoSociedad;
            setSociedadseleccionadosociedad(sociedadseleccionado);
        }
    };

    useEffect(() => {
        window.addEventListener('click', handleOutsideClick);
        window.addEventListener('click', handleOutsideClick2);

        return () => {
            window.removeEventListener('click', handleOutsideClick);
            window.removeEventListener('click', handleOutsideClick2);
        };
    }, []);



    //Lo que se va  mostrar
    return (
        <div className='layout-wrapper menu-layout-overlay'>
            <div style={{ height: '15px' }}></div>
            <div className='content-layout'>
                <form>
                    <div className="p-col-12">
                        <div >
                            <div >
                                <span className="Fs20 FontBold">Ventas de Tarjetas</span>
                                <button
                                    id="FiltrarEstadoCuenta"
                                    className="ui-buttonleft ui-widget ui-state-default ui-corner-all ui-button-text-icon-right p-mr-2"
                                    disabled={loading}
                                    type="button"
                                    onClick={cargaDatos}
                                    role="button"
                                    aria-disabled="false"
                                >
                                    <span className="ui-button-textright ui-c"><i className="ui-button-icon-right ui-icon ui-c pi pi-refresh" /> &nbsp;Filtrar</span>
                                </button>
                            </div>
                            <div style={{ height: '1px' }}></div>
                            <hr className="ui-separator ui-state-default ui-corner-all" />
                            <span style={{
                                position: 'relative',
                                display: 'inline-block',
                                maxWidth: '200px',
                                maxHeight: '39px',
                                overflow: 'hidden',
                                border: isSelecionarCliked ? '2px solid black' : '1px solid #808080',
                                borderRadius: '3px',
                                top: '15px',

                            }}

                            >
                                <Dropdown
                                    autoComplete="off"
                                    aria-hidden="true"
                                    className="w-full md:w-70rem"
                                    placeholder="Seleccione Sociedad"
                                    id="mySelect"
                                    style={{ backgroundColor: "#ffffff", maxHeight: '39px' }}
                                    optionLabel={(option) => `${option.codigoSociedad} - ${option.descripcionSociedad}`}
                                    value={sociedadSeleccionado}
                                    options={listasociedades}
                                    onChange={handleSelectChangeS}
                                    filter={true}

                                />
                            </span>
                            &nbsp;
                            &nbsp;
                            <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                <input
                                    id="inputcentro"
                                    className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${centro ? 'ui-state-filled' : ''}`}
                                    value={centro}
                                    onChange={handleInputChange}
                                    onKeyDown={(event) => Validacion.allowOnlyNumbers(event)}
                                    onPaste={(event) => Validacion.allowOnlyNumbers(event)}
                                    style={{ width: '100%' }}

                                />
                                <label className={centro ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Centro</label>
                            </span>

                            &nbsp;
                            &nbsp;


                            <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                <input
                                    id="input1"
                                    className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${ptoemi ? 'ui-state-filled' : ''}`}
                                    value={ptoemi}
                                    onChange={handleInputChange2}
                                    onKeyDown={(event) => Validacion.allowOnlyNumbers(event)}
                                    onPaste={(event) => Validacion.allowOnlyNumbers(event)}
                                    style={{ width: '100%' }}

                                />
                                <label className={ptoemi ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Ptoemi</label>
                            </span>

                            &nbsp;
                            &nbsp;
                            <span
                                style={{
                                    position: 'relative',
                                    display: 'inline-block',
                                    maxWidth: '180px',
                                    border: isCalendarClicked ? '2px solid black' : '1px solid #808080',
                                    borderRadius: '3px',
                                }}
                                ref={calendarRef}
                            >
                                <label
                                    style={{
                                        position: 'absolute',
                                        top: isCalendarClicked ? '10px' : '-10px',
                                        left: '1px',
                                        backgroundColor: 'white',
                                        padding: '0 5px',
                                        display: 'block',
                                        opacity: 1,
                                        transition: 'top 0.5s ease',
                                        fontSize: '12px',
                                        color: '#7f8990',
                                        zIndex: 1,

                                    }}
                                >
                                    Fecha Inicial
                                </label>
                                <Calendar
                                    id="calfechaini"
                                    value={fechaini}
                                    onChange={handleDateChange}
                                    dateFormat="yy-mm-dd"
                                    showIcon
                                    className={`custom-calendar-style ${isCalendarClicked ? 'clicked' : ''}`}
                                    onClick={handleCalendarClick}
                                />
                            </span>




                            &nbsp;
                            &nbsp;

                            <span
                                style={{
                                    position: 'relative',
                                    display: 'inline-block',
                                    maxWidth: '180px',
                                    border: isCalendarClicked2 ? '2px solid black' : '1px solid #808080',
                                    borderRadius: '3px',
                                }}
                                ref={calendarRef2}
                            >
                                <label
                                    style={{
                                        position: 'absolute',
                                        top: isCalendarClicked2 ? '10px' : '-10px',
                                        left: '1px',
                                        backgroundColor: 'white',
                                        padding: '0 5px',
                                        display: 'block',
                                        opacity: 1,
                                        transition: 'top 0.5s ease',
                                        fontSize: '12px',
                                        color: '#7f8990',
                                        zIndex: 1,

                                    }}
                                >
                                    Fecha Final
                                </label>
                                <Calendar
                                    id="calfechafin"
                                    value={fechafin}
                                    onChange={handleDateChange2}
                                    dateFormat="yy-mm-dd"
                                    showIcon
                                    className={`custom-calendar-style ${isCalendarClicked2 ? 'clicked' : ''}`}
                                    onClick={handleCalendarClick2}
                                />
                            </span>
                            &nbsp;

                            &nbsp;

                        </div>

                    </div>
                    &nbsp;

                    &nbsp;
                    <div>
                        <DataTablaar dataar={DataEstadoCuenta} loading={loading} onPageChange={onPageChange} />
                    </div>
                </form>


                <Toast ref={toast} />



                <Dialog visible={loading} modal closable={false} showHeader={false} style={{ width: '50px', height: '53px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div className="d-flex justify-content-center align-items-center h-100" style={{ borderRadius: '4px' }}>
                        <i className="pi pi-spin pi-spinner loading-icon" aria-hidden="true" style={{ transform: 'scale(0.5)', marginTop: '18px' }}></i>
                    </div>
                </Dialog>


            </div>
        </div>

    );


};

export default VentasTargetas;
