
import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import "../assets/theme/indigo/theme-light.css";
import * as XLSX from 'xlsx';
import { Panel } from 'primereact/panel';
import { Card } from 'primereact/card';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';
import { ReporteVentasCoralesIntermediaws } from '../serviceIntermedia/ReporteVentasCoralesIntermediaws';
import { InventarioConteoCabeceraIntermediaws } from '../serviceIntermedia/InventarioConteoCabecera';
import { Calendar } from 'primereact/calendar';
import { ToggleButton } from 'primereact/togglebutton';
import { InputText } from 'primereact/inputtext';
import { Ef25mmws } from '../serviceEf25mmws/Ef25mmws';
import { Checkbox } from 'primereact/checkbox';
import { InventarioConteoResumenIntermediaws } from '../serviceIntermedia/InvetarioConteoResumen';
import { InventarioConteoDetalleIntermediaws } from '../serviceIntermedia/InventarioConteoDetalle';
import * as Validacion from './Validacion'; 
const InventarioConteo = ({ usuarioUppercase }) => {
    const [position, setPosition] = useState('center');
    const [loading, setLoading] = useState(false);
    const [detalleVisible, setDetalleVisible] = useState(false);
    const [isSelecionarCliked, setIsSelecionarCliked] = useState(false);
    const repoteventascorales = new ReporteVentasCoralesIntermediaws();
    const [listalogistica, setlistalogistica] = useState([]);
    const [listasociedades, setlistasociedades] = useState([]);
    const today = new Date(); // Obtiene la fecha actual
    const lastWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7);
    const [fechaini, setFechaini] = useState(lastWeek);
    const [fechafin, setFechafin] = useState(today);
    const [listaCentros, setlistaCentros] = useState([]);
    const [listaCentrosD, setlistaCentrosD] = useState([]);
    const [listaAlmacenes, setlistaAlmacenes] = useState([]);
    const [listaAlmacencentro, setListaAlmacencentro] = useState([]);
    const [listaAlmacencentroD, setListaAlmacencentroD] = useState([]);
    const [dialogApertura, setDialogApertura] = useState(false);
    const [contadorValue, setContadorValue] = useState('');
    const [observacionesValue, setObservacionesValue] = useState('');
    const [dropdownZona, setDropdownZona] = useState(null);
    const [dropdownMueble, setDropdownMueble] = useState(null);
    const [tipocentroseleccionadoD, setTipocentroseleccionadoD] = useState("");
    const [centroseleccionadocentro, setCentroseleccionadocentro] = useState("");
    const [centroseleccionadocentroD, setCentroseleccionadocentroD] = useState("");
    const [empresaseleccionadosociedadD, setEmpresaseleccionadosociedadD] = useState("");
    const [descripcionseleccionadocentroD, setDescripcioneleccionadocentroD] = useState("");
    const [codigoAlmacenseleccionado, setCodigoAlmacenseleccionado] = useState("");
    const [sucursalSeleccionadocentroD, setSucursalSeleccionadocentroD] = useState("");
    const [sociedadseleccionadosociedad, setSociedadseleccionadosociedad] = useState("");
    const [sociedadseleccionadosociedadD, setSociedadseleccionadosociedadD] = useState("");
    const [descripcionAlmacenseleccionado, setDescripcionAlmacenseleccionado] = useState("");
    const [bodegaAlmacenseleccionado, setBodegaAlmacenseleccionado] = useState("");
    const [sociedadSeleccionado, setSociedadSeleccionado] = useState('');
    const [sociedadSeleccionadoD, setSociedadSeleccionadoD] = useState('');
    const [centroSeleccionado, setCentroSeleccionado] = useState('');
    const [centroSeleccionadoD, setCentroSeleccionadoD] = useState('');
    const [alamacenSeleccionado, setAlmacenSeleccionado] = useState('');
    const toast = useRef(null);
    const [conteo, setConteo] = useState(null);
    const inteventarioConteoCabws = new InventarioConteoCabeceraIntermediaws();
    const inteventarioDetalleCabws = new InventarioConteoDetalleIntermediaws();
    const inventarioConteoResumenIntermediaws = new InventarioConteoResumenIntermediaws();
    const ef25mmws = new Ef25mmws();
    const [dataListaConteo, setDataListaConteo] = useState([]);
    const [dataListaDetalleConteo, setDataListaDetalleConteo] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [currentPage2, setCurrentPage2] = useState(0);
    const [rowsPerPage2, setRowsPerPage2] = useState(5);
    const [checkedValue, setCheckedValue] = useState(0);
    const [searchText, setSearchText] = useState('');



    const onPageChange = (event) => {
        const newPage = Math.floor(event.first / event.rows);
        setLoading(true);
        setRowsPerPage(event.rows);
        setCurrentPage(newPage);
        cargaDatos();
    };

    //Botones para la tabla.
    const paginatorLeft = <i />;
    const paginatorRight = <i />;


    //Creación de la tabla 
    const DataTablaar = ({ dataar }) => {
        const [totalRecords, setTotalRecords] = useState(dataar.length);
        const [estadoGrabacion, setEstadoGrabacion] = useState({});
        const [editedCantidad, setEditedCantidad] = useState({});
        const [selectedConteoDet, setSelectedConteoDet] = useState(null);
        const [loading, setLoading] = useState(false);

        useEffect(() => {
            // Inicializar estadoGrabacion con valores de la consulta
            const initialEstadoGrabacion = {};
            dataar.forEach((rowData) => {
                initialEstadoGrabacion[rowData.entero1] = rowData.entero3;
            });
            setEstadoGrabacion(initialEstadoGrabacion);
        }, [dataar]);

        const onPageChange = (event) => {
            setLoading(true);
            setTimeout(() => {
                setCurrentPage(event.first / event.rows);
                setRowsPerPage(event.rows);
                setLoading(false);
            }, 900);
        };
        const captureValue = (event, value) => {
            event.preventDefault();
            verDetalle(value);
            setLoading(true);
        };
        const btnEditar = (rowData) => (
            <i
                className="pi pi-pencil"
                onClick={(e) => handleEditar(e, rowData)}
                style={{ fontSize: '1.5em', cursor: 'pointer' }}
            />
        );
        const handleEditar = (event, rowData) => {
            setSelectedConteoDet(rowData.entero1);
            const estado = estadoGrabacion[rowData.entero1];
            UpdateDetalle2(rowData.entero1, estado);
        };

        const toggleTemplate = (rowData) => (
            <ToggleButton
                checked={estadoGrabacion[rowData.entero1] === 1}  // Cambiar la condición a 1 en lugar de 0
                onChange={(e) => handleToggleChange(e, rowData)}
                onIcon="pi pi-check"
                offIcon="pi pi-times"
                onLabel="Abierto"
                offLabel="Cerrado"
            />
        );

        const handleToggleChange = (event, rowData) => {
            const newEstado = event.value ? 1 : 0;
            setEstadoGrabacion(prevEstado => ({ ...prevEstado, [rowData.entero1]: newEstado }));
        };

        const buttonTemplate = (rowData) => (
            <i
                className="pi pi-arrow-circle-right"
                onClick={(e) => captureValue(e, rowData.entero1)}
                style={{ fontSize: '1.5em', cursor: 'pointer' }} // Ajusta el tamaño aquí
            />
        );

        return (
            <div>
                <DataTable value={dataar}
                    paginator
                    totalRecords={totalRecords}
                    onPage={onPageChange}
                    rows={rowsPerPage}
                    first={currentPage * rowsPerPage}
                    rowsPerPageOptions={[10, 100, 500, 1000]}
                    paginatorPosition="both"
                    paginatorLeft={paginatorLeft} paginatorRight={paginatorRight}
                    paginatorTemplate={`CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown`}
                    currentPageReportTemplate={`Registros ${currentPage * rowsPerPage + 1} - ${Math.min((currentPage + 1) * rowsPerPage, totalRecords)} de ${totalRecords}`}
                >
                    <Column body={btnEditar} header="Editar" style={{ minWidth: '50px' }} />
                    <Column body={buttonTemplate} header="Detalle" style={{ minWidth: '50px' }} />
                    <Column field={"entero1"} style={{ minWidth: '50px' }} header="Conteo" />
                    <Column field="sociedad" style={{ minWidth: '300px' }} header="Sociedad" />
                    <Column field="centro" style={{ minWidth: '400px' }} header="Centro" />
                    <Column field="entero2" style={{ minWidth: '100px' }} header="Sucursal" />
                    <Column field="almacen" style={{ minWidth: '100px' }} header="Almacen" />
                    <Column field="material" style={{ minWidth: '100px' }} header="Zona" />
                    <Column field="nombre" style={{ minWidth: '100px' }} header="Mueble" />
                    <Column field="fecha" style={{ minWidth: '200px' }} header="Fecha Emisión" />
                    <Column body={toggleTemplate} style={{ minWidth: '100px' }} header="Estado" />
                </DataTable>
                <Dialog visible={loading} modal closable={false} showHeader={false} style={{ width: '50px', height: '53px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div className="d-flex justify-content-center align-items-center h-100" style={{ borderRadius: '4px' }}>
                        <i className="pi pi-spin pi-spinner loading-icon" aria-hidden="true" style={{ transform: 'scale(0.5)', marginTop: '18px' }}></i>
                    </div>
                </Dialog>
            </div>
        );
    };


    const UpdateDetalle2 = (conteoId, estadoConteo) => {
        const usuario = usuarioUppercase;
        const fechamodifica = new Date();
        const fechaFormateadaini = `${fechamodifica.getFullYear()}-${(fechamodifica.getMonth() + 1).toString().padStart(2, '0')}-${fechamodifica.getDate().toString().padStart(2, '0')} ${fechamodifica.getHours().toString().padStart(2, '0')}:${fechamodifica.getMinutes().toString().padStart(2, '0')}:${fechamodifica.getSeconds().toString().padStart(2, '0')}`;
        inteventarioConteoCabws.invConteUpdateEstado(conteoId, estadoConteo, usuario, fechaFormateadaini).then((response) => {
            const data = response.data;
            if (data && data.status === 1) {
                const objectString = response.data.object;
                const objectList = JSON.parse(objectString);
                setLoading(false);
                update();
                cargaDatos();
            } else {
                erroPersonalizado(data.message);
                setLoading(false);
            }
        });
    }


    const DataTablaarDetalle = ({ dataar }) => {
        const [totalRecords2, setTotalRecords2] = useState(dataar.length);
        const [loading, setLoading] = useState(false);
        const [estadoGrabacion, setEstadoGrabacion] = useState({});
        const [editedCantidad, setEditedCantidad] = useState({});
        const [selectedConteoDet, setSelectedConteoDet] = useState(null);

        useEffect(() => {
            // Otras acciones que desees realizar con el nuevo valor de editedCantidad
        }, [editedCantidad, estadoGrabacion]);

        const onPageChange = (event) => {
            setLoading(true);
            setSearchText(''); // Limpiar el valor de búsqueda al cambiar de página
            setTimeout(() => {
                setCurrentPage2(event.first / event.rows);
                setRowsPerPage2(event.rows);
                setLoading(false);
            }, 900);
        };
        

        const captureValue2 = (event, value) => {
            event.preventDefault();
        };

        const btnEditar = (rowData) => (
            <i
                className="pi pi-pencil"
                onClick={(e) => handleEditar(e, rowData)}
                style={{ fontSize: '1.5em', cursor: 'pointer' }}
            />
        );


        const handleCantidadChange = (event, rowData) => {
            const { value } = event.target;
            setEditedCantidad((prevEditedCantidad) => ({
                ...prevEditedCantidad,
                [rowData.conteoDet]: value,
            }));
            setEstadoGrabacion((prevEstadoGrabacion) => ({
                ...prevEstadoGrabacion,
                [rowData.conteoDet]: rowData.estadoGrabacion,
            }));
        };

        const handleEditar = (event, rowData) => {
            setSelectedConteoDet(rowData.conteoDet);
            const cantidad = editedCantidad[rowData.conteoDet] || rowData.cantidad;
            const estado = estadoGrabacion[rowData.conteoDet] || rowData.estadoGrabacion;
            UpdateDetalle(rowData.conteoDet, cantidad, estado);
        };

        const inputTemplate = (rowData) => (
            <InputText
                type="text"
                value={editedCantidad[rowData.conteoDet] || rowData.cantidad}
                onChange={(e) => handleCantidadChange(e, rowData)}
            />
        );
        const filterData = () => {
            return dataar.filter((item) => item.codigoArticulo.includes(searchText));
        };
        return (
            <div>
                <DataTable
                    value={filterData()}
                    paginator
                    totalRecords={totalRecords2}
                    onPage={onPageChange}
                    rows={rowsPerPage2}
                    first={currentPage2 * rowsPerPage2}
                    rowsPerPageOptions={[5, 10, 100]}
                    paginatorPosition="both"
                    paginatorLeft={paginatorLeft}
                    paginatorRight={paginatorRight}
                    paginatorTemplate={`CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown`}
                    currentPageReportTemplate={`Registros ${currentPage2 * rowsPerPage2 + 1} - ${Math.min(
                        (currentPage2 + 1) * rowsPerPage2,
                        totalRecords2
                    )} de ${totalRecords2}`}
                >
                    <Column body={btnEditar} header="Editar" style={{ minWidth: '50px' }} />
                    <Column field="codigoArticulo" style={{ minWidth: '100px' }} header="Articulo" />
                    <Column field="tArticulo.descripcion" style={{ minWidth: '100px' }} header="Descripción" />
                    <Column field="barra" style={{ minWidth: '100px' }} header="Barra" />
                    <Column field="presentacion" style={{ minWidth: '50px' }} header="Unidad" />
                    <Column body={inputTemplate} header="Cantidad" style={{ minWidth: '100px' }} />
                    <Column field="stockSap" style={{ minWidth: '50px' }} header="Stock Sap" />
                    <Column
                        field="estadoGrabacion"
                        header="Estado"
                        style={{ minWidth: '100px' }}
                        body={(rowData) => (rowData.estadoGrabacion === 1 ? 'Abierto' : 'Cerrado')}
                    />

                </DataTable>
                <Dialog
                    visible={loading}
                    modal
                    closable={false}
                    showHeader={false}
                    style={{ width: '50px', height: '53px', borderRadius: '4px', overflow: 'hidden' }}
                >
                    <div className="d-flex justify-content-center align-items-center h-100" style={{ borderRadius: '4px' }}>
                        <i
                            className="pi pi-spin pi-spinner loading-icon"
                            aria-hidden="true"
                            style={{ transform: 'scale(0.5)', marginTop: '18px' }}
                        ></i>
                    </div>
                </Dialog>
            </div>
        );
    };




    const UpdateDetalle = (conteodet, cantidad, estado) => {
        if (estado == 1) {
            inteventarioDetalleCabws.actualizarCantidadPorConteoDet(conteodet, cantidad).then((response) => {
                const data = response.data;
                if (data && data.status === 1) {
                    const objectString = response.data.object;
                    const objectList = JSON.parse(objectString);
                    setLoading(false);
                    update();
                } else {
                    erroPersonalizado(data.message);
                    setLoading(false);
                }
            });
        } else {
            estadoproceso();
        }
    }

    const verDetalle = (valor) => {
        setPosition('top');
        setDetalleVisible(true);
        inteventarioDetalleCabws.listarDetalleConteo(valor).then((response) => {
            const data = response.data;
            if (data && data.status === 1) {
                const objectString = response.data.object;
                const objectList = JSON.parse(objectString);
                setDataListaDetalleConteo(objectList);
                setLoading(false);
                const centrosList = objectList.map(item => item.invConteoCabecera.centro);
                const codigoList = objectList.map(item => item.tArticulo.codigo);
            } else {
                erroPersonalizado(data.message);
                setLoading(false);
            }
        });
    }

    //Mensajes Mostrar
    const exitoSave = () => {
        toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Conteo Generado' })
    }

    const update = () => {
        toast.current.show({ severity: 'success', summary: 'Editado', detail: 'Registro Modificado' })
    }

    const procesoCancelado = () => {
        toast.current.show({ severity: 'info', summary: 'Información ', detail: 'Proceso Cancelado' })
    }
    const estadoproceso = () => {
        toast.current.show({ severity: 'info', summary: 'Información ', detail: 'El Conteo debe estar Activo' })
    }
    const erroSave = () => {
        toast.current.show({ severity: 'error', summary: 'Error ', detail: 'Campos incompletos' })
    }
    const showWarn = () => {
        toast.current.show({ severity: 'warn', summary: 'Advertencia', detail: 'Debe ingresar una fecha' })
    }

    const exccesofecha = () => {
        toast.current.show({ severity: 'warn', summary: 'Advertencia', detail: 'A excedido el numero maximo de diferencia de 31 días.' })
    }

    const erroPersonalizado = (detalle) => {
        toast.current.show({
            severity: 'error',
            summary: 'Error de Respuesta',
            detail: detalle,
            life: 6000,
            style: { maxHeight: '900px', overflowY: 'auto' }
        });
    };



    //Metodo Para boton Filtro Trar Datos Filtrados
    const cargaDatos = async () => {
        setLoading(true);
        const usuario = usuarioUppercase;
        const centro = centroseleccionadocentro;
        const sociedad = sociedadseleccionadosociedad;
        const estados = checkedValue;
        if (fechaini == null || fechafin == null) {
            showWarn();
            setLoading(false);
        } else {
            const diasLimite = 31;
            const diferenciaDias = Math.abs((fechafin - fechaini) / (1000 * 60 * 60 * 24));
            if (diferenciaDias > diasLimite) {
                exccesofecha();
                setLoading(false);
            } else {
                const fechaFormateadaini = `${fechaini.getFullYear()}-${(fechaini.getMonth() + 1).toString().padStart(2, '0')}-${fechaini.getDate().toString().padStart(2, '0')} ${fechaini.getHours().toString().padStart(2, '0')}:${fechaini.getMinutes().toString().padStart(2, '0')}:${fechaini.getSeconds().toString().padStart(2, '0')}`;
                const fechaFormateadafin = `${fechafin.getFullYear()}-${(fechafin.getMonth() + 1).toString().padStart(2, '0')}-${fechafin.getDate().toString().padStart(2, '0')} 00:00:00`;

                inteventarioConteoCabws.invConteCabListar(centro, usuario, conteo, sociedad, fechaFormateadaini, fechaFormateadafin, estados).then((response) => {
                    const data = response.data;
                    if (data && data.status === 1) {
                        const objectString = response.data.object;
                        const objectList = JSON.parse(objectString);
                        setDataListaConteo(objectList)
                        setLoading(false);
                    } else {
                        erroPersonalizado(data.message);
                        setLoading(false);
                    }
                });
            }
        }
    }


    const crearConteo = async () => {
        setDialogApertura(true);
    };


    const guardarCoteo = () => {
        const sucursal = sucursalSeleccionadocentroD;
        const empresa = empresaseleccionadosociedadD;
        const centro = centroseleccionadocentroD;
        const almacen = codigoAlmacenseleccionado;
        const zona = dropdownZona;
        const mueble = dropdownMueble;
        const referencia = contadorValue;
        const observacion = observacionesValue;
        const usuario = usuarioUppercase;
        const estadoconteo = 1;
        if (!sucursal || sucursal === "" ||
            !empresa || empresa === "" ||
            !centro || centro === "" ||
            !almacen || almacen === "" ||
            !zona || zona === "" ||
            !mueble || mueble === "" ||
            !referencia || referencia === "" ||
            !observacion || observacion === "" ||
            !usuario || usuario === "") {
            erroSave();
        } else {
            inteventarioConteoCabws.invConteCabSave(sucursal, empresa, centro, almacen, zona, mueble, referencia, observacion, usuario, estadoconteo).then((response) => {
                const data = response.data;
                if (data && data.status === 1) {
                    exitoSave();
                    limpiarDialog();
                    setDialogApertura(false);
                    cargaDatos();
                } else {
                    erroPersonalizado(data.message);
                }

            });
        }
    };

    const cancelarCoteo = () => {
        limpiarCerrarDialog();
        setDialogApertura(false);
        procesoCancelado();
    };

    const footerContent = (
        <div>
            <Button style={{ backgroundColor: 'red', color: 'white' }} label="CANCELAR" onClick={cancelarCoteo} icon="pi pi-times" className="p-button-text" />
            <Button style={{ backgroundColor: '#0d368b', color: 'white' }} label="CREAR" onClick={guardarCoteo} icon="pi pi-check" className="p-button-text" />
        </div>
    );
    const limpiarcampos = async () => {
        setDialogApertura(false);
        setContadorValue('');
        setObservacionesValue('');
        setAlmacenSeleccionado(null);
        setDropdownZona(null);
        setDropdownMueble(null);
        setCentroSeleccionado('');
        setCentroseleccionadocentro('');
        setSociedadSeleccionado('');
        setConteo(null);
        setListaAlmacencentro([]);
        setlistaCentros([]);
        setSociedadseleccionadosociedad('');
        const today = new Date();
        const lastWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7);
        setFechafin(today);
        setFechaini(lastWeek);
    };

    const limpiarDialog = async () => {
        setObservacionesValue('');
        setContadorValue('');
        setAlmacenSeleccionado(null);
        setDropdownZona(null);
        setDropdownMueble(null);
        setCentroSeleccionadoD('');
        setCentroseleccionadocentroD('');
        setSociedadSeleccionadoD('');
        setListaAlmacencentro([]);
        setlistaCentrosD([]);
        setDescripcioneleccionadocentroD('');
        setSociedadseleccionadosociedadD('');
        setTipocentroseleccionadoD('');
    };

    const limpiarCerrarDialog = async () => {
        setDialogApertura(false);
        setObservacionesValue('');
        setAlmacenSeleccionado(null);
        setDropdownZona(null);
        setDropdownMueble(null);
        setCentroSeleccionadoD('');
        setCentroseleccionadocentroD('');
        setSociedadSeleccionadoD('');
        setListaAlmacencentro([]);
        setlistaCentrosD([]);
        setDescripcioneleccionadocentroD('');
        setSociedadseleccionadosociedadD('');
        setTipocentroseleccionadoD('');

    };


    useEffect(() => {
        const sucursal = "";
        const sociedad = "";
        const centrol = "";
        const nombreCentro = "";
        const tipoCentro = "";
        const usuario = usuarioUppercase;
        inteventarioConteoCabws.listarSociedadesUsuario(usuario).then((data) => {
            setlistasociedades(data);

        })
        repoteventascorales.listarCentroLogisticoAlmacen(sucursal, sociedad, centrol, nombreCentro, tipoCentro)
            .then((data) => {
                const uniqueArrayA = [...new Set(data.map(item => JSON.stringify(item.objectoA)))].map(str => JSON.parse(str));
                const uniqueArrayB = [...new Set(data.map(item => JSON.stringify(item.objectoB)))].map(str => JSON.parse(str));
                setlistalogistica(uniqueArrayA);

                setlistaAlmacenes(uniqueArrayB);

            })
            .catch((error) => {
                console.error('Error:', error);
            });
    }, []);


    //Inputs y Varibles de entrada Para Busquea
    const handleInputChangeConteo = (event) => {
        const value = event.target.value;
        const conteoValue = value.trim() !== '' ? value : null;
        setConteo(conteoValue);
    };


    const handleSelectChangeS = (event) => {
        const selectedSociedad = event.value;
        if (!selectedSociedad) {
            setSociedadSeleccionado(null);
            setSociedadseleccionadosociedad(null);
            setlistaCentros([]);
            return;
        }
        setSociedadSeleccionado(selectedSociedad);
        const selectedSociedadData = listasociedades.find(item => item.codigoSociedad === selectedSociedad.codigoSociedad);
        if (selectedSociedadData) {
            const sociedadseleccionado = selectedSociedadData.codigoSociedad;
            setSociedadseleccionadosociedad(sociedadseleccionado);
            const listalogisticas = listalogistica.filter(
                (centro) => centro.id.codigoSociedad === sociedadseleccionado
            );
            setlistaCentros(listalogisticas);
        }
    };

    const handleSelectChange = (event) => {
        const selectedCentro = event.value;
        if (!selectedCentro) {
            setCentroSeleccionado(null);
            setCentroseleccionadocentro(null);
            setListaAlmacencentro([]);
            return;
        }
        setCentroSeleccionado(selectedCentro);
        const selectedCentroData = listalogistica.find(item => item.id.codigoCentro === selectedCentro.id.codigoCentro);

        if (selectedCentroData) {
            const centroseleccionado = selectedCentroData.id.codigoCentro;
            setCentroseleccionadocentro(centroseleccionado);
        }
    };

    const handleSelectChangeDialogS = (event) => {
        const selectedSociedadDialog = event.value;
        if (!selectedSociedadDialog) {
            setSociedadSeleccionadoD(null);
            setSociedadseleccionadosociedadD(null);
            setEmpresaseleccionadosociedadD(null);
            setlistaCentrosD([]);
            return;
        }
        setSociedadSeleccionadoD(selectedSociedadDialog);
        const selectedSociedadDataD = listasociedades.find(item => item.codigoSociedad === selectedSociedadDialog.codigoSociedad);
        if (selectedSociedadDataD) {
            const sociedadseleccionado = selectedSociedadDataD.codigoSociedad;
            const empresacodigo = selectedSociedadDataD.empCodigo;
            setSociedadseleccionadosociedadD(sociedadseleccionado);
            setEmpresaseleccionadosociedadD(empresacodigo);
            const listalogisticasD = listalogistica.filter(
                (centro) => centro.id.codigoSociedad === sociedadseleccionado
            );
            setlistaCentrosD(listalogisticasD);
        }
    };

    const handleSelectChangeDialogC = (event) => {
        const selectedCentroD = event.value;
        if (!selectedCentroD) {
            setCentroSeleccionadoD(null);
            setCentroseleccionadocentroD(null);
            setDescripcioneleccionadocentroD(null);
            setTipocentroseleccionadoD(null);
            setSucursalSeleccionadocentroD(null);
            setListaAlmacencentroD([]);
            return;
        }
        setCentroSeleccionadoD(selectedCentroD);
        const selectedCentroDataD = listalogistica.find(item => item.id.codigoCentro === selectedCentroD.id.codigoCentro);

        if (selectedCentroDataD) {
            const centroseleccionado = selectedCentroDataD.id.codigoCentro;
            const descripcioncentro = selectedCentroDataD.descripcionCentro;
            const tipocentro = selectedCentroDataD.tipoCentroLogistico;
            const sucursalcentro = selectedCentroDataD.sucCodigo;
            setCentroseleccionadocentroD(centroseleccionado);
            setDescripcioneleccionadocentroD(descripcioncentro);
            setTipocentroseleccionadoD(tipocentro);
            setSucursalSeleccionadocentroD(sucursalcentro);
            const listaAlmacencentro = listaAlmacenes.filter(
                (almacen) => almacen.id.codigoCentro === centroseleccionado && (almacen.id.codigoAlmacen === '0001' || almacen.id.codigoAlmacen === '0002')
            );
            setListaAlmacencentro(listaAlmacencentro);
        }
    };


    const handleSelectChange2 = (event) => {
        const selectedAlmacen = event.value;
        setAlmacenSeleccionado(selectedAlmacen);
        const selectedAlmacenData = listaAlmacencentro.find(item => item.id.codigoAlmacen === selectedAlmacen.id.codigoAlmacen);
        if (selectedAlmacenData) {
            const bodCodigo = selectedAlmacenData.bodCodigo;
            const descripcionAlmacen = selectedAlmacenData.descripcionAlmacen;
            const codigoAlmacen = selectedAlmacenData.id.codigoAlmacen;
            setBodegaAlmacenseleccionado(bodCodigo);
            setDescripcionAlmacenseleccionado(descripcionAlmacen);
            setCodigoAlmacenseleccionado(codigoAlmacen);
        }
    };



    const zona = [];

    for (let i = 1; i <= 500; i++) {
        zona.push({ label: `ZONA# ${i}`, value: ` ZONA ${i}` });
    }

    const muble = [];

    for (let i = 1; i <= 500; i++) {
        muble.push({ label: `MUEBLE# ${i}`, value: ` MUEBLE ${i}` });
    }

    //Inputs y Varibles de entrada Para Busquea
    const handleCheckboxChange = (value) => {
        if (checkedValue === value) {
            setCheckedValue(null);
        } else {
            setCheckedValue(value);
        }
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

    return (
        <div className='layout-wrapper menu-layout-overlay'>
            <div style={{ height: '15px' }}></div>
            <div className='content-layout'>
                <form>
                    <div className="p-col-12">
                        <div >
                            <div >
                                <span className="Fs20 FontBold">Apertura de Conteo</span>
                                <button
                                    id="FiltrarReporteEstadoCuenta"
                                    className="ui-buttonleftinfo ui-widget ui-state-default ui-corner-all ui-button-text-icon-right p-mr-2"
                                    disabled={loading}
                                    type="button"
                                    onClick={limpiarcampos}
                                    role="button"
                                    aria-disabled="false"
                                >
                                    <span className="ui-button-textright ui-c"><i className="ui-button-icon-right ui-icon ui-c pi pi-trash" /> &nbsp;Limpiar</span>
                                </button>
                                <button
                                    id="FiltrarReporteEstadoCuenta"
                                    className="ui-buttonleft ui-widget ui-state-default ui-corner-all ui-button-text-icon-right p-mr-2"
                                    disabled={loading}
                                    type="button"
                                    onClick={crearConteo}
                                    role="button"
                                    aria-disabled="false"
                                >
                                    <span className="ui-button-textright ui-c"><i className="ui-button-icon-right ui-icon ui-c pi pi-plus" /> &nbsp;Crear</span>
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
                                    placeholder="Seleccione Centro"
                                    id="mySelect"
                                    style={{ backgroundColor: "#ffffff", maxHeight: '39px' }}
                                    optionLabel={(option) => `${option.id.codigoCentro} - ${option.descripcionCentro}`}
                                    value={centroSeleccionado}
                                    options={listaCentros}
                                    onChange={handleSelectChange}
                                    filter={true}

                                />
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
                            <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                <input
                                    id="input1"
                                    className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${conteo ? 'ui-state-filled' : ''}`}
                                    value={conteo !== null ? conteo : ''}
                                    onChange={handleInputChangeConteo}
                                    onKeyDown={(event) => Validacion.allowOnlyNumbers(event)}
                                    onPaste={(event) => Validacion.allowOnlyNumbers(event)}
                                    style={{ width: '100%' }}

                                />
                                <label className={conteo ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Conteo</label>
                            </span>

                            &nbsp;
                            &nbsp;
                            <div className="p-field-checkbox">
                                <Checkbox onChange={() => handleCheckboxChange(1)} checked={checkedValue === 1}></Checkbox>
                                <label htmlFor="checkbox" className="p-checkbox-label">&nbsp; Activo</label>
                            </div>

                            &nbsp;
                            &nbsp;
                            <div className="p-field-checkbox">
                                <Checkbox onChange={() => handleCheckboxChange(0)} checked={checkedValue === 0}></Checkbox>
                                <label htmlFor="checkbox" className="p-checkbox-label">&nbsp; Inactivo</label>
                            </div>
                            <span style={{ position: 'relative', top: '-1px' }}>
                                <button
                                    id="FiltrarControl"
                                    className="ui-button ui-widget ui-state-default ui-corner-all ui-button-text-icon-left MarRight10 ui-button-success"
                                    onClick={cargaDatos}
                                    disabled={loading}
                                    type="button"
                                    role="button"
                                    aria-disabled="false"
                                >
                                    <span className="ui-button-text ui-c"><i className="pi pi-search" /> &nbsp;Buscar</span>
                                </button>
                            </span>
                        </div>

                    </div>
                    &nbsp;

                    &nbsp;
                    <DataTablaar dataar={dataListaConteo} loading={loading} onPageChange={onPageChange} />
                </form>


                <Toast ref={toast} />


                <Dialog visible={loading} modal closable={false} showHeader={false} style={{ width: '50px', height: '53px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div className="d-flex justify-content-center align-items-center h-100" style={{ borderRadius: '4px' }}>
                        <i className="pi pi-spin pi-spinner loading-icon" aria-hidden="true" style={{ transform: 'scale(0.5)', marginTop: '18px' }}></i>
                    </div>
                </Dialog>

                <Dialog
                    header="APERTURA DE CONTEO"
                    footer={footerContent}
                    visible={dialogApertura}
                    position={position}
                    style={{ width: '40%', height: '73%' }}
                    onHide={() => limpiarCerrarDialog()}
                >
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                            id="FiltrarReporteEstadoCuenta"
                            className="ui-buttonleftinfo ui-widget ui-state-default ui-corner-all ui-button-text-icon-right p-mr-2"
                            disabled={loading}
                            type="button"
                            onClick={limpiarDialog}
                            role="button"
                            aria-disabled="false"
                        >
                            <span className="ui-button-textright ui-c"><i className="ui-button-icon-right ui-icon ui-c pi pi-trash" /> &nbsp;Limpiar</span>
                        </button>
                    </div>
                    <div style={{ margin: '10px' }}></div>
                    <Card style={{ marginBottom: '20px' }}>
                        <div style={{ display: 'flex', flexDirection: 'row', height: '100%' }}>
                            <Panel header="ESPECIFICACIONES:" style={{ marginRight: '10px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <div style={{ margin: '10px' }}></div>
                                <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                                    <span style={{ marginRight: '10px', fontWeight: 'bold' }}>SOCIEDAD:</span>
                                    <span style={{
                                        position: 'relative',
                                        display: 'inline-block',
                                        maxWidth: '230px',
                                        maxHeight: '39px',
                                        overflow: 'hidden',
                                        borderRadius: '3px',
                                        top: '1px',

                                    }}

                                    >
                                        <Dropdown
                                            autoComplete="off"
                                            aria-hidden="true"
                                            className="w-full md:w-90rem"
                                            placeholder="Seleccione Centro"
                                            id="mySelect"
                                            style={{ backgroundColor: "#ffffff", maxHeight: '39px' }}
                                            optionLabel={(option) => `${option.codigoSociedad} - ${option.descripcionSociedad}`}
                                            value={sociedadSeleccionadoD}
                                            options={listasociedades}
                                            onChange={handleSelectChangeDialogS}
                                            filter={true}

                                        />
                                    </span>
                                </div>
                                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                                    <span style={{ marginRight: '10px', fontWeight: 'bold' }}>CENTRO:</span>
                                    <span style={{
                                        position: 'relative',
                                        display: 'inline-block',
                                        maxWidth: '230px',
                                        maxHeight: '39px',
                                        overflow: 'hidden',
                                        borderRadius: '3px',
                                        top: '1px',

                                    }}

                                    >
                                        <Dropdown
                                            autoComplete="off"
                                            aria-hidden="true"
                                            className="w-full md:w-90rem"
                                            placeholder="Seleccione Centro"
                                            id="mySelect"
                                            style={{ backgroundColor: "#ffffff", maxHeight: '39px' }}
                                            optionLabel={(option) => `${option.id.codigoCentro} - ${option.descripcionCentro}`}
                                            value={centroSeleccionadoD}
                                            options={listaCentrosD}
                                            onChange={handleSelectChangeDialogC}
                                            filter={true}

                                        />
                                    </span>
                                </div>
                            </Panel>
                            <Panel header="UBICACIÓN:" style={{ marginRight: '10px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                                    <span style={{ marginRight: '10px', fontWeight: 'bold' }}>ALMACEN:</span>
                                    <span style={{
                                        position: 'relative',
                                        display: 'inline-block',
                                        maxWidth: '230px',
                                        maxHeight: '39px',
                                        overflow: 'hidden',
                                        borderRadius: '3px',
                                        top: '1px',

                                    }}

                                    >
                                        <Dropdown
                                            autoComplete="off"
                                            aria-hidden="true"
                                            className="w-full md:w-90rem"
                                            id="almacen"
                                            optionLabel={(option) => `${option.id.codigoAlmacen}-${option.descripcionAlmacen} / ${option.id.codigoCentro} / ${option.id.codigoSociedad}`}
                                            value={alamacenSeleccionado}
                                            options={listaAlmacencentro}
                                            onChange={handleSelectChange2}
                                            filter={true}
                                            placeholder="Seleccionar Almacén"

                                        />
                                    </span>
                                </div>
                                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                                    <span style={{ marginRight: '10px', fontWeight: 'bold' }}>ZONA:</span>

                                    <span style={{
                                        position: 'relative',
                                        display: 'inline-block',
                                        maxWidth: '230px',
                                        maxHeight: '39px',
                                        overflow: 'hidden',
                                        borderRadius: '3px',
                                        top: '1px',

                                    }}

                                    >
                                        <Dropdown
                                            autoComplete="off"
                                            aria-hidden="true"
                                            className="w-full md:w-90rem"
                                            style={{ backgroundColor: "#ffffff", maxHeight: '39px' }}
                                            id="zona"
                                            value={dropdownZona}
                                            options={zona}
                                            onChange={(e) => setDropdownZona(e.value)}
                                            optionLabel="label"
                                            placeholder="Seleccionar Zona"

                                        />
                                    </span>
                                </div>
                                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                                    <span style={{ marginRight: '10px', fontWeight: 'bold' }}>MUEBLE:</span>
                                    <span style={{
                                        position: 'relative',
                                        display: 'inline-block',
                                        maxWidth: '230px',
                                        maxHeight: '39px',
                                        overflow: 'hidden',
                                        borderRadius: '3px',
                                        top: '1px',

                                    }}

                                    >
                                        <Dropdown
                                            autoComplete="off"
                                            aria-hidden="true"
                                            className="w-full md:w-90rem"
                                            style={{ backgroundColor: "#ffffff", maxHeight: '39px' }}
                                            id="mueble"
                                            value={dropdownMueble}
                                            options={muble}
                                            onChange={(e) => setDropdownMueble(e.value)}
                                            optionLabel="label"
                                            placeholder="Seleccionar Mueble"

                                        />
                                    </span>
                                </div>
                            </Panel>
                        </div>
                    </Card>


                    <Card style={{ marginBottom: '20px' }}>

                        <Panel header="DESCRIPCIÓN:" style={{ marginRight: '10px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                                <span style={{ marginRight: '10px', fontWeight: 'bold' }}>CONTADORES:</span>
                                <InputTextarea
                                    id="contador"
                                    value={contadorValue}
                                    onChange={(e) => setContadorValue(e.target.value)}
                                    onKeyDown={(event) => Validacion.allowOnlyLetters(event)}
                                    onPaste={(event) => Validacion.allowOnlyLetters(event)}
                                    rows={5}
                                    cols={30}
                                    maxLength={200} 
                                    style={{ width: '500px', height: '50px', resize: 'none' }}
                                />
                            </div>
                            <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                                <span style={{ marginRight: '10px', fontWeight: 'bold' }}>OBSERVACIONES:</span>
                                <InputTextarea
                                    id="observaciones"
                                    value={observacionesValue}
                                    onChange={(e) => setObservacionesValue(e.target.value)}
                                    onKeyDown={(event) => Validacion.allowOnlyLetters(event)}
                                    onPaste={(event) => Validacion.allowOnlyLetters(event)}
                                    rows={5}
                                    cols={30}
                                    maxLength={200} 
                                    style={{ width: '500px', height: '51px', resize: 'none' }}
                                />
                            </div>
                        </Panel>




                    </Card>
                </Dialog>
                <Dialog header="Detalles de Conteo" visible={detalleVisible} position={position} style={{ width: '100vw' }} onHide={() => setDetalleVisible(false)} draggable={false} resizable={false}>
                <InputText
                    placeholder="Buscar por código de artículo"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value.toUpperCase())}
                />
                    <DataTablaarDetalle dataar={dataListaDetalleConteo} loading={loading} onPageChange={onPageChange} />

                </Dialog>
                <Toast ref={toast} />

            </div>
        </div>

    );


};

export default InventarioConteo;
