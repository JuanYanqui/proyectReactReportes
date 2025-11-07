
import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import "../assets/theme/indigo/theme-light.css";
import * as XLSX from 'xlsx';
import { Calendar } from 'primereact/calendar';
import { Checkbox } from 'primereact/checkbox';
import { Dropdown } from 'primereact/dropdown';
import { DocumentoElectronicosMayorws } from '../serviceMayorws/DocumentoElectronicosMayorws';
import { DocumentoElectronicosJavaws } from '../serviceJavaws/DocumentoElectronicosJavaws';
import { DocumentoElectronicosEmbuandesws } from '../serviceEmbuandesws/DocumentoElectronicosEmbuandesws';
import { DocumentoElectronicosFabricasws } from '../serviceFabricasws/DocumentoElectronicosFabricasws';
import { DocumentoElectronicosHormiws } from '../serviceHormiws/DocumentoElectronicosHormiws';
import { DocumentoElectronicosRessws } from '../serviceRessws/DocumentoElectronicosRessws';

const DocumentosElectronicos = () => {
    const toast = useRef(null);
    const [filtro, setfiltro] = useState("");
    const [usuario, setusuario] = useState("");
    const today = new Date(); // Obtiene la fecha actual
    const lastWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7);
    const [fechaini, setFechaini] = useState(lastWeek);
    const [fechafin, setFechafin] = useState(today);
    const documentoselectronicos = new DocumentoElectronicosMayorws();
    const documentoselectronicosjava = new DocumentoElectronicosJavaws();
    const documentoselectronicosembu = new DocumentoElectronicosEmbuandesws();
    const documentoselectronicosfabri = new DocumentoElectronicosFabricasws();
    const documentoselectronicoshormi = new DocumentoElectronicosHormiws();
    const documentoselectronicosress = new DocumentoElectronicosRessws();
    const [listaEmpresas, setlistaEmpresas] = useState([]);
    const [DataDocumentosElectronicos, setDataDocumentosElectronicos] = useState("");
    const [currentPage, setCurrentPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(250);
    const [selectedDb, setSelectedDb] = useState(null);
    const [selectedDocumento, setSelectedDocumento] = useState(null);
    const [selectedEstado, setSelectedEstado] = useState(null);
    const [checked, setChecked] = useState(false);
    const [checked2, setChecked2] = useState(false);
    const [EmpresaSeleccionado, setEmpresaSeleccionado] = useState('');
    const [empresaCode, setempresaCode] = useState(null);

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
        const [totalRecords, setTotalRecords] = useState(dataar.length);
        const [loading, setLoading] = useState(false);


        const onPageChange = (event) => {
            setLoading(true);
            setTimeout(() => {
                setCurrentPage(event.first / event.rows);
                setRowsPerPage(event.rows);
                setLoading(false);
            }, 2000);
        };

        const renderTipoColumn = (rowData) => {
            if (rowData[3] === 1) {
                return "FAC";
            } else if (rowData[3] === 4) {
                return "NC";
            } else if (rowData[3] === 6) {
                return "GUIA";
            } else if (rowData[3] === 7) {
                return "RET";
            }
            return "";
        };

        const generarBotones = (rowData) => {
            return (
                <div className="flex flex-wrap gap-2">
                    <i className="pi pi-file-pdf" style={{ fontSize: '1.3rem' }} title='Generar PDF' onClick={() => GenerarPfd(rowData[9])}></i>
                    <i className="pi pi-file-excel" style={{ fontSize: '1.3rem' }} title='Generar XML' onClick={() => GenerarXml(rowData[9])}></i>
                </div>
            );
        };
        const formatFecha = (fecha) => {
            const date = new Date(fecha);
            return `${date.getFullYear()}-${('0' + (date.getMonth() + 1)).slice(-2)}-${('0' + date.getDate()).slice(-2)}`;
        };

        return (
            <div>
                <DataTable value={dataar}
                    paginator
                    totalRecords={totalRecords}
                    onPage={onPageChange}
                    rows={rowsPerPage}
                    first={currentPage * rowsPerPage}
                    rowsPerPageOptions={[250, 500, 1000]}
                    paginatorPosition="both"
                    paginatorLeft={paginatorLeft} paginatorRight={paginatorRight}
                    paginatorTemplate={`CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown`}
                    currentPageReportTemplate={`Registros ${currentPage * rowsPerPage + 1} - ${Math.min((currentPage + 1) * rowsPerPage, totalRecords)} de ${totalRecords}`}
                >
                    <Column field="0" style={{ minWidth: '100px' }} header="FechaEmis" body={(rowData) => formatFecha(rowData[0])} />
                    <Column field="1" style={{ minWidth: '50px' }} header="Emp" />
                    <Column body={renderTipoColumn} style={{ minWidth: '50px' }} header="Tip" />
                    <Column field="4" style={{ minWidth: '200px' }} header="Número" />
                    <Column field="5" style={{ minWidth: '500px' }} header="Proveedor" />
                    <Column field="6" style={{ minWidth: '50px' }} header="Total" />
                    <Column field="7" style={{ minWidth: '100px' }} header="Usuario" />
                    <Column field="8" style={{ minWidth: '200px' }} header="FechaSub" />
                    <Column field="11" style={{ minWidth: '50px' }} header="Est" />
                    <Column field="icon" style={{ minWidth: '50px' }} header="Documentos" body={generarBotones} />
                </DataTable>
                <Dialog visible={loading} modal closable={false} showHeader={false} style={{ width: '50px', height: '53px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div className="d-flex justify-content-center align-items-center h-100" style={{ borderRadius: '4px' }}>
                        <i className="pi pi-spin pi-spinner loading-icon" aria-hidden="true" style={{ transform: 'scale(0.5)', marginTop: '18px' }}></i>
                    </div>
                </Dialog>
            </div>

        );
    };


    //Generar Pdf
    const GenerarPfd = (clave) => {
        //console.log(clave);
        setLoading(true);
        documentoselectronicos.getRideDocumentoElectronicoRecibido(clave).then((data) => {
            const pdfURL = convertirBase64APDF(data);
            if (pdfURL == null) {
                setLoading(false);
            } else {
                setTimeout(() => {
                    const newTab = window.open();
                    newTab.document.write('<iframe width="100%" height="100%" src="' + pdfURL + '"></iframe>');

                    setLoading(false);
                }, 2000);

            }
        });
    }

    // Convertir en pdf lo que viene en base64
    function convertirBase64APDF(base64Data) {
        try {
            const byteCharacters = atob(base64Data);
            const byteNumbers = new Array(byteCharacters.length);

            for (let i = 0; i < byteCharacters.length; i++) {
                byteNumbers[i] = byteCharacters.charCodeAt(i);
            }

            const byteArray = new Uint8Array(byteNumbers);
            const blob = new Blob([byteArray], { type: 'application/pdf' });
            setLoading(false);
            return URL.createObjectURL(blob);
        } catch (error) {
            showWarnpdf();
        }
        return null;
    }


    //Generar documento XML
    const GenerarXml = (clave) => {
        documentoselectronicos.getXml(clave).then((data) => {
            setLoading(true);
            if (data === "" || data === undefined || data == null || typeof data === 'object') {
                showWarnpdf();
                setLoading(false);
            } else {
                const byteCharacters = atob(data);
                if (byteCharacters == null || byteCharacters == "") {
                    showWarnpdf();
                    setLoading(false);
                } else {
                    const byteNumbers = new Array(byteCharacters.length);
                    for (let i = 0; i < byteCharacters.length; i++) {
                        byteNumbers[i] = byteCharacters.charCodeAt(i);
                    }
                    const byteArray = new Uint8Array(byteNumbers);
                    const blob = new Blob([byteArray], { type: 'text/xml' });

                    const reader = new FileReader();
                    reader.onload = function (event) {
                        const xmlString = event.target.result;
                        const htmlContent = `
                        <html>
                            <head>
                                <style>
                                    body {
                                        background-color: black;
                                        color: white;
                                        font-family: 'Courier New', Courier, monospace;
                                        padding: 20px;
                                    }
                                    pre {
                                        white-space: pre-wrap;
                                        word-wrap: break-word;
                                        overflow-wrap: break-word;
                                        display: block;
                                        width: 100%;
                                    }
                                    span.token.punctuation {
                                        color: blue;
                                    }
                                </style>
                            </head>
                            <body>
                                <pre>${escapeHtml(xmlString)}</pre>
                            </body>
                        </html>`;
                        setTimeout(() => {
                            const xmlWindow = window.open();
                            xmlWindow.document.write(htmlContent);

                            setLoading(false);
                        }, 2000);


                    };

                    reader.readAsText(blob);
                }
            }
        });
    };


    // Función para escapar los caracteres especiales en HTML y agregar saltos de línea
    function escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;")
            .replace(/\n/g, "<br/>");
    }


    //LLama a Generar Exel
    const generarexelpeti = () => {
        generarExcelpropio();
    }


    //Generar Exel
    const generarExcelpropio = () => {
        if (DataDocumentosElectronicos == null || DataDocumentosElectronicos.length == 0) {
            showWarnexe();
        } else {
            const wb = XLSX.utils.book_new();
            const ws = XLSX.utils.aoa_to_sheet([
                [
                    'FechaEmis',
                    'Emp',
                    'Tip',
                    'Número',
                    'Proveedor',
                    'Total',
                    'Usuario',
                    'FechaSub',
                    'Est'
                ],
                ...DataDocumentosElectronicos.map(item => {
                    let tipoValue = '';
                    if (item[3] === 1) {
                        tipoValue = "FAC";
                    } else if (item[3] === 4) {
                        tipoValue = "NC";
                    } else if (item[3] === 6) {
                        tipoValue = "GUIA";
                    } else if (item[3] === 7) {
                        tipoValue = "RET";
                    }
                    return [
                        item[0],
                        item[1],
                        tipoValue,
                        item[4],
                        item[5],
                        item[6],
                        item[7],
                        item[8],
                        item[11],
                    ];
                }),
            ]);
            ws['A1'].s = { halign: 'center', valign: 'center' };

            XLSX.utils.book_append_sheet(wb, ws, 'DocumentoElectronico');
            XLSX.writeFile(wb, 'DocumentoElectronico.xlsx');
        }
    };


    //Mensajes de salida
    const showWarnexe = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'No hay datos existentes' })
    }

    const showWarn = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'Debe ingresar una fecha' })
    }

    const showWarnpdf = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'Error en no se pudo procesar el archivo.' })
    }

    const exccesofecha = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'A excedido el numero maximo de diferencia de 31 días.' })
    }

    //Activador de Espera Dailog Recarga
    const [loading, setLoading] = useState(false);



    //Metodo Para boton Filtro Trar Datos Filtrados
    const cargaDatos = () => {

        if (fechaini == null || fechafin == null) {
            showWarn();

        } else {
            //console.log();
            const diasLimite = 31;

            const diferenciaDias = Math.abs((fechafin - fechaini) / (1000 * 60 * 60 * 24));

            if (diferenciaDias > diasLimite) {
                exccesofecha();
            } else {
                if (selectedDb == 9) {
                    setLoading(true);
                    const fechaFormateadaini = `${fechaini.getFullYear()}-${(fechaini.getMonth() + 1).toString().padStart(2, '0')}-${fechaini.getDate().toString().padStart(2, '0')} ${fechaini.getHours().toString().padStart(2, '0')}:${fechaini.getMinutes().toString().padStart(2, '0')}:${fechaini.getSeconds().toString().padStart(2, '0')}`;
                    const fechaFormateadafin = `${fechafin.getFullYear()}-${(fechafin.getMonth() + 1).toString().padStart(2, '0')}-${fechafin.getDate().toString().padStart(2, '0')} ${fechafin.getHours().toString().padStart(2, '0')}:${fechafin.getMinutes().toString().padStart(2, '0')}:${fechafin.getSeconds().toString().padStart(2, '0')}`;
                    documentoselectronicosembu.listarDocumentosElectronicosRecibidosEmbu(empresaCode, fechaFormateadaini, fechaFormateadafin, usuario, checked, checked2, selectedDocumento, selectedEstado, filtro).then((data) => {
                        if (Array.isArray(data)) {
                            setDataDocumentosElectronicos(data);
                        } else {
                            setDataDocumentosElectronicos([]);
                        }
                        setLoading(false);
                    });
                } else if (selectedDb == 5) {
                    setLoading(true);
                    const fechaFormateadaini = `${fechaini.getFullYear()}-${(fechaini.getMonth() + 1).toString().padStart(2, '0')}-${fechaini.getDate().toString().padStart(2, '0')} ${fechaini.getHours().toString().padStart(2, '0')}:${fechaini.getMinutes().toString().padStart(2, '0')}:${fechaini.getSeconds().toString().padStart(2, '0')}`;
                    const fechaFormateadafin = `${fechafin.getFullYear()}-${(fechafin.getMonth() + 1).toString().padStart(2, '0')}-${fechafin.getDate().toString().padStart(2, '0')} ${fechafin.getHours().toString().padStart(2, '0')}:${fechafin.getMinutes().toString().padStart(2, '0')}:${fechafin.getSeconds().toString().padStart(2, '0')}`;
                    documentoselectronicosfabri.listarDocumentosElectronicosRecibidosdFabri(empresaCode, fechaFormateadaini, fechaFormateadafin, usuario, checked, checked2, selectedDocumento, selectedEstado, filtro).then((data) => {
                        if (Array.isArray(data)) {
                            setDataDocumentosElectronicos(data);
                        } else {
                            setDataDocumentosElectronicos([]);
                        }
                        setLoading(false);
                    });
                } else if (selectedDb == 6) {
                    setLoading(true);
                    const fechaFormateadaini = `${fechaini.getFullYear()}-${(fechaini.getMonth() + 1).toString().padStart(2, '0')}-${fechaini.getDate().toString().padStart(2, '0')} ${fechaini.getHours().toString().padStart(2, '0')}:${fechaini.getMinutes().toString().padStart(2, '0')}:${fechaini.getSeconds().toString().padStart(2, '0')}`;
                    const fechaFormateadafin = `${fechafin.getFullYear()}-${(fechafin.getMonth() + 1).toString().padStart(2, '0')}-${fechafin.getDate().toString().padStart(2, '0')} ${fechafin.getHours().toString().padStart(2, '0')}:${fechafin.getMinutes().toString().padStart(2, '0')}:${fechafin.getSeconds().toString().padStart(2, '0')}`;
                    documentoselectronicoshormi.listarDocumentosElectronicosRecibidosdHormi(empresaCode, fechaFormateadaini, fechaFormateadafin, usuario, checked, checked2, selectedDocumento, selectedEstado, filtro).then((data) => {
                        if (Array.isArray(data)) {
                            setDataDocumentosElectronicos(data);
                        } else {
                            setDataDocumentosElectronicos([]);
                        }
                        setLoading(false);
                    });
                } else if (selectedDb == 12) {
                    setLoading(true);
                    const fechaFormateadaini = `${fechaini.getFullYear()}-${(fechaini.getMonth() + 1).toString().padStart(2, '0')}-${fechaini.getDate().toString().padStart(2, '0')} ${fechaini.getHours().toString().padStart(2, '0')}:${fechaini.getMinutes().toString().padStart(2, '0')}:${fechaini.getSeconds().toString().padStart(2, '0')}`;
                    const fechaFormateadafin = `${fechafin.getFullYear()}-${(fechafin.getMonth() + 1).toString().padStart(2, '0')}-${fechafin.getDate().toString().padStart(2, '0')} ${fechafin.getHours().toString().padStart(2, '0')}:${fechafin.getMinutes().toString().padStart(2, '0')}:${fechafin.getSeconds().toString().padStart(2, '0')}`;
                    documentoselectronicosress.listarDocumentosElectronicosRecibidosdRess(empresaCode, fechaFormateadaini, fechaFormateadafin, usuario, checked, checked2, selectedDocumento, selectedEstado, filtro).then((data) => {
                        if (Array.isArray(data)) {
                            setDataDocumentosElectronicos(data);
                        } else {
                            setDataDocumentosElectronicos([]);
                        }
                        setLoading(false);
                    });
                } else {
                    setLoading(true);
                    const fechaFormateadaini = `${fechaini.getFullYear()}-${(fechaini.getMonth() + 1).toString().padStart(2, '0')}-${fechaini.getDate().toString().padStart(2, '0')} ${fechaini.getHours().toString().padStart(2, '0')}:${fechaini.getMinutes().toString().padStart(2, '0')}:${fechaini.getSeconds().toString().padStart(2, '0')}`;
                    const fechaFormateadafin = `${fechafin.getFullYear()}-${(fechafin.getMonth() + 1).toString().padStart(2, '0')}-${fechafin.getDate().toString().padStart(2, '0')} ${fechafin.getHours().toString().padStart(2, '0')}:${fechafin.getMinutes().toString().padStart(2, '0')}:${fechafin.getSeconds().toString().padStart(2, '0')}`;
                    documentoselectronicos.listarDocumentosElectronicosRecibidos(empresaCode, fechaFormateadaini, fechaFormateadafin, usuario, checked, checked2, selectedDocumento, selectedEstado, filtro).then((data) => {
                        if (Array.isArray(data)) {
                            setDataDocumentosElectronicos(data);
                        } else {
                            setDataDocumentosElectronicos([]);
                        }
                        setLoading(false);
                    });
                }


            }

        }
    }


    //Inputs y Varibles de entrada Para Busquea
    const handleInputChange = (event) => {
        setfiltro(event.target.value);

    };

    const handleInputChange2 = (event) => {
        setusuario(event.target.value);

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

    useEffect(() => {
        window.addEventListener('click', handleOutsideClick);
        window.addEventListener('click', handleOutsideClick2);

        return () => {
            window.removeEventListener('click', handleOutsideClick);
            window.removeEventListener('click', handleOutsideClick2);
        };
    }, []);


    //Listas para los select options.
    const db = [
        { label: 'EMBUANDES', value: 9 },
        { label: 'RESTAURANTE', value: 12 },
        { label: 'GERARDO', value: 2 },
        { label: 'FABRICAS', value: 5 },
        { label: 'HORMIAZUAY', value: 6 }
    ];

    const documento = [
        { label: 'Todos', value: '' },
        { label: 'Factura', value: 1 },
        { label: 'N.Crédito', value: 4 },
        { label: 'Guia.Rem', value: 6 },
        { label: 'Retención', value: 7 }
    ];

    const estado = [
        { label: 'Todos', value: '' },
        { label: 'Pendientes', value: 1 },
        { label: 'Procesados', value: 3 },
        { label: 'Año Anterior', value: 4 }
    ];


    //Obtienen  las empresas segun el bd que le manden de manera automatica.
    useEffect(() => {
        if (selectedDb !== null) {
            const listaNombresEmpresas = [];
            documentoselectronicosjava.listarEmpresas(selectedDb).then((data) => {
                listaNombresEmpresas.push({ codigoEmpresas: null, nombreEmpresas: "TODOS" });
                for (const dato of data) {
                    const codigoEmpresas = dato[0];
                    const nombreEmpresas = dato[1];
                    listaNombresEmpresas.push({ codigoEmpresas, nombreEmpresas });
                }
                setlistaEmpresas(listaNombresEmpresas);
            }).catch(error => {

            });
        } else {

        }
    }, [selectedDb]);

    //Manejador para el cambio en el select
    const handleSelectChange = (event) => {
        const selectedEmpresa = event.target.value;
        setEmpresaSeleccionado(selectedEmpresa);
        const selectedEmpresaDataArray = listaEmpresas.filter(item => item.codigoEmpresas === selectedEmpresa.codigoEmpresas);
        if (selectedEmpresaDataArray.length > 0) {
            const codigoempresaSeleccionado = selectedEmpresaDataArray[0].codigoEmpresas;
            setempresaCode(codigoempresaSeleccionado);
        }
    };



    const handleDBChange = (e) => {
        setSelectedDb(e.value);

    };

    const handleDocumentoChange = (e) => {
        setSelectedDocumento(e.value ? e.value : null);

    };

    const handleEstadoChange = (e) => {
        setSelectedEstado(e.value ? e.value : null);
    };

    const [isSelecionarCliked, setIsSelecionarCliked] = useState(false);
    const seleccionarRef = useRef(null);

    //Lo que se va  mostrar
    return (
        <div className='layout-wrapper menu-layout-overlay'>
            <div style={{ height: '15px' }}></div>
            <div className='content-layout'>
                <form>
                    <div className="p-col-12">
                        <div >


                            <div >
                                <span className="Fs20 FontBold">Documentos Electrónicos Recibidos</span>

                                <button
                                    id="FiltrarEstadoCuenta"
                                    className="ui-buttonleft ui-widget ui-state-default ui-corner-all ui-button-text-icon-right p-mr-2"
                                    disabled={loading}
                                    type="button"
                                    onClick={cargaDatos}
                                    role="button"
                                    aria-disabled="false"
                                >
                                    <span className="ui-button-textright ui-c"><i className="ui-button-icon-right ui-icon ui-c pi pi-search" /> &nbsp;Buscar</span>
                                </button>
                            </div>



                            <hr className="ui-separator ui-state-default ui-corner-all" />
                            <span style={{
                                position: 'relative',
                                display: 'inline-block',
                                maxWidth: '250px',
                                border: isSelecionarCliked ? '2px solid black' : '1px solid #808080',
                                borderRadius: '3px',
                                top: '1px',

                            }}

                            >
                                <Dropdown
                                    autoComplete="off"
                                    aria-hidden="true"
                                    className="w-full md:w-60rem"
                                    style={{ backgroundColor: "#ffffff", height: "36px" }}
                                    value={selectedDb}
                                    options={db}
                                    onChange={handleDBChange}
                                    optionLabel="label"
                                    placeholder="Db"
                                    id="nivelcat3"

                                />
                            </span>
                            &nbsp;
                            &nbsp;

                            <span style={{
                                position: 'relative',
                                display: 'inline-block',
                                maxWidth: '250px',
                                border: isSelecionarCliked ? '2px solid black' : '1px solid #808080',
                                borderRadius: '3px',
                                top: '1px',

                            }}

                            >
                                <Dropdown
                                    autoComplete="off"
                                    aria-hidden="true"
                                    className="w-full md:w-60rem"
                                    placeholder="Seleccione"
                                    id="mySelect"
                                    style={{ backgroundColor: "#ffffff", height: "36px" }}
                                    optionLabel="nombreEmpresas"
                                    value={EmpresaSeleccionado}
                                    options={listaEmpresas}
                                    onChange={handleSelectChange}
                                    filter={true}

                                />
                            </span>

                            &nbsp;
                            &nbsp;
                            <span style={{
                                position: 'relative',
                                display: 'inline-block',
                                maxWidth: '250px',
                                border: isSelecionarCliked ? '2px solid black' : '1px solid #808080',
                                borderRadius: '3px',
                                top: '1px',

                            }}

                            >
                                <Dropdown
                                    autoComplete="off"
                                    aria-hidden="true"
                                    className="w-full md:w-60rem"
                                    style={{ backgroundColor: "#ffffff", height: "36px" }}
                                    value={selectedDocumento}
                                    options={documento}
                                    onChange={handleDocumentoChange}
                                    optionLabel="label"
                                    placeholder="Documento"
                                    id="nivelcat1"

                                />
                            </span>
                            &nbsp;
                            &nbsp;
                            <span style={{
                                position: 'relative',
                                display: 'inline-block',
                                maxWidth: '250px',
                                border: isSelecionarCliked ? '2px solid black' : '1px solid #808080',
                                borderRadius: '3px',
                                top: '1px',

                            }}

                            >
                                <Dropdown
                                    autoComplete="off"
                                    aria-hidden="true"
                                    className="w-full md:w-60rem"
                                    style={{ backgroundColor: "#ffffff", height: "36px" }}
                                    value={selectedEstado}
                                    options={estado}
                                    onChange={handleEstadoChange}
                                    optionLabel="label"
                                    placeholder="Estado"
                                    id="nivelcat2"

                                />
                            </span>
                            &nbsp;
                            &nbsp;
                            <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                <input
                                    id="inputcentro"
                                    className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${filtro ? 'ui-state-filled' : ''}`}
                                    value={filtro}
                                    onChange={handleInputChange}
                                    style={{ width: '100%' }}

                                />
                                <label className={filtro ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Filtrar</label>
                            </span>

                            &nbsp;
                            &nbsp;


                            <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                <input
                                    id="input1"
                                    className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${usuario ? 'ui-state-filled' : ''}`}
                                    value={usuario}
                                    onChange={handleInputChange2}
                                    style={{ width: '100%' }}

                                />
                                <label className={usuario ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Usuario</label>
                            </span>

                            &nbsp;
                            &nbsp;
                            <div style={{ position: 'relative', display: 'inline-block', maxWidth: '180px' }}>
                                <label
                                    style={{
                                        position: 'absolute',
                                        top: '4px',
                                        left: '5px',
                                        backgroundColor: 'white',
                                        padding: '0 2px',
                                        display: 'block',
                                        fontSize: '12px',
                                        color: '#7f8990',
                                        zIndex: 1,
                                    }}
                                >
                                    Fecha Inicial
                                </label>
                                <span
                                    style={{
                                        position: 'relative',
                                        display: 'inline-block',
                                        maxWidth: '180px',
                                        maxHeight: '39px',
                                        overflow: 'hidden',
                                        border: isCalendarClicked ? '1px solid black' : '1px solid #808080',
                                        borderRadius: '3px',
                                        top: '15px',
                                        zIndex: 0,
                                    }}
                                    ref={calendarRef}
                                >
                                    <Calendar
                                        id="calfechaini"
                                        value={fechaini}
                                        onChange={handleDateChange}
                                        dateFormat="yy-mm-dd"
                                        showIcon
                                        className={`custom-calendar-style ${isCalendarClicked ? 'clicked' : ''}`}
                                        onClick={handleCalendarClick}
                                        style={{ maxHeight: '39px' }}
                                    />
                                </span>
                            </div>




                            &nbsp;
                            &nbsp;


                            <div style={{ position: 'relative', display: 'inline-block', maxWidth: '180px' }}>
                                <label
                                    style={{
                                        position: 'absolute',
                                        top: '4px',
                                        left: '5px',
                                        backgroundColor: 'white',
                                        padding: '0 2px',
                                        display: 'block',
                                        fontSize: '12px',
                                        color: '#7f8990',
                                        zIndex: 1,
                                    }}
                                >
                                    Fecha Final
                                </label>
                                <span
                                    style={{
                                        position: 'relative',
                                        display: 'inline-block',
                                        maxWidth: '180px',
                                        maxHeight: '39px',
                                        overflow: 'hidden',
                                        border: isCalendarClicked2 ? '1px solid black' : '1px solid #808080',
                                        borderRadius: '3px',
                                        top: '15px',
                                        zIndex: 0,
                                    }}
                                    ref={calendarRef2}
                                >
                                    <Calendar
                                        id="calfechafin"
                                        value={fechafin}
                                        onChange={handleDateChange2}
                                        dateFormat="yy-mm-dd"
                                        showIcon
                                        className={`custom-calendar-style ${isCalendarClicked2 ? 'clicked' : ''}`}
                                        onClick={handleCalendarClick2}
                                        style={{ maxHeight: '39px' }}
                                    />
                                </span>
                            </div>

                            &nbsp;
                            &nbsp;
                            <div className="p-field-checkbox">
                                <Checkbox onChange={e => setChecked(e.checked)} checked={checked}  ></Checkbox>
                                <label className="p-checkbox-label">&nbsp; Series GO</label>
                            </div>
                            &nbsp;
                            &nbsp;
                            <div className="p-field-checkbox">
                                <Checkbox onChange={e => setChecked2(e.checked)} checked={checked2} ></Checkbox>
                                <label className="p-checkbox-label">&nbsp; Años Anteriores al 2017</label>
                            </div>





                        </div>

                    </div>
                    &nbsp;

                    &nbsp;
                    <div>
                        <DataTablaar dataar={DataDocumentosElectronicos} loading={loading} onPageChange={onPageChange} />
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

export default DocumentosElectronicos;
