
import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import "../assets/theme/indigo/theme-light.css";
import * as XLSX from 'xlsx';
import { Dropdown } from 'primereact/dropdown';
import { ProcesarListasMayorws } from '../serviceMayorws/ProcesarListasMayorws';
import * as Validacion from './Validacion';
const ProcesarListas = () => {
    const [position, setPosition] = useState('center');
    const toast = useRef(null);
    const [proveedor, setProveedor] = useState("");
    const procesarlistasws = new ProcesarListasMayorws();
    const [DataProcesarListas, setProcesarListas] = useState("");
    const [DataReporteventasCentros, setReporteventasCentros] = useState("");
    const [responsable, setResponsable] = useState("");
    const [selectedEstado, setSelectedEstado] = useState("");
    const [selectedConexion, setSelectedConexion] = useState('');
    const [selectedEmpresa, setSelectedEmpresa] = useState(20);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(10);
    const [rowsPerPage, setRowsPerPage] = useState(50);
    const [totalPages, setTotalPages] = useState(0);
    const [error, setError] = useState(null);


    //Carga de Datos Automatica
    useEffect(() => {
        const obtenerdatos = async () => {
            const usuario = null;
            const filusuario = false;
            const response1 = await procesarlistasws.listarProcesar(selectedEmpresa, proveedor, responsable, selectedEstado, usuario, filusuario, currentPage, rowsPerPage);
            const response = await procesarlistasws.listarProcesarPaginacion(selectedEmpresa, proveedor, responsable, selectedEstado, usuario, filusuario, currentPage, rowsPerPage);
            if (response1) {
                setProcesarListas(response1);
                const pageSize = rowsPerPage;
                const totalCount = response.rowCount;
                const totalPages = Math.ceil(totalCount / pageSize);
                setTotalRecords(response.rowCount);
                setTotalPages(totalPages);
                setLoading(false);
            }
        }
        obtenerdatos();
    }, [currentPage, rowsPerPage]);


    //Control Paginación
    const onPageChange = (event) => {
        const newPage = Math.floor(event.first / event.rows);
        setLoading(true);
        setRowsPerPage(event.rows);
        setCurrentPage(newPage);
    };



    const loadingmetod = () => {
        setTimeout(() => {
            setLoading(false);
        }, 900);
    }

    //Incono Para Tabla 
    const paginatorLeft = <i />;
    const paginatorRight = (
        <div>
            <div className="flex flex-wrap gap-2" style={{ display: 'inline-block' }}>
                <img
                    src="../assets/layout/images/exelimg.png"
                    alt="Descripción de la imagen"
                    style={{ width: '40px', height: '35px' }} onClick={() => cargarDatosexel()}
                />
            </div>
        </div>
    );


    //Creación Tabla de Datos con paginacion
    const DataTablaar = ({ dataar }) => {
        const initializeApiMessage = () => {
            return [{
                costo: 0,
                decimal10: 0,
                decimal1: 0,
                decimal2: 0,
                decimal3: 0,
                decimal4: 0,
                decimal5: 0,
                decimal6: 0,
                decimal7: 0,
                decimal8: 0,
                decimal9: 0,
                embalaje: 0,
                factor: 0,
                precio: 0,
                rentaMd: 0,
                rentaMu: 0,
                total: 0,
                iva: 0,
                ice: 0,
                descuentoPorc: 0,
                descuento: 0,
                baseIva: 0,
                baseExe: 0,
                baseCero: 0,
                fecha: new Date(),
                fechaCrea: new Date(),
                fechaFin: new Date(),
                fechaInicio: new Date(),
                fechaModifica: new Date(),
                bodega1: 0,
                bodega2: 0,
                bodega: 0,
                empresa: 0,
                entero10: 0,
                entero1: 0,
                entero2: 0,
                entero3: 0,
                entero4: 0,
                entero5: 0,
                entero6: 0,
                entero7: 0,
                entero8: 0,
                entero9: 0,
                estadoInt: 0,
                almacen: '',
                barra: '',
                bp: '',
                centro: '',
                codigo: '',
                correo: '',
                descripcion: '',
                direccion: '',
                estadoTxt: '',
                material: '',
                nombre: '',
                observaciones: '',
                presentacion: '',
                sociedad: '',
                telefono: '',
                texto10: '',
                texto1: '',
                texto2: '',
                texto3: '',
                texto4: '',
                texto5: '',
                texto6: '',
                texto7: '',
                texto8: '',
                texto9: '',
                tipo: '',
                tipoArt: '',
                tipoBp: '',
                tipoCli: '',
                unidad: '',
                usuario: '',
                ip: '',
                hostname: '',
                referencia: '',
                documento: '',
                unidadPedido: '',
                unidadCompra: '',
                unidadPedidoCant: 0,
                unidadCompraCant: 0,
                ultimoPedidoCosto: 0,
                ultimoPedidoCant: 0,
                ultimoPedidoFecha: new Date(),
            }];
        };



        const [apiMessage, setApiMessage] = useState(initializeApiMessage());
        const startRecord = currentPage * rowsPerPage + 1;
        const endRecord = Math.min((currentPage + 1) * rowsPerPage, totalRecords);
        const formatFecha = (fecha) => {
            const date = new Date(fecha);
            return `${date.getFullYear()}/${('0' + (date.getMonth() + 1)).slice(-2)}/${('0' + date.getDate()).slice(-2)}`;
        };


        const renderTipoColumn = (rowData) => {
            if (rowData[6] === 1) {
                return "Creado";
            } else if (rowData[6] === 2) {
                return "Procesado";
            } else if (rowData[6] === 3) {
                return "Procesado";
            } else if (rowData[6] === 4) {
                return "Procesado";
            } else if (rowData[6] === 5) {
                return "Procesado";
            } else if (rowData[6] === 7) {
                return "Muestreo Competitivo";
            } else if (rowData[6] === 9) {
                return "Anulado";
            }
            return "";
        };

        const buscar = (rowData) => {
            return (
                <div className="flex flex-wrap gap-2">
                    <i className="pi pi-search" style={{ fontSize: '1.3rem' }} onClick={() => Generarbusqueda(rowData[11], rowData[14], rowData[13], rowData[1])}></i>
                </div>
            );
        };



        const pdf = (rowData) => {
            const handleClick = () => {
                setLoading(true);
                const newApiMessage = {
                    fecha: rowData[0],
                    nombre: rowData[2],
                    almacen: rowData[4],
                    correo: rowData[5],
                    observaciones: rowData[3],
                    estadoInt: rowData[6],
                    fechaCrea: rowData[8],
                    barra: rowData[9],
                    codigo: rowData[13],
                    bodega: rowData[1],
                    centro: rowData[15],
                    texto1: rowData[14],
                };
                setApiMessage([newApiMessage]);
                const apiMessageString = JSON.stringify(newApiMessage);
                procesarlistasws.getPdfProcesarListas(apiMessageString).then((data) => {
                    //console.log("entropp",data);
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
            };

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

                }
                return null;
            }

            return (
                <div className="flex flex-wrap gap-2">
                    <i className="pi pi-file" style={{ fontSize: '1.3rem' }} onClick={handleClick}></i>
                </div>
            );
        };
        return (
            <div>
                <DataTable value={dataar}
                    lazy paginator
                    totalRecords={totalRecords}
                    onPage={onPageChange}
                    rows={rowsPerPage}
                    first={currentPage * rowsPerPage}
                    rowsPerPageOptions={[50, 100, 250, 500, 1000]}
                    paginatorPosition="both"
                    paginatorTemplate={`CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown`}
                    currentPageReportTemplate={`{totalRecords} Registros`}
                >

                    <Column field="0" style={{ minWidth: '100px' }} header="Fecha" body={(rowData) => formatFecha(rowData[0])} />
                    <Column field="1" style={{ minWidth: '20px' }} header="Lista" />
                    <Column body={pdf} style={{ minWidth: '10px' }} header="PDF" />
                    <Column body={buscar} field="" style={{ minWidth: '10px' }} header="Ver" />
                    <Column field="2" style={{ minWidth: '350px' }} header="Proveedor" />
                    <Column field="3" style={{ minWidth: '100px' }} header="Observaciones" />
                    <Column field="4" style={{ minWidth: '200px' }} header="Ingresado Por" />
                    <Column body={renderTipoColumn} style={{ minWidth: '50px' }} header="Estado" />
                    <Column field="7" style={{ minWidth: '150px' }} header="Procesado Por" />
                    <Column field="9" style={{ minWidth: '10px' }} header="Obs" />
                    <Column field="10" style={{ minWidth: '200px' }}
                        header="Responsable"
                        body={(rowData) => {
                            return rowData['10'] ? rowData['10'] : 'Sin Asignar';
                        }} />
                    <Column field="16" style={{ minWidth: '100px' }} header="Region" />
                </DataTable>
            </div>
        );
    }




    //Carga de Datos Paginados en Exel
    const cargarDatosexel = async () => {
        try {
            const usuario = null;
            const filusuario = false;
            let allData = [];
            for (let page = 0; page < totalPages; page++) {
                let response;
                response = await procesarlistasws.listarProcesar(
                    selectedEmpresa, proveedor, responsable, selectedEstado, usuario, filusuario,
                    page,
                    rowsPerPage
                );
                if (response && response.data) {
                    allData = [...allData, ...response.data];
                    //console.log(allData);
                } else {
                    throw new Error(response?.data?.message || 'Error desconocido');
                }
                setLoading(true);
            }

            if (allData == null || allData.length == 0) {
                showWarnexe();
            } else {

                setLoading(false);
                const wb = XLSX.utils.book_new();
                const ws = XLSX.utils.aoa_to_sheet([
                    [
                        "Fecha",
                        "Lista",
                        "Porveedor",
                        "Observaciones",
                        "Ingresado Por",
                        "Estado",
                        "Procesado Por",
                        "Obs",
                        "Responsable",
                        "Region"
                    ],
                    ...allData.map(item => {
                        let tipoValue = '';
                        if (item[3] === 1) {
                            tipoValue = "Creado";
                        } else if (item[3] === 2) {
                            tipoValue = "Procesado";
                        } else if (item[3] === 3) {
                            tipoValue = "Procesado";
                        } else if (item[3] === 4) {
                            tipoValue = "Procesado";
                        } else if (item[3] === 5) {
                            tipoValue = "Procesado";
                        } else if (item[3] === 7) {
                            tipoValue = "Muestreo Competitivo";
                        } else if (item[3] === 9) {
                            tipoValue = "Anulado";
                        }
                        return [
                            item[0],
                            item[1],
                            item[2],
                            item[3],
                            tipoValue,
                            item[4],
                            item[7],
                            item[9],
                            item[10],
                            item[16],
                        ]
                    }),
                ]);
                ws['A1'].s = { halign: 'center', valign: 'center' };

                XLSX.utils.book_append_sheet(wb, ws, 'ReporteVentas');
                XLSX.writeFile(wb, 'ReporteVentas.xlsx');
                exelcreado();
            }
        } catch (error) {
            setLoading(false);
            setError(error.message || 'Error desconocido');
            setPosition('top');

        }
    };

    const Generarbusqueda = (vari1, vari2, vari3, vari4) => {
        const url = `https://www.gerardoortiz.com/gosap/prov/listaProcesa.jsf?id=dbmayor-${vari1}-${vari2}-${vari3}-${vari4}`;
        window.open(url, "_blank");
    };

    //Carga de el exel por todos los centros anidados.
    const generarExcelpropio = () => {
        setLoading(true);
        const tamanoLote = 80000;


        let startIndex = 0;
        let wb = XLSX.utils.book_new();

        const generarSiguienteLote = () => {
            const endIndex = startIndex + tamanoLote;
            let lote = DataReporteventasCentros.slice(startIndex, endIndex);
            lote = lote.map((dataArray) => {

                if (dataArray[31] === "B" && dataArray[14].includes("CORAL")) {

                    dataArray[14] = dataArray[14].replace("CORAL", "BIKESHOP");
                }
                return dataArray;
            });

            if (lote.length === 0) {

                setLoading(false);
                XLSX.writeFile(wb, 'ReporteVentas.xlsx', { bookType: 'xlsx', bookSST: false, type: 'base64' });
                exelcreado();
                return;
            }

            const ws = XLSX.utils.aoa_to_sheet([
                [
                    "Recap",
                    "Lote",
                    "Bin",
                    "Factura",
                    "Fecha",
                    "Codigo/tipo/nombre",
                    "Total",
                    "Otros",
                    "Iva",
                    "Val Recap",
                    "Descripción",
                    "#Tarjeta",
                    "Tipo pago",
                    "Autorización",
                    "Voucher",
                    "Forma pago",
                    "Tipo diferido",
                    "Plazo",
                    "Meses gracia",
                    "Descripción",
                    "Código Tcredito",
                    "Nombre marca",
                    "Tipo pago",
                    "Red",
                    "Respuesta",
                    "Grupo tarjeta"
                ],
                ...lote.map(item => [
                    item[2],
                    item[3],
                    item[4],
                    item[5],
                    item[6],
                    item[13],
                    item[9],
                    item[10],
                    item[11],
                    item[12],
                    item[14],
                    item[15],
                    item[16],
                    item[17],
                    item[19],
                    item[20],
                    item[21],
                    item[22],
                    item[23],
                    item[24],
                    item[25],
                    item[26],
                    item[27],
                    item[28],
                    item[29],
                    item[30],
                ]),
            ]);

            ws['A1'].s = { halign: 'center', valign: 'center' };

            XLSX.utils.book_append_sheet(wb, ws, `Pagina ${startIndex / tamanoLote + 1}`);


            startIndex = endIndex;


            setTimeout(generarSiguienteLote, 1000);
        };

        generarSiguienteLote();
    };



    const estado = [
        { label: 'Todos', value: '' },
        { label: 'Pendientes', value: 3 },
        { label: 'Procesados', value: 1 },
    ];

    const conexion = [
        { label: 'Gerardo', value: '' }
    ];

    const empresa = [
        { label: 'GERARDO ORTIZ & HIJOS CIA LTDA', value: 20 }
    ];


    //Mensajes Mostrar
    const showWarnexe = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'No hay datos existentes' })
    }

    const showrangofechas = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'Debe Ingresar un rago de fechas' })
    }

    const showrangocentro = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'Debe seleccionar un centro' })
    }

    const exccesofecha = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'A excedido el numero maximo de diferencia de 21 días.' })
    }

    const exelcreado = () => {
        toast.current.show({ severity: 'success', summary: 'Success Message', detail: 'Excel generado' })
    }


    //Activador de Espera Dailog Recarga
    const [loading, setLoading] = useState(false);



    //Metodo Para boton Filtro Trar Datos Filtrados
    const cargaDatos = async () => {
        setLoading(true);
        const usuario = null;
        const filusuario = false;
        const response1 = await procesarlistasws.listarProcesar(selectedEmpresa, proveedor, responsable, selectedEstado, usuario, filusuario, currentPage, rowsPerPage);
        const response = await procesarlistasws.listarProcesarPaginacion(selectedEmpresa, proveedor, responsable, selectedEstado, usuario, filusuario, currentPage, rowsPerPage);
        if (response1) {
            setProcesarListas(response1);
            //console.log(response1);
            //console.log(response);
            const pageSize = rowsPerPage;
            const totalCount = response.rowCount;
            const totalPages = Math.ceil(totalCount / pageSize);
            setTotalRecords(response.rowCount);
            setTotalPages(totalPages);
            setLoading(false);
        }
    }


    //Inputs y Varibles de entrada Para Busquea
    const handleInputChangeProveedor = (event) => {
        const value = event.target.value;
        const proveedorValue = value.trim() !== '' ? value : "";
        setProveedor(proveedorValue);
    };

    const handleInputChangeResponsable = (event) => {
        const value = event.target.value;
        const responsableValue = value.trim() !== '' ? value : "";
        setResponsable(responsableValue);
    };

    const handleEstadoChange = (e) => {
        setSelectedEstado(e.value ? e.value : "");
    };

    const handleConexionChange = (e) => {
        setSelectedConexion(e.value ? e.value : null);
    };

    const handleEmpresaChange = (e) => {
        setSelectedEmpresa(e.value ? e.value : null);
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
                                <span className="Fs20 FontBold">Autorización de Listas</span>
                                <button
                                    id="FiltrarReporteEstadoCuenta"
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
                                maxWidth: '250px',
                                border: isSelecionarCliked ? '2px solid black' : '1px solid #808080',
                                borderRadius: '3px',
                                top: '1px',

                            }}>
                                <Dropdown
                                    autoComplete="off"
                                    aria-hidden="true"
                                    className="w-full md:w-60rem"
                                    style={{ backgroundColor: "#ffffff", height: "36px" }}
                                    value={selectedConexion}
                                    options={conexion}
                                    onChange={handleConexionChange}
                                    optionLabel="label"
                                    placeholder="Gerardo"
                                    id="nivelcat2"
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

                            }}>

                                <Dropdown
                                    autoComplete="off"
                                    aria-hidden="true"
                                    className="w-full md:w-60rem"
                                    style={{ backgroundColor: "#ffffff", height: "36px" }}
                                    value={selectedEmpresa}
                                    options={empresa}
                                    onChange={handleEmpresaChange}
                                    optionLabel="label"
                                    placeholder="GERARDO ORTIZ & HIJOS CIA LTDA"
                                    id="nivelcat3"
                                    filter={true}
                                />
                            </span>
                            &nbsp;
                            &nbsp;
                            <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                <input
                                    id="input1"
                                    className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${proveedor ? 'ui-state-filled' : ''}`}
                                    value={proveedor !== null ? proveedor : ''}
                                    onChange={handleInputChangeProveedor}
                                    onKeyDown={(event) => Validacion.allowOnlyLetters(event)}
                                    onPaste={(event) => Validacion.allowOnlyLetters(event)}
                                    style={{ width: '100%' }}

                                />
                                <label className={proveedor ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Proveedor</label>
                            </span>

                            &nbsp;
                            &nbsp;

                            <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                <input
                                    id="input1"
                                    className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${responsable ? 'ui-state-filled' : ''}`}
                                    value={responsable !== null ? responsable : ''}
                                    onChange={handleInputChangeResponsable}
                                    onKeyDown={(event) => Validacion.allowOnlyLetters(event)}
                                    onPaste={(event) => Validacion.allowOnlyLetters(event)}
                                    style={{ width: '100%' }}

                                />
                                <label className={responsable ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Responsable</label>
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

                        </div>

                    </div>
                    &nbsp;

                    &nbsp;
                    <DataTablaar dataar={DataProcesarListas.data} loading={loading} onPageChange={onPageChange} />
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

export default ProcesarListas;
