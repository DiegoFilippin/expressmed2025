import { useState, useEffect } from 'react';
import { Search, Plus, Filter, Eye, Edit, AlertTriangle, Package, DollarSign, Calendar, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MedicamentoService } from '../services';
import type { Medicamento } from '../lib/supabase';

interface MedicamentoExtendido extends Medicamento {
  estoque?: number;
  estoqueMinimo?: number;
  precoCompra?: number;
  precoVenda?: number;
  validade?: string;
  alertas?: number;
  dispensacoesMes?: number;
}

const categorias = [
  'Todas',
  'Imunobiológico',
  'Oncológico',
  'Neurológico',
  'Cardiológico',
  'Endocrinológico'
];

const laboratorios = [
  'Todos',
  'AbbVie',
  'Roche',
  'Janssen',
  'Novartis',
  'Pfizer'
];

export default function Medicamentos() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoria, setSelectedCategoria] = useState('Todas');
  const [selectedLaboratorio, setSelectedLaboratorio] = useState('Todos');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [medicamentos, setMedicamentos] = useState<MedicamentoExtendido[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await MedicamentoService.getAll();

      // Mapear dados dos medicamentos com informações adicionais
      const medicamentosExtendidos: MedicamentoExtendido[] = (result || []).map(medicamento => ({
        ...medicamento,
        estoque: Math.floor(Math.random() * 20) + 1, // TODO: Implementar controle real de estoque
        estoqueMinimo: Math.floor(Math.random() * 5) + 3,
        precoCompra: Math.random() * 3000 + 1000,
        precoVenda: Math.random() * 4000 + 2000,
        validade: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        alertas: Math.floor(Math.random() * 3),
        dispensacoesMes: Math.floor(Math.random() * 15) + 1
      }));

      setMedicamentos(medicamentosExtendidos);
      
    } catch (err) {
      console.error('Erro ao carregar medicamentos:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  };

  const filteredMedicamentos = medicamentos.filter(medicamento => {
    const matchesSearch = medicamento.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         medicamento.principio_ativo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         medicamento.codigo_cmed.includes(searchTerm);
    const matchesCategoria = selectedCategoria === 'Todas' || medicamento.laboratorio === selectedCategoria;
    const matchesLaboratorio = selectedLaboratorio === 'Todos' || medicamento.laboratorio === selectedLaboratorio;
    const matchesStatus = statusFilter === 'todos' || medicamento.ativo === (statusFilter === 'ativo');
    
    return matchesSearch && matchesCategoria && matchesLaboratorio && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-2 text-neutral-600">Carregando medicamentos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
          <p className="text-red-800">Erro ao carregar medicamentos: {error}</p>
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
      case 'descontinuado':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getEstoqueBadge = (estoque: number, estoqueMinimo: number) => {
    if (estoque === 0) {
      return 'bg-red-100 text-red-800 border-red-200';
    } else if (estoque <= estoqueMinimo) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
    return 'bg-green-100 text-green-800 border-green-200';
  };

  const getValidadeBadge = (validade: string) => {
    const hoje = new Date();
    const dataValidade = new Date(validade);
    const diasRestantes = Math.ceil((dataValidade.getTime() - hoje.getTime()) / (1000 * 3600 * 24));
    
    if (diasRestantes <= 30) {
      return 'bg-red-100 text-red-800 border-red-200';
    } else if (diasRestantes <= 90) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
    return 'bg-green-100 text-green-800 border-green-200';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Gestão de Medicamentos</h1>
          <p className="text-neutral-600">Controle de estoque e integração CMED</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="inline-flex items-center px-4 py-2 bg-secondary-600 text-white text-sm font-medium rounded-md hover:bg-secondary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary-500 transition-colors">
            <ExternalLink className="h-4 w-4 mr-2" />
            Sincronizar CMED
          </button>
          <Link
            to="/medicamentos/novo"
            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Novo Medicamento
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Buscar por nome, princípio ativo ou código CMED..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 pl-10 pr-3 text-sm placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Categoria Filter */}
          <div>
            <select
              value={selectedCategoria}
              onChange={(e) => setSelectedCategoria(e.target.value)}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              {categorias.map(categoria => (
                <option key={categoria} value={categoria}>{categoria}</option>
              ))}
            </select>
          </div>

          {/* Laboratório Filter */}
          <div>
            <select
              value={selectedLaboratorio}
              onChange={(e) => setSelectedLaboratorio(e.target.value)}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              {laboratorios.map(laboratorio => (
                <option key={laboratorio} value={laboratorio}>{laboratorio}</option>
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
              <option value="descontinuado">Descontinuados</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Total de Medicamentos</p>
              <p className="text-2xl font-bold text-neutral-900">{medicamentos.length}</p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Package className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Estoque Baixo</p>
              <p className="text-2xl font-bold text-red-600">
                {medicamentos.filter(m => (m.estoque || 0) <= (m.estoqueMinimo || 0)).length}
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
              <p className="text-sm text-neutral-600">Valor Total Estoque</p>
              <p className="text-2xl font-bold text-secondary-600">
                R$ {medicamentos.reduce((sum, m) => sum + ((m.precoCompra || 0) * (m.estoque || 0)), 0).toLocaleString('pt-BR')}
              </p>
            </div>
            <div className="p-3 bg-secondary-50 rounded-lg">
              <DollarSign className="h-6 w-6 text-secondary-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Dispensações/Mês</p>
              <p className="text-2xl font-bold text-primary-600">
                {medicamentos.reduce((sum, m) => sum + (m.dispensacoesMes || 0), 0)}
              </p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Calendar className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Medications Table */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200">
          <h3 className="text-lg font-semibold text-neutral-900">
            Medicamentos ({filteredMedicamentos.length})
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Medicamento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Código CMED
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Laboratório
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Estoque
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Preços
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Validade
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-200">
              {filteredMedicamentos.map((medicamento) => (
                <tr key={medicamento.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
                          <Package className="h-5 w-5 text-primary-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="flex items-center space-x-2">
                          <div className="text-sm font-medium text-neutral-900">{medicamento.nome}</div>
                          {(medicamento.alertas || 0) > 0 && (
                            <div className="flex items-center space-x-1">
                              <AlertTriangle className="h-4 w-4 text-red-500" />
                              <span className="text-xs text-red-600">{medicamento.alertas || 0}</span>
                            </div>
                          )}
                        </div>
                        <div className="text-sm text-neutral-500">{medicamento.principio_ativo}</div>
                        <div className="text-xs text-neutral-400">{medicamento.laboratorio || 'Laboratório não informado'}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-mono text-neutral-900">{medicamento.codigo_cmed}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-neutral-900">{medicamento.laboratorio}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getEstoqueBadge(medicamento.estoque, medicamento.estoqueMinimo)}`}>
                        {medicamento.estoque || 0} unidades
                      </span>
                      <div className="text-xs text-neutral-500">Mín: {medicamento.estoqueMinimo || 0}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="text-sm text-neutral-900">
                        Compra: R$ {(medicamento.precoCompra || 0).toLocaleString('pt-BR')}
                      </div>
                      <div className="text-sm text-secondary-600">
                        Venda: R$ {(medicamento.precoVenda || 0).toLocaleString('pt-BR')}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getValidadeBadge(medicamento.validade)}`}>
                      {medicamento.validade ? new Date(medicamento.validade).toLocaleDateString('pt-BR') : 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${medicamento.ativo ? 'bg-green-100 text-green-800 border-green-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
                      {medicamento.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/medicamentos/${medicamento.id}`}
                        className="text-primary-600 hover:text-primary-700"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/medicamentos/${medicamento.id}/editar`}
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