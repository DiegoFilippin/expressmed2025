import { useState, useEffect } from 'react';
import { Search, Plus, Filter, Eye, Edit, AlertTriangle, Building2, DollarSign, Calendar, TrendingUp, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

interface Operadora {
  id: string;
  nome: string;
  cnpj: string;
  telefone: string;
  email: string;
  contato_responsavel: string;
  registro_ans?: string;
  tipo_contrato: string;
  percentual_desconto: number;
  prazo_reembolso: number;
  status: string;
  created_at: string;
  updated_at: string;
}

const tiposContrato = [
  'Todos',
  'Coparticipação',
  'Preço Fixo',
  'Reembolso Direto'
];

export default function Operadoras() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTipoContrato, setSelectedTipoContrato] = useState('Todos');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [operadoras, setOperadoras] = useState<Operadora[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOperadoras();
  }, []);

  const fetchOperadoras = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('operadoras')
        .select('*')
        .order('nome');

      if (error) {
        console.error('Erro ao buscar operadoras:', error);
        toast.error('Erro ao carregar operadoras');
        return;
      }

      setOperadoras(data || []);
    } catch (error) {
      console.error('Erro ao buscar operadoras:', error);
      toast.error('Erro ao carregar operadoras');
    } finally {
      setLoading(false);
    }
  };

  const filteredOperadoras = operadoras.filter(operadora => {
    const matchesSearch = operadora.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         operadora.cnpj.includes(searchTerm) ||
                         (operadora.contato_responsavel && operadora.contato_responsavel.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesTipoContrato = selectedTipoContrato === 'Todos' || operadora.tipo_contrato === selectedTipoContrato;
    const matchesStatus = statusFilter === 'todos' || operadora.status === statusFilter;
    
    return matchesSearch && matchesTipoContrato && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ativo':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'inativo':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'suspenso':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTipoContratoBadge = (tipo: string) => {
    switch (tipo) {
      case 'Coparticipação':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Preço Fixo':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Reembolso Direto':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const operadorasAtivas = operadoras.filter(op => op.status === 'ativo').length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando operadoras...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Gestão de Operadoras</h1>
          <p className="text-neutral-600">Contratos e análise de custos operacionais</p>
        </div>
        <Link
          to="/operadoras/nova"
          className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nova Operadora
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
                placeholder="Buscar por nome, CNPJ ou responsável..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 pl-10 pr-3 text-sm placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Tipo Contrato Filter */}
          <div>
            <select
              value={selectedTipoContrato}
              onChange={(e) => setSelectedTipoContrato(e.target.value)}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              {tiposContrato.map(tipo => (
                <option key={tipo} value={tipo}>{tipo}</option>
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
              <option value="suspenso">Suspensos</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Total de Operadoras</p>
              <p className="text-2xl font-bold text-primary-600">{operadoras.length}</p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Building2 className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Operadoras Ativas</p>
              <p className="text-2xl font-bold text-green-600">{operadorasAtivas}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Building2 className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Operadoras Inativas</p>
              <p className="text-2xl font-bold text-red-600">{operadoras.length - operadorasAtivas}</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <Building2 className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Desconto Médio</p>
              <p className="text-2xl font-bold text-secondary-600">
                {operadoras.length > 0 ? 
                  (operadoras.reduce((sum, op) => sum + op.percentual_desconto, 0) / operadoras.length).toFixed(1) + '%' 
                  : '0%'
                }
              </p>
            </div>
            <div className="p-3 bg-secondary-50 rounded-lg">
              <DollarSign className="h-6 w-6 text-secondary-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Operadoras Table */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200">
          <h3 className="text-lg font-semibold text-neutral-900">
            Operadoras ({filteredOperadoras.length})
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Operadora
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Registro ANS
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Contrato
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Contato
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
              {filteredOperadoras.map((operadora) => (
                <tr key={operadora.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
                          <Building2 className="h-5 w-5 text-primary-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-neutral-900">{operadora.nome}</div>
                        <div className="text-sm text-neutral-500">{operadora.cnpj}</div>
                        <div className="text-xs text-neutral-400">{operadora.contato_responsavel}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-neutral-900">
                      {operadora.registro_ans || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getTipoContratoBadge(operadora.tipo_contrato)}`}>
                        {operadora.tipo_contrato}
                      </span>
                      <div className="text-xs text-neutral-500">
                        Desconto: {operadora.percentual_desconto}%
                      </div>
                      <div className="text-xs text-neutral-500">
                        Reembolso: {operadora.prazo_reembolso} dias
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="text-sm text-neutral-900">
                        {operadora.telefone}
                      </div>
                      <div className="text-sm text-neutral-500">
                        {operadora.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusBadge(operadora.status)}`}>
                      {operadora.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/operadoras/${operadora.id}`}
                        className="text-primary-600 hover:text-primary-700"
                        title="Ver detalhes"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/operadoras/${operadora.id}/editar`}
                        className="text-neutral-600 hover:text-neutral-700"
                        title="Editar"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/operadoras/${operadora.id}/relatorio`}
                        className="text-secondary-600 hover:text-secondary-700"
                        title="Relatório"
                      >
                        <FileText className="h-4 w-4" />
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