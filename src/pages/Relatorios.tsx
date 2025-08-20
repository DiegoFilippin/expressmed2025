import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar, Download, Filter, TrendingUp, TrendingDown, DollarSign, Package, Users, FileText, Eye } from 'lucide-react';

const dispensacoesData = [
  { mes: 'Jan', dispensacoes: 45, valor: 125000, margem: 15.2 },
  { mes: 'Fev', dispensacoes: 52, valor: 142000, margem: 16.8 },
  { mes: 'Mar', dispensacoes: 48, valor: 135000, margem: 14.5 },
  { mes: 'Abr', dispensacoes: 61, valor: 168000, margem: 18.3 },
  { mes: 'Mai', dispensacoes: 58, valor: 159000, margem: 17.1 },
  { mes: 'Jun', dispensacoes: 65, valor: 178000, margem: 19.2 }
];

const operadorasData = [
  { nome: 'Unimed', valor: 285000, dispensacoes: 85, margem: 16.5, cor: '#2563EB' },
  { nome: 'Bradesco Saúde', valor: 198000, dispensacoes: 62, margem: 18.2, cor: '#059669' },
  { nome: 'SulAmérica', valor: 156000, dispensacoes: 48, margem: 15.8, cor: '#DC2626' },
  { nome: 'Amil', valor: 142000, dispensacoes: 45, margem: 17.3, cor: '#7C3AED' },
  { nome: 'Porto Seguro', valor: 98000, dispensacoes: 32, margem: 14.2, cor: '#EA580C' }
];

const medicamentosData = [
  { medicamento: 'Adalimumab', dispensacoes: 28, valor: 168000, margemMedia: 18.5 },
  { medicamento: 'Rituximab', dispensacoes: 22, valor: 145000, margemMedia: 16.2 },
  { medicamento: 'Infliximab', dispensacoes: 19, valor: 125000, margemMedia: 17.8 },
  { medicamento: 'Etanercept', dispensacoes: 25, valor: 98000, margemMedia: 15.4 },
  { medicamento: 'Tocilizumab', dispensacoes: 15, valor: 89000, margemMedia: 19.1 }
];

const relatoriosDisponiveis = [
  {
    id: '1',
    titulo: 'Relatório Mensal de Dispensações',
    descricao: 'Análise completa das dispensações do mês atual',
    tipo: 'Operacional',
    dataGeracao: '2024-01-15',
    status: 'Disponível'
  },
  {
    id: '2',
    titulo: 'Análise Financeira por Operadora',
    descricao: 'Margem de lucro e performance por operadora',
    tipo: 'Financeiro',
    dataGeracao: '2024-01-14',
    status: 'Disponível'
  },
  {
    id: '3',
    titulo: 'Relatório de Medicamentos Alto Custo',
    descricao: 'Análise de dispensações de medicamentos especiais',
    tipo: 'Clínico',
    dataGeracao: '2024-01-13',
    status: 'Processando'
  },
  {
    id: '4',
    titulo: 'Análise de Fornecedores',
    descricao: 'Performance e economia com fornecedores',
    tipo: 'Compras',
    dataGeracao: '2024-01-12',
    status: 'Disponível'
  }
];

