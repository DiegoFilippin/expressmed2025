import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Users, Pill, AlertTriangle, CheckCircle, Clock, DollarSign } from 'lucide-react';

const dashboardData = {
  metrics: [
    {
      title: 'Pacientes Ativos',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'text-primary-600',
      bgColor: 'bg-primary-50',
    },
    {
      title: 'Dispensações Hoje',
      value: '23',
      change: '+8%',
      trend: 'up',
      icon: Pill,
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-50',
    },
    {
      title: 'Alertas Pendentes',
      value: '7',
      change: '-15%',
      trend: 'down',
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Economia Mensal',
      value: 'R$ 45.2K',
      change: '+22%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
  ],
  dispensacoes: [
    { mes: 'Jan', quantidade: 145, valor: 89000 },
    { mes: 'Fev', quantidade: 167, valor: 95000 },
    { mes: 'Mar', quantidade: 189, valor: 102000 },
    { mes: 'Abr', quantidade: 201, valor: 108000 },
    { mes: 'Mai', quantidade: 234, valor: 125000 },
    { mes: 'Jun', quantidade: 267, valor: 142000 },
  ],
  operadoras: [
    { name: 'Unimed', value: 45, color: '#2563EB' },
    { name: 'Bradesco Saúde', value: 30, color: '#059669' },
    { name: 'SulAmérica', value: 15, color: '#DC2626' },
    { name: 'Outros', value: 10, color: '#6B7280' },
  ],
  alertas: [
    {
      id: 1,
      tipo: 'dispensacao',
      paciente: 'Maria Silva',
      medicamento: 'Adalimumab 40mg',
      status: 'pendente',
      prazo: '2 dias',
      prioridade: 'alta',
    },
    {
      id: 2,
      tipo: 'interacao',
      paciente: 'João Santos',
      medicamento: 'Metotrexato + Ibuprofeno',
      status: 'atenção',
      prazo: '1 dia',
      prioridade: 'média',
    },
    {
      id: 3,
      tipo: 'estoque',
      paciente: '-',
      medicamento: 'Rituximab 500mg',
      status: 'baixo',
      prazo: '5 dias',
      prioridade: 'alta',
    },
  ],
};

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
          <p className="text-neutral-600">Visão geral da farmácia ExpressMed</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-neutral-500">Última atualização</p>
          <p className="text-sm font-medium text-neutral-900">{new Date().toLocaleString('pt-BR')}</p>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dashboardData.metrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <div key={index} className="bg-white rounded-lg shadow-card p-6 hover:shadow-card-hover transition-shadow">
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                  <Icon className={`h-6 w-6 ${metric.color}`} />
                </div>
                <div className={`flex items-center space-x-1 text-sm ${
                  metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendIcon className="h-4 w-4" />
                  <span>{metric.change}</span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold text-neutral-900">{metric.value}</h3>
                <p className="text-sm text-neutral-600">{metric.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dispensações Chart */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-900">Dispensações Mensais</h3>
            <select className="text-sm border border-neutral-300 rounded-md px-3 py-1 focus:outline-none focus:ring-1 focus:ring-primary-500">
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboardData.dispensacoes}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="mes" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Bar dataKey="quantidade" fill="#2563EB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Operadoras Chart */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-6">Distribuição por Operadora</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dashboardData.operadoras}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {dashboardData.operadoras.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-4">
            {dashboardData.operadoras.map((operadora, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: operadora.color }}
                />
                <span className="text-sm text-neutral-600">{operadora.name}</span>
                <span className="text-sm font-medium text-neutral-900">{operadora.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-neutral-900">Alertas e Notificações</h3>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            Ver todos
          </button>
        </div>
        
        <div className="space-y-4">
          {dashboardData.alertas.map((alerta) => {
            const getPriorityColor = (prioridade: string) => {
              switch (prioridade) {
                case 'alta': return 'bg-red-100 text-red-800 border-red-200';
                case 'média': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
                default: return 'bg-blue-100 text-blue-800 border-blue-200';
              }
            };

            const getStatusIcon = (tipo: string) => {
              switch (tipo) {
                case 'dispensacao': return <Clock className="h-4 w-4 text-blue-500" />;
                case 'interacao': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
                case 'estoque': return <Pill className="h-4 w-4 text-red-500" />;
                default: return <CheckCircle className="h-4 w-4 text-green-500" />;
              }
            };

            return (
              <div key={alerta.id} className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(alerta.tipo)}
                  <div>
                    <p className="font-medium text-neutral-900">
                      {alerta.paciente !== '-' ? alerta.paciente : 'Sistema'}
                    </p>
                    <p className="text-sm text-neutral-600">{alerta.medicamento}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-neutral-500">Prazo: {alerta.prazo}</span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(alerta.prioridade)}`}>
                    {alerta.prioridade}
                  </span>
                  <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                    Ação
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}