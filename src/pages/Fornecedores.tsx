import { useState, useEffect } from 'react';
import { Search, Plus, Filter, Eye, Edit, AlertTriangle, Truck, DollarSign, Calendar, TrendingDown, Package, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

interface Fornecedor {
  id: string;
  nome: string;
  cnpj: string;
  telefone: string | null;
  email: string | null;
  endereco: string | null;
  contato_responsavel: string | null;
  especialidade: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

const categorias = [
  'Todas',
  'Distribuidor',
  'Laboratório',
  'Importador',
  'Fabricante'
];

export default function Fornecedores() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoria, setSelectedCategoria] = useState('Todas');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [fornecedores, setFornecedores] = useState<Fornecedor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFornecedores();
  }, []);

  const fetchFornecedores = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('fornecedores')
        .select('*')
        .order('nome');

      if (error) {
        throw error;
      }

      setFornecedores(data || []);
    } catch (error: any) {
      console.error('Erro ao buscar fornecedores:', error);
      setError('Erro ao carregar fornecedores');
      toast.error('Erro ao carregar fornecedores');
    } finally {
      setLoading(false);
    }
  };

  const filteredFornecedores = fornecedores.filter(fornecedor => {
    const matchesSearch = fornecedor.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fornecedor.cnpj.includes(searchTerm) ||
                         (fornecedor.contato_responsavel && fornecedor.contato_responsavel.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategoria = selectedCategoria === 'Todas' || (fornecedor.especialidade && fornecedor.especialidade === selectedCategoria);
    const matchesStatus = statusFilter === 'todos' || fornecedor.status === statusFilter;
    
    return matchesSearch && matchesCategoria && matchesStatus;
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

  const getCategoriaBadge = (categoria: string) => {
    switch (categoria) {
      case 'Distribuidor':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Laboratório':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Importador':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Fabricante':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAvaliacaoStars = (avaliacao: number) => {
    const stars = [];
    const fullStars = Math.floor(avaliacao);
    const hasHalfStar = avaliacao % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="h-3 w-3 fill-yellow-200 text-yellow-400" />);
    }
    
    const emptyStars = 5 - Math.ceil(avaliacao);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="h-3 w-3 text-gray-300" />);
    }
    
    return stars;
  };

  const totalFornecedores = fornecedores.length;
  const fornecedoresAtivos = fornecedores.filter(f => f.status === 'ativo').length;
  const totalPedidos = 0; // Será implementado quando houver tabela de pedidos
  const totalCompras = 0; // Será implementado quando houver tabela de compras

  const formatCNPJ = (cnpj: string) => {
    if (!cnpj) return '';
    return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  };

  const formatPhone = (phone: string | null) => {
    if (!phone) return '';
    return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Gestão de Fornecedores</h1>
          <p className="text-neutral-600">Contratos e análise de performance de fornecedores</p>
        </div>
        <Link
          to="/fornecedores/novo"
          className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Novo Fornecedor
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
              <p className="text-sm text-neutral-600">Fornecedores Ativos</p>
              <p className="text-2xl font-bold text-green-600">{fornecedoresAtivos}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Truck className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Pedidos/Mês</p>
              <p className="text-2xl font-bold text-primary-600">{totalPedidos}</p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Package className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Total Compras</p>
              <p className="text-2xl font-bold text-secondary-600">
                R$ {totalCompras.toLocaleString('pt-BR')}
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
              <p className="text-sm text-neutral-600">Total Fornecedores</p>
              <p className="text-2xl font-bold text-neutral-900">
                {totalFornecedores}
              </p>
            </div>
            <div className="p-3 bg-neutral-50 rounded-lg">
              <TrendingDown className="h-6 w-6 text-neutral-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Fornecedores Table */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200">
          <h3 className="text-lg font-semibold text-neutral-900">
            Fornecedores ({filteredFornecedores.length})
          </h3>
        </div>
        
        {loading ? (
          <div className="p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-neutral-200 rounded w-1/4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-neutral-200 rounded"></div>
                <div className="h-4 bg-neutral-200 rounded w-5/6"></div>
                <div className="h-4 bg-neutral-200 rounded w-4/6"></div>
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="p-6 text-center">
            <p className="text-neutral-600">{error}</p>
            <button
              onClick={fetchFornecedores}
              className="mt-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 transition-colors"
            >
              Tentar novamente
            </button>
          </div>
        ) : filteredFornecedores.length === 0 ? (
          <div className="p-6 text-center">
            <p className="text-neutral-600">Nenhum fornecedor encontrado.</p>
          </div>
        ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Fornecedor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Contato
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Especialidade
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
              {filteredFornecedores.map((fornecedor) => (
                <tr key={fornecedor.id} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
                          <Truck className="h-5 w-5 text-primary-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-neutral-900">{fornecedor.nome}</div>
                        <div className="text-sm text-neutral-500">{formatCNPJ(fornecedor.cnpj)}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      {fornecedor.telefone && (
                        <div className="text-sm text-neutral-900">{formatPhone(fornecedor.telefone)}</div>
                      )}
                      {fornecedor.email && (
                        <div className="text-sm text-neutral-500">{fornecedor.email}</div>
                      )}
                      {fornecedor.contato_responsavel && (
                        <div className="text-xs text-neutral-400">{fornecedor.contato_responsavel}</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {fornecedor.especialidade ? (
                      <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full border bg-blue-100 text-blue-800 border-blue-200">
                        {fornecedor.especialidade}
                      </span>
                    ) : (
                      <span className="text-sm text-neutral-400">Não informado</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusBadge(fornecedor.status)}`}>
                      {fornecedor.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/fornecedores/${fornecedor.id}`}
                        className="text-primary-600 hover:text-primary-700"
                        title="Ver detalhes"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/fornecedores/${fornecedor.id}/editar`}
                        className="text-neutral-600 hover:text-neutral-700"
                        title="Editar"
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
        )}
      </div>
    </div>
  );
}