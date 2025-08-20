import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Pacientes from './pages/Pacientes';
import NovoPaciente from './pages/NovoPaciente';
import DetalhesPaciente from './pages/DetalhesPaciente';
import EditarPaciente from './pages/EditarPaciente';
import Medicamentos from './pages/Medicamentos';
import Operadoras from './pages/Operadoras';
import NovaOperadora from './pages/NovaOperadora';
import DetalhesOperadora from './pages/DetalhesOperadora';
import EditarOperadora from './pages/EditarOperadora';
import RelatorioOperadora from './pages/RelatorioOperadora';
import Fornecedores from './pages/Fornecedores';
import DetalhesFornecedor from './pages/DetalhesFornecedor';
import EditarFornecedor from './pages/EditarFornecedor';
import Usuarios from './pages/Usuarios';
import Kanban from './pages/Kanban';
import Relatorios from './pages/Relatorios';
import Configuracoes from './pages/Configuracoes';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Rota pública de login */}
          <Route path="/login" element={<Login />} />
          
          {/* Rotas protegidas */}
          <Route path="/*" element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/pacientes" element={<Pacientes />} />
                  <Route path="/pacientes/novo" element={<NovoPaciente />} />
                  <Route path="/pacientes/:id" element={<DetalhesPaciente />} />
                  <Route path="/pacientes/:id/editar" element={<EditarPaciente />} />
                  <Route path="/medicamentos" element={<Medicamentos />} />
                  <Route path="/operadoras" element={<Operadoras />} />
                  <Route path="/operadoras/nova" element={<NovaOperadora />} />
                  <Route path="/operadoras/:id" element={<DetalhesOperadora />} />
                  <Route path="/operadoras/:id/editar" element={<EditarOperadora />} />
                  <Route path="/operadoras/:id/relatorio" element={<RelatorioOperadora />} />
                  <Route path="/fornecedores" element={<Fornecedores />} />
                  <Route path="/fornecedores/:id" element={<DetalhesFornecedor />} />
                  <Route path="/fornecedores/:id/editar" element={<EditarFornecedor />} />
                  <Route path="/usuarios" element={<Usuarios />} />
                  <Route path="/kanban" element={<Kanban />} />
                  <Route path="/relatorios" element={<Relatorios />} />
                  <Route path="/configuracoes" element={<Configuracoes />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
