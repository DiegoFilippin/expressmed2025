import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Calendar, TrendingUp, DollarSign, Package, Users, FileText, BarChart3 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

interface Operadora {
  id: string;
  nome: string;
  cnpj: string;
  telefone: string;
  email: string;
  responsavel_tecnico: string;
  tipo_contrato: string;
  percentual_desconto: number;
  prazo_reembolso: number;
  registro_ans?: string;
  ativo: boolean;
  created_at: string;
}

interface RelatorioData {
  totalPedidos: number;
  valorTotal: number;
  valorDesconto: number;
  pedidosPorMes: Array<{ mes: string; pedidos: number; valor: number }>;
  statusPedidos: Array<{ status: string; quantidade: number; cor: string }>;
  medicamentosMaisVendidos: Array<{ nome: string; quantidade: number; valor: number }>;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

export default function RelatorioOperadora() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [operadora, setOperadora] = useState<Operadora | null>(null);
  const [relatorioData, setRelatorioData] = useState<RelatorioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [periodo, setPeriodo] = useState('6meses');

  useEffect(() => {
    if (id) {
      fetchOperadora(id);
      fetchRelatorioData(id);
    }
  }, [id, periodo]);

  const fetchOperadora = async (operadoraId: string) => {
    try {
      const { data, error } = await supabase
        .from('operadoras')
        .select('*')
        .eq('id', operadoraId)
        .single();

      if (error) {
        console.error('Erro ao buscar operadora:', error);
        toast.error('Erro ao carregar dados da operadora');
        navigate('/operadoras');
        return;
      }

      setOperadora(data);
    } catch (error) {
      console.error('Erro ao buscar operadora:', error);
      toast.error('Erro ao carregar dados da operadora');
      navigate('/operadoras');
    }
  };

  const fetchRelatorioData = async (operadoraId: string) => {
    try {
      setLoading(true);
      
      // Simulando dados do relatório (em uma implementação real, estes dados viriam do Supabase)
      // Aqui você faria consultas reais às tabelas de pedidos, medicamentos, etc.
      const mockData: RelatorioData = {
        totalPedidos: 156,
        valorTotal: 245680.50,
        valorDesconto: 24568.05,
        pedidosPorMes: [
          { mes: 'Jan', pedidos: 18, valor: 28450.00 },
          { mes: 'Fev', pedidos: 22, valor: 35200.00 },
          { mes: 'Mar', pedidos: 25, valor: 42300.00 },
          { mes: 'Abr', pedidos: 28, valor: 38900.00 },
          { mes: 'Mai', pedidos: 32, valor: 51200.00 },
          { mes: 'Jun', pedidos: 31, valor: 49630.50 }
        ],
        statusPedidos: [
          { status: 'Entregue', quantidade: 98, cor: '#10B981' },
          { status: 'Em Trânsito', quantidade: 28, cor: '#3B82F6' },
          { status: 'Processando', quantidade: 18, cor: '#F59E0B' },
          { status: 'Cancelado', quantidade: 12, cor: '#EF4444' }
        ],
        medicamentosMaisVendidos: [
          { nome: 'Adalimumabe', quantidade: 45, valor: 67500.00 },
          { nome: 'Rituximabe', quantidade: 32, valor: 48000.00 },
          { nome: 'Infliximabe', quantidade: 28, valor: 42000.00 },
          { nome: 'Etanercepte', quantidade: 25, valor: 37500.00 },
          { nome: 'Tocilizumabe', quantidade: 22, valor: 33000.00 }
        ]
      };

      setRelatorioData(mockData);
    } catch (error) {
      console.error('Erro ao buscar dados do relatório:', error);
      toast.error('Erro ao carregar dados do relatório');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const exportarRelatorio = () => {
    toast.success('Relatório exportado com sucesso!');
    // Aqui você implementaria a lógica de exportação (PDF, Excel, etc.)
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando relatório...</p>
        </div>
      </div>
    );
  }

  if (!operadora || !relatorioData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Relatório não encontrado</h2>
          <p className="text-gray-600 mb-6">Não foi possível carregar o relatório da operadora.</p>
          <Link
            to="/operadoras"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar para Operadoras
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to={`/operadoras/${id}`}
                className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Voltar
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Relatório - {operadora.nome}</h1>
                <p className="text-gray-600">Análise de desempenho e estatísticas</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <select
                value={periodo}
                onChange={(e) => setPeriodo(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="3meses">Últimos 3 meses</option>
                <option value="6meses">Últimos 6 meses</option>
                <option value="1ano">Último ano</option>
              </select>
              <button
                onClick={exportarRelatorio}
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </button>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Package className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total de Pedidos</p>
                <p className="text-2xl font-bold text-gray-900">{relatorioData.totalPedidos}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Valor Total</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(relatorioData.valorTotal)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Desconto Aplicado</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(relatorioData.valorDesconto)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Ticket Médio</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(relatorioData.valorTotal / relatorioData.totalPedidos)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Pedidos por Mês */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
              Pedidos por Mês
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={relatorioData.pedidosPorMes}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'pedidos' ? value : formatCurrency(Number(value)),
                    name === 'pedidos' ? 'Pedidos' : 'Valor'
                  ]}
                />
                <Bar dataKey="pedidos" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Status dos Pedidos */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-blue-600" />
              Status dos Pedidos
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={relatorioData.statusPedidos}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ status, quantidade }) => `${status}: ${quantidade}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="quantidade"
                >
                  {relatorioData.statusPedidos.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.cor} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Valor por Mês */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
            Evolução do Valor por Mês
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={relatorioData.pedidosPorMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis tickFormatter={(value) => formatCurrency(value)} />
              <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Valor']} />
              <Line 
                type="monotone" 
                dataKey="valor" 
                stroke="#10B981" 
                strokeWidth={3}
                dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Medicamentos Mais Vendidos */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Package className="h-5 w-5 mr-2 text-blue-600" />
            Medicamentos Mais Vendidos
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Medicamento
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantidade
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Valor Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Valor Médio
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {relatorioData.medicamentosMaisVendidos.map((medicamento, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {medicamento.nome}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {medicamento.quantidade}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatCurrency(medicamento.valor)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatCurrency(medicamento.valor / medicamento.quantidade)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}