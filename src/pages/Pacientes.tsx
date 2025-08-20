import { useState, useEffect } from 'react';
import { Search, Plus, Filter, Eye, Edit, AlertTriangle, Phone, Mail, MapPin, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PacienteService, OperadoraService } from '../services';
import type { Paciente, Operadora } from '../lib/supabase';

interface PacienteExtendido extends Paciente {
  operadoraNome: string;
  ultimaDispensacao?: string;
  medicamentosAtivos?: number;
  alertas?: number;
}

export default function Pacientes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOperadora, setSelectedOperadora] = useState('Todas');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [pacientes, setPacientes] = useState<PacienteExtendido[]>([]);
  const [operadoras, setOperadoras] = useState<string[]>(['Todas']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Carregar pacientes e operadoras em paralelo
      const [pacientesResult, operadorasResult] = await Promise.all([
        PacienteService.getAll(),
        OperadoraService.getAll()
      ]);

      // Mapear dados dos pacientes com informações adicionais
      const pacientesExtendidos: PacienteExtendido[] = (pacientesResult || []).map(paciente => ({
        ...paciente,
        operadoraNome: operadorasResult?.find(op => op.id === paciente.operadora_id)?.nome || 'N/A',
        ultimaDispensacao: '2024-01-15', // TODO: Implementar busca real
        medicamentosAtivos: Math.floor(Math.random() * 5) + 1, // TODO: Implementar busca real
        alertas: Math.floor(Math.random() * 3) // TODO: Implementar busca real
      }));

      setPacientes(pacientesExtendidos);
      
      // Configurar lista de operadoras para filtro
      const nomeOperadoras = ['Todas', ...(operadorasResult?.map(op => op.nome) || [])];
      setOperadoras(nomeOperadoras);
      
    } catch (err) {
      console.error('Erro ao carregar dados:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  };

  const filteredPacientes = pacientes.filter(paciente => {
    const matchesSearch = paciente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         paciente.cpf.includes(searchTerm) ||
                         paciente.telefone.includes(searchTerm);
    const matchesOperadora = selectedOperadora === 'Todas' || paciente.operadoraNome === selectedOperadora;
    const matchesStatus = statusFilter === 'todos' || (statusFilter === 'ativo' ? paciente.status === 'ativo' : paciente.status !== 'ativo');
    
    return matchesSearch && matchesOperadora && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-2 text-neutral-600">Carregando pacientes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
          <p className="text-red-800">Erro ao carregar pacientes: {error}</p>
        </div>
        <button 
          onClick={loadData}
          className="mt-2 text-red-600 hover:text-red-800 underline"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ativo':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'inativo':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Gestão de Pacientes</h1>
          <p className="text-neutral-600">Cadastro e acompanhamento de pacientes</p>
        </div>
        <Link
          to="/pacientes/novo"
          className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Novo Paciente
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Buscar por nome, CPF ou telefone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 pl-10 pr-3 text-sm placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Operadora Filter */}
          <div>
            <select
              value={selectedOperadora}
              onChange={(e) => setSelectedOperadora(e.target.value)}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              {operadoras.map(operadora => (
                <option key={operadora} value={operadora}>{operadora}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="todos">Todos os Status</option>
              <option value="ativo">Ativos</option>
              <option value="inativo">Inativos</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Total de Pacientes</p>
              <p className="text-2xl font-bold text-neutral-900">{pacientes.length}</p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Calendar className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Pacientes Ativos</p>
              <p className="text-2xl font-bold text-green-600">
                {pacientes.filter(p => p.status === 'ativo').length}
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Com Alertas</p>
              <p className="text-2xl font-bold text-red-600">
                {pacientes.filter(p => (p.alertas || 0) > 0).length}
              </p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Medicamentos Ativos</p>
              <p className="text-2xl font-bold text-primary-600">
                {pacientes.reduce((sum, p) => sum + (p.medicamentosAtivos || 0), 0)}
              </p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Calendar className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Patients Table */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200">
          <h3 className="text-lg font-semibold text-neutral-900">
            Pacientes ({filteredPacientes.length})
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Paciente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Contato
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Operadora
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Localização
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Última Dispensação
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-200">
              {filteredPacientes.map((paciente) => (
                <tr key={paciente.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary-600">
                            {paciente.nome.split(' ').map(n => n[0]).join('').substring(0, 2)}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="flex items-center space-x-2">
                          <div className="text-sm font-medium text-neutral-900">{paciente.nome}</div>
                          {(paciente.alertas || 0) > 0 && (
                            <div className="flex items-center space-x-1">
                              <AlertTriangle className="h-4 w-4 text-red-500" />
                              <span className="text-xs text-red-600">{paciente.alertas}</span>
                            </div>
                          )}
                        </div>
                        <div className="text-sm text-neutral-500">{paciente.cpf}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center text-sm text-neutral-900">
                        <Phone className="h-4 w-4 mr-2 text-neutral-400" />
                        {paciente.telefone}
                      </div>
                      <div className="flex items-center text-sm text-neutral-500">
                        <Mail className="h-4 w-4 mr-2 text-neutral-400" />
                        {paciente.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-neutral-900">{paciente.operadoraNome}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-neutral-900">
                      <MapPin className="h-4 w-4 mr-2 text-neutral-400" />
                      {paciente.endereco}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusBadge(paciente.status)}`}>
                      {paciente.status === 'ativo' ? 'Ativo' : paciente.status === 'inativo' ? 'Inativo' : paciente.status === 'suspenso' ? 'Suspenso' : paciente.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                    {paciente.ultimaDispensacao ? new Date(paciente.ultimaDispensacao).toLocaleDateString('pt-BR') : 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/pacientes/${paciente.id}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/pacientes/${paciente.id}/editar`}
                        className="text-neutral-600 hover:text-neutral-700"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}