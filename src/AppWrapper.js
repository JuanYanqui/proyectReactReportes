import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import App from './App';
import Access from './pages/Access';
import ControlArticulos from './components/ControlArticulos';
import AprobarArticulos from './components/AprobarArticulos';
import EstadosCuenta from './components/EstadosCuenta';
import VentasTargetas from './components/VentasTargetas';
import ReporteVentasCorales from './components/ReporteVentasCorales';
import MantenimientoPlus from './components/MantenimientoPlus';
import GestionPropuestas from './components/GestionPropuestas';
import DocumentosElectronicos from './components/DocumentosElectronicos';
import ProcesarListas from './components/ProcesarListas';
import InventarioConteo from './components/InventarioConteo';
import InventarioResumen from './components/InventarioResumen';
import ImpresionBarras from './components/ImpresionBarras';
import InventarioResumenConteo from './components/InventarioResumenConteo';

const AppWrapper = ({ userData, usuarioUppercase }) => {
    let navigate = useNavigate();

    useEffect(() => {

        window.scrollTo(0, 0);
    }, [navigate]);

    return (
        <Routes>
            <Route path="/rsap/*" >
                <Route path="access" element={<Access usuarioUppercase={usuarioUppercase} />} />
                <Route path="go/*" element={<App usuarioUppercase={usuarioUppercase} userData={userData} />}>
                    <Route path="ControlArticulos" element={<ControlArticulos />} />
                    <Route path="AprobarArticulos" element={<AprobarArticulos />} />
                    <Route path="EstadosCuenta" element={<EstadosCuenta />} />
                    <Route path="VentasTarjeta" element={<VentasTargetas />} />
                    <Route path="ReporteVentasCorales" element={<ReporteVentasCorales />} />
                    <Route path="MantenimientoAbcPlus" element={<MantenimientoPlus />} />
                    <Route path="GestionPropuestas" element={<GestionPropuestas usuarioUppercase={usuarioUppercase} />} />
                    <Route path="DocumentosElectronicos" element={<DocumentosElectronicos />} />
                    <Route path="ProcesarListas" element={<ProcesarListas />} />
                    <Route path="InventarioConteo" element={<InventarioConteo />} />
                    <Route path="InventarioResumen" element={<InventarioResumen />} />
                    <Route path="ImpresionBarras" element={<ImpresionBarras />} />
                    <Route path="InventarioResumenConteo" element={<InventarioResumenConteo />} />
                </Route>
                <Route path="facel/*" element={<App usuarioUppercase={usuarioUppercase} userData={userData} />}>
                    <Route path="DocumentosElectronicos" element={<DocumentosElectronicos />} />
                </Route>
            </Route>
        </Routes>
    );
};

export default AppWrapper;