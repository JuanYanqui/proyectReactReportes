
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
import { InventarioConteoResumenIntermediaws } from '../serviceIntermedia/InvetarioConteoResumen';
const InventarioResumen = ({ usuarioUppercase }) => {
    const [loading, setLoading] = useState(false);
    const [isSelecionarCliked, setIsSelecionarCliked] = useState(false);
    const repoteventascorales = new ReporteVentasCoralesIntermediaws();
    const [listalogistica, setlistalogistica] = useState([]);
    const [listasociedades, setlistasociedades] = useState([]);
    const today = new Date(); // Obtiene la fecha actual
    const lastWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7);
    const [fechaini, setFechaini] = useState(lastWeek);
    const [fechafin, setFechafin] = useState(today);
    const [listaCentros, setlistaCentros] = useState([]);
    const [listaAlmacenes, setlistaAlmacenes] = useState([]);
    const [listaAlmacencentro, setListaAlmacencentro] = useState([]);
    const [centroseleccionadocentro, setCentroseleccionadocentro] = useState("");
    const [codigoAlmacenseleccionado, setCodigoAlmacenseleccionado] = useState("");
    const [sociedadseleccionadosociedad, setSociedadseleccionadosociedad] = useState("");
    const [descripcionAlmacenseleccionado, setDescripcionAlmacenseleccionado] = useState("");
    const [bodegaAlmacenseleccionado, setBodegaAlmacenseleccionado] = useState("");
    const [sociedadSeleccionado, setSociedadSeleccionado] = useState('');
    const [centroSeleccionado, setCentroSeleccionado] = useState('');
    const [alamacenSeleccionado, setAlmacenSeleccionado] = useState('');
    const toast = useRef(null);
    const [conteo, setConteo] = useState(null);
    const inventarioConteoResumenIntermediaws = new InventarioConteoResumenIntermediaws();
    const inteventarioConteoCabws = new InventarioConteoCabeceraIntermediaws();
    const [dataListaConteo, setDataListaConteo] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [sumDecimal6, setSumDecimal6] = useState(0);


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
        const [loading, setLoading] = useState(false);

        const onPageChange = (event) => {
            setLoading(true);
            setTimeout(() => {
                setCurrentPage(event.first / event.rows);
                setRowsPerPage(event.rows);
                setLoading(false);
            }, 900);
        };
        const calculateSumDecimal6 = () => {
            const sum = dataar.reduce((acc, rowData) => acc + rowData.decimal6, 0);
            const sumWithFourDecimals = parseFloat(sum.toFixed(4));
            setSumDecimal6(sumWithFourDecimals);
        };
        useEffect(() => {
            calculateSumDecimal6();
        }, [dataar, currentPage]);
        const paginatorRight = (
            <div>
                <div className="flex flex-wrap gap-2" style={{ display: 'inline-block' }}>
                    <img
                        src="../assets/layout/images/exelimg.png"
                        alt="Descripción de la imagen"
                        style={{ width: '40px', height: '35px' }} onClick={() => generarExcelpropio()}
                    />
                </div>
            </div>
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
                    <Column field="decimal5" style={{ minWidth: '100px', textAlign: 'right' }} header="Diferencia" />
                    <Column field="decimal4" style={{ minWidth: '100px', textAlign: 'right' }} header="Costo" />
                    <Column field="decimal6" style={{ minWidth: '140px', textAlign: 'right' }} header="Valor Diferencia" />
                    <Column field="nombre" style={{ minWidth: '50px' }} header="Artículo" />
                    <Column field="descripcion" style={{ minWidth: '400px' }} header="Descripción" />
                    <Column field="barra" style={{ minWidth: '100px' }} header="Barra" />
                    <Column field="decimal1" style={{ minWidth: '140px', textAlign: 'right' }} header="Cant. Stock Físico" />
                    <Column field="decimal2" style={{ minWidth: '140px', textAlign: 'right' }} header="Cant. Stock SAP" />
                    <Column
                        body={(rowData) => `${rowData.sociedad} - ${rowData.centro}- ${rowData.correo}`}
                        style={{ minWidth: '400px' }}
                        header="Lugar"
                    />
                    <Column field="decimal3" style={{ minWidth: '100px', textAlign: 'right' }} header="PVP Retail" />
                    <Column field="decimal7" style={{ minWidth: '100px', textAlign: 'right' }} header="PVP Mayoreo" />
                </DataTable>
                <Dialog visible={loading} modal closable={false} showHeader={false} style={{ width: '50px', height: '53px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div className="d-flex justify-content-center align-items-center h-100" style={{ borderRadius: '4px' }}>
                        <i className="pi pi-spin pi-spinner loading-icon" aria-hidden="true" style={{ transform: 'scale(0.5)', marginTop: '18px' }}></i>
                    </div>
                </Dialog>
            </div>
        );
    };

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
    const erroSave = () => {
        toast.current.show({ severity: 'error', summary: 'Error ', detail: 'Campos incompletos' })
    }
    const showWarn = () => {
        toast.current.show({ severity: 'warn', summary: 'Advertencia', detail: 'Debe ingresar una fecha' })
    }

    const exccesofecha = () => {
        toast.current.show({ severity: 'warn', summary: 'Advertencia', detail: 'A excedido el numero maximo de diferencia de 31 días.' })
    }

    const showWarnexe = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'No hay datos existentes' })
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
        const almacen = codigoAlmacenseleccionado;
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
                inventarioConteoResumenIntermediaws.invConteResumenSave(centro, sociedad, almacen, fechaFormateadaini, fechaFormateadafin).then((response) => {
                    const data = response.data;
                    if (data && data.status === 1) {
                        const objectString = response.data.object;
                        const objectList = JSON.parse(objectString);
                        inventarioConteoResumenIntermediaws.invConteResumenList(centro, sociedad, almacen).then((response) => {
                            const data = response.data;
                            if (data && data.status === 1) {
                                const objectString = response.data.object;
                                const objectList = JSON.parse(objectString);
                                console.log(objectList);
                                setDataListaConteo(objectList)
                                setLoading(false);
                            } else {
                                erroPersonalizado(data.message);
                                setLoading(false);
                            }
                        });
                    } else {
                        erroPersonalizado(data.message);
                        setLoading(false);
                    }
                });
            }
        }
    }

    const generarExcelpropio = () => {
        if (dataListaConteo == null || dataListaConteo.length == 0) {
            showWarnexe();
        } else {
            const wb = XLSX.utils.book_new();
            const ws = XLSX.utils.aoa_to_sheet([
                [
                    'Diferencia',
                    'Costo',
                    'Valor Diferencia',
                    'Artículo',
                    'Descripción',
                    'Barra',
                    'Cant. Stock Físico',
                    'Cant. Stock SAP',
                    'Lugar',
                    'PVP Retail',
                    'PVP Mayoreo'
                ],
                ...dataListaConteo.map(item => [
                    item['decimal5'],
                    item['decimal4'],
                    item['decimal6'],
                    item['nombre'],
                    item['descripcion'],
                    item['barra'],
                    item['decimal1'],
                    item['decimal2'],
                    `${item['centro']}-${item['sociedad']}-${item['correo']}`, // Concatenar los tres campos
                    item['decimal3'],
                    item['decimal7']

                ]),
            ]);

            const mergeTitle = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: 0, c: 9 } });

            XLSX.utils.book_append_sheet(wb, ws, 'VentasdeTarjetas');
            XLSX.writeFile(wb, 'ResumenConteo.xlsx');
        }

    };

    const limpiarcampos = async () => {
        setAlmacenSeleccionado(null);
        setCentroSeleccionado('');
        setCentroseleccionadocentro('');
        setSociedadSeleccionado('');
        setCodigoAlmacenseleccionado('');
        setConteo(null);
        setListaAlmacencentro([]);
        setlistaCentros([]);
        setSociedadseleccionadosociedad('');
        const today = new Date();
        const lastWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7);
        setFechafin(today);
        setFechaini(lastWeek);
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

    //Inputs y Varibles de entrada Para Busquea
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
                                <span className="Fs20 FontBold">Resumen de Invetario</span>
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
                                    id="almacen"
                                    style={{ backgroundColor: "#ffffff", maxHeight: '39px' }}
                                    optionLabel={(option) => `${option.id.codigoAlmacen}-${option.descripcionAlmacen} / ${option.id.codigoCentro} / ${option.id.codigoSociedad}`}
                                    value={alamacenSeleccionado}
                                    options={listaAlmacencentro}
                                    onChange={handleSelectChange2}
                                    filter={true}
                                    placeholder="Seleccionar Almacén"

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
                            <span style={{ float: "right", position: 'relative', top: '-11px' }}>
                                <span style={{ display: 'inline-block', position: 'relative', top: '8px' }}>
                                    <p className="m-0" style={{ backgroundColor: '#bbb6a6', textAlign: 'center', fontWeight: 'bold' }} >
                                        Monto Diferencial
                                    </p>
                                    <div style={{ height: '2px' }}></div>
                                    <Panel style={{ marginBottom: '20px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'row', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                                            <p className="m-0" style={{ textAlign: 'center' }}>
                                                {sumDecimal6}
                                            </p>
                                        </div>
                                    </Panel>
                                </span>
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
                <Toast ref={toast} />

            </div>
        </div>

    );


};

export default InventarioResumen;
