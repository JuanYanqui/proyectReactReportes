
import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { Checkbox } from 'primereact/checkbox';
import "../assets/theme/indigo/theme-light.css";
import { EstadosCuentaIntermediaws } from '../serviceIntermedia/EstadoCuentaIntermediaws';
import * as XLSX from 'xlsx';

const EstadosCuenta = () => {
    const [visible, setVisible] = useState(false);
    const [visibleEnviarCuenta, setvisibleEnviarCuenta] = useState(false);
    const [position, setPosition] = useState('center');
    const toast = useRef(null);
    const [bp, setBp] = useState("");
    const [nombreCuenta, setNombreCuenta] = useState("");
    const [cedulaCuenta, setcedulaCuenta] = useState("");
    const [checked, setChecked] = useState(false);
    const estadocuentadata = new EstadosCuentaIntermediaws();
    const [DataEstadoCuenta, setDataEstadoCuenta] = useState("");

    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalPages, setTotalPages] = useState(10);
    const [selectedbp, setSelectedbp] = useState(null);
    const [selectedsociedad, setSelectedsociedad] = useState(null);
    const [estadoSelecionado, setestadoSelecionado] = useState(null);
    const [error, setError] = useState(null);
    const [selectedItems, setSelectedItems] = useState([]);
    const [dialogVisibleError, setDialogVisibleError] = useState(false);


    //Guarda la fila seleccionada.
    const handleSelectionChange = (e) => {
        setSelectedItems(e.value);
    };

    //Se cargan los datos ni bien se cargan la pagina.
    /*useEffect(() => {
        const fetchData = async () => {
            try {
                estadocuentadata.listarEf25Fi(bp, nombreCuenta, cedulaCuenta, checked).then((data) => {

                    setDataEstadoCuenta(data);
                    setLoading(false);
                });
            } catch (error) {
                console.error('Error:', error);
                setDialogVisibleError(true);
                return error;
            }
        };
        fetchData();
    }, [currentPage, rowsPerPage]);*/


    //Control de paginacion.
    const onPageChange = (event) => {
        const newPage = Math.floor(event.first / event.rows);
        setLoading(true);
        setRowsPerPage(event.rows);
        setCurrentPage(newPage);
        cargaDatos();
    };


    //Botones para las acciones de la tabla
    const paginatorLeft = <i />;
    const paginatorRight = (
        <div>
            <div>
                <img
                    src="../assets/layout/images/exelimg.png"
                    alt="Descripción de la imagen"
                    style={{ width: '40px', height: '35px' }} onClick={() => generarexelpeti()}
                />
            </div>
        </div>
    );

    //Genera la tabla conforme a los datos que se le otorgan
    const DataTablaar = ({ dataar }) => {
        const startRecord = currentPage * rowsPerPage + 1;
        return (
            <div>
                <DataTable value={dataar}
                      selection={selectedItems}
                      onSelectionChange={handleSelectionChange}
                      selectionMode="checkbox"
                      paginator
                      totalRecords={totalRecords}
                      onPage={onPageChange}
                      rows={rowsPerPage}
                      first={currentPage * rowsPerPage}
                      rowsPerPageOptions={[5, 10, 25]}
                      paginatorPosition="both"
                      paginatorLeft={paginatorLeft}
                      paginatorRight={paginatorRight}
                      paginatorTemplate={`CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown paginatorRight`}
                      currentPageReportTemplate={`Registros ${startRecord} -  de {totalRecords}`}
                    >
                    <Column selectionMode="multiple" headerStyle={{ minWidth: '50px' }}></Column>
                    <Column field="1" header="BpCódigo" style={{ minWidth: '50px' }} />
                    <Column field="2" header="Tipo" style={{ minWidth: '50px' }} />
                    <Column field="3" header="Cédula" style={{ minWidth: '100px' }} />
                    <Column field="4" style={{ minWidth: '450px' }}header="Nombre"  />
                    <Column field="5" style={{ minWidth: '440px' }}header="Dirección"  />
                    <Column field="6" header="Teléfono" style={{ minWidth: '100px' }} />
                    <Column field="8" header="Compra" style={{ minWidth: '50px' }} />
                    <Column field="9" header="Pagos" style={{ minWidth: '50px' }} />
                    <Column field="10" header="Cobros" style={{ minWidth: '50px' }} />
                   
                </DataTable>
            </div>
        );
    }


    //Metodo para generar el exel
    const generarExcelpropio = () => {
        if (DataEstadoCuenta == null || DataEstadoCuenta.length == 0) {
            showWarnexe();
        } else {
            const wb = XLSX.utils.book_new();
            const ws = XLSX.utils.aoa_to_sheet([
                ['Estados de Cuenta'],
                [
                    'Sociedad',
                    'BpCodigo',
                    'Tipo',
                    'Cedula',
                    'Nombre',
                    'Dirección',
                    'Telefono',
                    'Compra',
                    'Pagos',
                    'Cobros',
                ],
                ...DataEstadoCuenta.map(item => [
                    item[0],
                    item[1],
                    item[2],
                    item[3],
                    item[4],
                    item[5],
                    item[6],
                    item[8],
                    item[9],
                    item[10],
                ]),
            ]);

            const mergeTitle = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: 0, c: 9 } });
            ws['!merges'] = [XLSX.utils.decode_range(mergeTitle)];
            ws['A1'].s = { halign: 'center', valign: 'center' };

            XLSX.utils.book_append_sheet(wb, ws, 'EstadosdeCuentas');
            XLSX.writeFile(wb, 'EstadosdeCuentas.xlsx');
        }

    };

    const generarpfdpeti = (sociedad, codbp) => {
        estadocuentadata.getExcelEf25Fi(selectedsociedad, selectedbp).then((data) => {
        })
    }

    //Funcion para llamar al excel
    const generarexelpeti = () => {
        generarExcelpropio();
    }


    //Opcion de si en el dialog 
    const handleYesClickenviarcorreos = () => {
        if (selectedItems.length === 0) {
            setVisible(false);
            showWarn();
        } else {
            setLoading(true);
            const selecionadosCuenta = selectedItems.map(item => ({
                categoriaAnterior: item[1]
            }));
            estadocuentadata.enviarCorreosEf25Fi(selecionadosCuenta).then((data) => {
                setSelectedItems([]);
                setLoading(false);
                showSuccess();
                setvisibleEnviarCuenta(false);
            })
        }

    };


    //Opcion No de dialog
    const handleNoClick = () => {
        showErrorcancel();
        setvisibleEnviarCuenta(false)
    };

    //Metodo para abrir el mensaje dialog
    const enviarmensaje = () => {
        setvisibleEnviarCuenta(true);
    }


    //Footer de el dialog 
    const footerContent = (
        <div>
            <Button label="No" icon="pi pi-times" onClick={handleNoClick} className="p-button-text" />
            <Button label="Yes" icon="pi pi-check" onClick={handleYesClickenviarcorreos} autoFocus />
        </div>
    );


    //Funciones para los mensajes.
    const showSuccess = () => {
        toast.current.show({ severity: 'success', summary: 'Success Message', detail: 'Enviados Correctamente.' });
    };

    const showWarn = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'No a selecionado nigun estado de cuenta' })
    }

    const showWarnexe = () => {
        toast.current.show({ severity: 'warn', summary: 'Warn Message', detail: 'No hay datos existentes' })
    }

    const showErrorcancel = () => {
        toast.current.show({ severity: 'error', summary: 'Error', detail: 'Proceso Cancelado.', life: 3000 });
    }


    //Carga de el dialog espera.
    const [loading, setLoading] = useState(false);



    //Carga los datos segun los filtros obtenidos.
    const cargaDatos = () => {
        setLoading(true);
        estadocuentadata.listarEf25Fi(bp, nombreCuenta, cedulaCuenta, checked).then((data) => {
            setDataEstadoCuenta(data);
            setLoading(false);
        });
    }


    //Inputs para las variables de entrada.
    const handleInputChange = (event) => {
        setBp(event.target.value);

    };

    const handleInputChange2 = (event) => {
        setNombreCuenta(event.target.value);

    };

    const handleInputChange3 = (event) => {
        setcedulaCuenta(event.target.value);

    };


    //Lo que se va a mostrar en 
    return (
        <div className='layout-wrapper menu-layout-overlay'>
            <div style={{ height: '15px' }}></div>
            <div className='content-layout'>
                <form>
                    <div className="p-col-12">
                        <div >
                            <div >
                                <span className="Fs20 FontBold">Estados de Cuenta</span>
                                <button
                                    id="EnviarEstadoCuenta"
                                    className="ui-buttonleft ui-widget ui-state-default ui-corner-all ui-button-text-icon-right p-mr-2"
                                    onClick={enviarmensaje}
                                    disabled={loading}
                                    type="button"
                                    role="button"
                                    aria-disabled="false"
                                >
                                    <span className="ui-button-textright ui-c"><i className="ui-button-icon-right ui-icon ui-c pi pi-envelope" /> &nbsp;Mensaje</span>
                                </button>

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
                            <div className="p-grid p-formgrid">
                                <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                    <input
                                        id="inputbp"
                                        className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${bp ? 'ui-state-filled' : ''}`}
                                        value={bp}
                                        onChange={handleInputChange}
                                        style={{ width: '100%' }}
                                    />
                                    <label className={bp ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Bp</label>
                                </span>

                                &nbsp;
                                &nbsp;

                                <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                    <input
                                        id="inputnombrecuenta"
                                        className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${nombreCuenta ? 'ui-state-filled' : ''}`}
                                        value={nombreCuenta}
                                        onChange={handleInputChange2}
                                        style={{ width: '100%' }}
                                    />
                                    <label htmlFor="inputnombrecuenta" className={nombreCuenta ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Nombre</label>
                                </span>

                                &nbsp;
                                &nbsp;

                                <span className="p-float-label" style={{ position: 'relative', display: 'inline-block', maxWidth: '120px' }}>
                                    <input
                                        id="inputcedulacuenta"
                                        className={`ui-inputfield ui-inputtext ui-widget ui-state-default ui-corner-all MarRight10 ${cedulaCuenta ? 'ui-state-filled' : ''}`}
                                        value={cedulaCuenta}
                                        onChange={handleInputChange3}
                                        style={{ width: '100%' }}
                                    />
                                    <label htmlFor="inputcedulacuenta" className={cedulaCuenta ? 'ui-label-floated' : ''} style={{ color: '#6c747c', fontSize: '16px', background: '#fff' }}>Cedula</label>
                                </span>


                                &nbsp;
                                <div className="p-field-checkbox">
                                    <Checkbox onChange={e => setChecked(e.checked)} checked={checked}></Checkbox>
                                    <label htmlFor="checkbox" className="p-checkbox-label">&nbsp; Enviados</label>
                                </div>
                            </div>
                        </div>

                    </div>
                    &nbsp;

                    &nbsp;
                    <div>
                        <DataTablaar dataar={DataEstadoCuenta} loading={loading} onPageChange={onPageChange} />
                    </div>
                </form>




                <Dialog header="Enviar Estados de Cuenta" visible={visibleEnviarCuenta} style={{ width: '400px', minWidth: '400px' }} onHide={() => setvisibleEnviarCuenta(false)} footer={footerContent} draggable={false} resizable={false} >

                </Dialog>


                <Toast ref={toast} />



                <Dialog visible={loading} modal closable={false} showHeader={false} style={{ width: '50px', height: '53px', borderRadius: '4px', overflow: 'hidden' }}>
                    <div className="d-flex justify-content-center align-items-center h-100" style={{ borderRadius: '4px' }}>
                        <i className="pi pi-spin pi-spinner loading-icon" aria-hidden="true" style={{ transform: 'scale(0.5)', marginTop: '18px' }}></i>
                    </div>
                </Dialog>

                <Dialog header="Error" visible={dialogVisibleError} position={position} style={{ width: '40vw' }} onHide={() => setDialogVisibleError(false)}>
                    <p className="m-0">
                        {error}
                    </p>
                </Dialog>

            </div>
        </div>

    );


};

export default EstadosCuenta;








