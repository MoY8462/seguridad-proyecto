import { Route, Routes } from 'react-router-dom';
import { Bienvenida } from '@/view/pages/Bienvenida';
import { CuentaBloqueada } from '@/view/pages/CuentaBloqueada';
import { SesionExpirada } from '@/view/pages/SesionExpirada';
import { RegistroPasoDatosBase } from '@/view/pages/registro/RegistroPasoDatosBase';
import { RegistroVerificarOtp } from '@/view/pages/registro/RegistroVerificarOtp';
import { RegistroCompletarPerfil } from '@/view/pages/registro/RegistroCompletarPerfil';
import { RegistroExito } from '@/view/pages/registro/RegistroExito';
import { LoginCredenciales } from '@/view/pages/login/LoginCredenciales';
import { LoginVerificarOtp } from '@/view/pages/login/LoginVerificarOtp';
import { DashboardPaciente } from '@/view/pages/dashboards/DashboardPaciente';
import { DashboardClinico } from '@/view/pages/dashboards/DashboardClinico';
import { DashboardAdministrador } from '@/view/pages/dashboards/DashboardAdministrador';
import { RegistroProvider } from '@/viewmodel/useRegistroViewModel';
import { LoginProvider } from '@/viewmodel/useLoginViewModel';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicOnlyRoute } from './PublicOnlyRoute';
import { SessionExpiredListener } from './SessionExpiredListener';

export function AppRouter() {
  return (
    <>
      <SessionExpiredListener />
      <Routes>
        <Route path="/" element={<Bienvenida />} />

        {/*
          PublicOnlyRoute solo protege la puerta de entrada (/registro
          índice). Los pasos siguientes del wizard ya tienen un access
          token propio en memoria (emitido al verificar el OTP, necesario
          para autorizar POST /api/perfil/completar) y se guardan
          mediante sus propios guards basados en el estado del wizard.
        */}
        <Route
          path="/registro/*"
          element={
            <RegistroProvider>
              <Routes>
                <Route
                  index
                  element={
                    <PublicOnlyRoute>
                      <RegistroPasoDatosBase />
                    </PublicOnlyRoute>
                  }
                />
                <Route path="verificar-otp" element={<RegistroVerificarOtp />} />
                <Route path="completar-perfil" element={<RegistroCompletarPerfil />} />
                <Route path="exito" element={<RegistroExito />} />
              </Routes>
            </RegistroProvider>
          }
        />

        <Route
          path="/login/*"
          element={
            <LoginProvider>
              <Routes>
                <Route
                  index
                  element={
                    <PublicOnlyRoute>
                      <LoginCredenciales />
                    </PublicOnlyRoute>
                  }
                />
                <Route path="verificar-otp" element={<LoginVerificarOtp />} />
              </Routes>
            </LoginProvider>
          }
        />

        <Route path="/cuenta-bloqueada" element={<CuentaBloqueada />} />
        <Route path="/sesion-expirada" element={<SesionExpirada />} />

        <Route
          path="/paciente"
          element={
            <ProtectedRoute rolesPermitidos={['PACIENTE']}>
              <DashboardPaciente />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clinico"
          element={
            <ProtectedRoute rolesPermitidos={['MEDICO', 'ENFERMERA']}>
              <DashboardClinico />
            </ProtectedRoute>
          }
        />
        <Route
          path="/administrador"
          element={
            <ProtectedRoute rolesPermitidos={['ADMINISTRADOR']}>
              <DashboardAdministrador />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Bienvenida />} />
      </Routes>
    </>
  );
}