export default function Relatorios() {
  const [periodoSelecionado, setPeriodoSelecionado] = useState('6meses');
  const [tipoRelatorio, setTipoRelatorio] = useState('todos');
  const [operadoraSelecionada, setOperadoraSelecionada] = useState('todas');

  const totalDispensacoes = dispensacoesData.reduce((sum, item) => sum + item.dispensacoes, 0);
  const totalValor = dispensacoesData.reduce((sum, item) => sum + item.valor, 0);
  const margemMedia = dispensacoesData.reduce((sum, item) => sum + item.margem, 0) / dispensacoesData.length;
  const crescimentoMensal = ((dispensacoesData[dispensacoesData.length - 1].valor - dispensacoesData[0].valor) / dispensacoesData[0].valor * 100);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Disponível':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Processando':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Erro':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTipoBadge = (tipo: string) => {
    switch (tipo) {
      case 'Financeiro':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Operacional':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Clínico':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Compras':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Relatórios e Análises</h1>
          <p className="text-neutral-600">Análises financeiras e relatórios estratégicos</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="inline-flex items-center px-4 py-2 bg-secondary-600 text-white text-sm font-medium rounded-md hover:bg-secondary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary-500 transition-colors">
            <Download className="h-4 w-4 mr-2" />
            Exportar Dados
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors">
            <FileText className="h-4 w-4 mr-2" />
            Gerar Relatório
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Período</label>
            <select
              value={periodoSelecionado}
              onChange={(e) => setPeriodoSelecionado(e.target.value)}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="1mes">Último mês</option>
              <option value="3meses">Últimos 3 meses</option>
              <option value="6meses">Últimos 6 meses</option>
              <option value="1ano">Último ano</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Tipo de Relatório</label>
            <select
              value={tipoRelatorio}
              onChange={(e) => setTipoRelatorio(e.target.value)}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="todos">Todos os tipos</option>
              <option value="Financeiro">Financeiro</option>
              <option value="Operacional">Operacional</option>
              <option value="Clínico">Clínico</option>
              <option value="Compras">Compras</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Operadora</label>
            <select
              value={operadoraSelecionada}
              onChange={(e) => setOperadoraSelecionada(e.target.value)}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="todas">Todas as operadoras</option>
              {operadorasData.map(operadora => (
                <option key={operadora.nome} value={operadora.nome}>{operadora.nome}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Total Dispensações</p>
              <p className="text-2xl font-bold text-primary-600">{totalDispensacoes}</p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12% vs mês anterior
              </p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Package className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Faturamento Total</p>
              <p className="text-2xl font-bold text-secondary-600">
                R$ {totalValor.toLocaleString('pt-BR')}
              </p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +{crescimentoMensal.toFixed(1)}% vs período anterior
              </p>
            </div>
            <div className="p-3 bg-secondary-50 rounded-lg">
              <DollarSign className="h-6 w-6 text-secondary-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Margem Média</p>
              <p className="text-2xl font-bold text-green-600">{margemMedia.toFixed(1)}%</p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +2.3% vs período anterior
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Operadoras Ativas</p>
              <p className="text-2xl font-bold text-purple-600">{operadorasData.length}</p>
              <p className="text-xs text-neutral-500 mt-1">
                Contratos ativos
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dispensações por Mês */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Dispensações por Mês</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dispensacoesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="dispensacoes" fill="#2563EB" name="Dispensações" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Faturamento e Margem */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Faturamento e Margem</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dispensacoesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="valor" fill="#059669" name="Faturamento (R$)" />
              <Line yAxisId="right" type="monotone" dataKey="margem" stroke="#DC2626" name="Margem (%)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance por Operadora */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Performance por Operadora</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Gráfico de Pizza */}
          <div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={operadorasData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ nome, valor }) => `${nome}: R$ ${valor.toLocaleString('pt-BR')}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="valor"
                >
                  {operadorasData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.cor} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Tabela de Performance */}
          <div className="space-y-3">
            {operadorasData.map((operadora, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: operadora.cor }}
                  ></div>
                  <div>
                    <p className="font-medium text-neutral-900">{operadora.nome}</p>
                    <p className="text-sm text-neutral-600">{operadora.dispensacoes} dispensações</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-secondary-600">
                    R$ {operadora.valor.toLocaleString('pt-BR')}
                  </p>
                  <p className="text-sm text-green-600">{operadora.margem}% margem</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Medicamentos */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Top Medicamentos por Faturamento</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Medicamento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Dispensações
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Faturamento
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">
                  Margem Média
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-200">
              {medicamentosData.map((medicamento, index) => (
                <tr key={index} className="hover:bg-neutral-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-neutral-900">{medicamento.medicamento}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-neutral-900">{medicamento.dispensacoes}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-secondary-600">
                      R$ {medicamento.valor.toLocaleString('pt-BR')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-green-600">{medicamento.margemMedia}%</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Relatórios Disponíveis */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Relatórios Disponíveis</h3>
        <div className="space-y-3">
          {relatoriosDisponiveis.map((relatorio) => (
            <div key={relatorio.id} className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <h4 className="font-medium text-neutral-900">{relatorio.titulo}</h4>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getTipoBadge(relatorio.tipo)}`}>
                    {relatorio.tipo}
                  </span>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusBadge(relatorio.status)}`}>
                    {relatorio.status}
                  </span>
                </div>
                <p className="text-sm text-neutral-600 mt-1">{relatorio.descricao}</p>
                <p className="text-xs text-neutral-500 mt-1">
                  Gerado em {new Date(relatorio.dataGeracao).toLocaleDateString('pt-BR')}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {relatorio.status === 'Disponível' && (
                  <>
                    <button className="p-2 text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-secondary-600 hover:text-secondary-700 hover:bg-secondary-50 rounded">
                      <Download className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}