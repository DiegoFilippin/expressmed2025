import { useState } from 'react';
import { Save, Bell, Shield, Database, Globe, Mail, Phone, MapPin, Building, Key, Webhook, AlertTriangle, CheckCircle, Settings, User, Lock } from 'lucide-react';

interface ConfigSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
}

const configSections: ConfigSection[] = [
  {
    id: 'farmacia',
    title: 'Dados da Farmácia',
    icon: <Building className="h-5 w-5" />,
    description: 'Informações básicas e dados de contato'
  },
  {
    id: 'integracoes',
    title: 'Integrações',
    icon: <Database className="h-5 w-5" />,
    description: 'APIs e serviços externos'
  },
  {
    id: 'notificacoes',
    title: 'Notificações',
    icon: <Bell className="h-5 w-5" />,
    description: 'Alertas e comunicações'
  },
  {
    id: 'seguranca',
    title: 'Segurança',
    icon: <Shield className="h-5 w-5" />,
    description: 'Controle de acesso e auditoria'
  },
  {
    id: 'sistema',
    title: 'Sistema',
    icon: <Settings className="h-5 w-5" />,
    description: 'Configurações gerais do sistema'
  }
];

export default function Configuracoes() {
  const [activeSection, setActiveSection] = useState('farmacia');
  const [isLoading, setIsLoading] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  // Estados para os formulários
  const [farmaciaData, setFarmaciaData] = useState({
    nome: 'ExpressMed Farmácia Especializada',
    cnpj: '12.345.678/0001-90',
    inscricaoEstadual: '123.456.789.012',
    telefone: '(11) 3000-1000',
    email: 'contato@expressmed.com.br',
    endereco: 'Rua das Farmácias, 123',
    bairro: 'Centro',
    cidade: 'São Paulo',
    uf: 'SP',
    cep: '01234-567',
    responsavelTecnico: 'Dr. João Silva',
    crf: 'CRF-SP 12345'
  });

  const [integracoesData, setIntegracoesData] = useState({
    cmedApiKey: '****-****-****-1234',
    cmedStatus: 'conectado',
    supabaseUrl: 'https://projeto.supabase.co',
    supabaseStatus: 'conectado',
    emailProvider: 'smtp',
    emailHost: 'smtp.gmail.com',
    emailPort: '587',
    emailUser: 'sistema@expressmed.com.br',
    emailPassword: '****',
    smsProvider: 'twilio',
    smsApiKey: '****-****-****-5678',
    smsStatus: 'conectado'
  });

  const [notificacoesData, setNotificacoesData] = useState({
    emailDispensacao: true,
    emailEstoqueBaixo: true,
    emailVencimento: true,
    emailPagamento: false,
    smsDispensacao: true,
    smsEstoqueBaixo: false,
    smsVencimento: true,
    smsPagamento: false,
    pushNotifications: true,
    alertasAuditoria: true
  });

  const [segurancaData, setSegurancaData] = useState({
    sessaoTimeout: '30',
    tentativasLogin: '3',
    senhaComplexidade: 'alta',
    autenticacao2FA: false,
    logAuditoria: true,
    backupAutomatico: true,
    frequenciaBackup: 'diario'
  });

  const [sistemaData, setSistemaData] = useState({
    timezone: 'America/Sao_Paulo',
    idioma: 'pt-BR',
    formatoData: 'DD/MM/YYYY',
    formatoHora: '24h',
    moeda: 'BRL',
    decimais: '2',
    tema: 'claro',
    densidade: 'normal'
  });

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Simular salvamento
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSavedMessage('Configurações salvas com sucesso!');
      setTimeout(() => setSavedMessage(''), 3000);
    } catch (error) {
      setSavedMessage('Erro ao salvar configurações.');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'conectado':
        return (
          <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 border border-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Conectado
          </span>
        );
      case 'desconectado':
        return (
          <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800 border border-red-200">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Desconectado
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800 border border-yellow-200">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Verificando
          </span>
        );
    }
  };

  const renderFarmaciaSection = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Informações da Farmácia</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Nome da Farmácia</label>
            <input
              type="text"
              value={farmaciaData.nome}
              onChange={(e) => setFarmaciaData({...farmaciaData, nome: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">CNPJ</label>
            <input
              type="text"
              value={farmaciaData.cnpj}
              onChange={(e) => setFarmaciaData({...farmaciaData, cnpj: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Inscrição Estadual</label>
            <input
              type="text"
              value={farmaciaData.inscricaoEstadual}
              onChange={(e) => setFarmaciaData({...farmaciaData, inscricaoEstadual: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Telefone</label>
            <input
              type="text"
              value={farmaciaData.telefone}
              onChange={(e) => setFarmaciaData({...farmaciaData, telefone: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">E-mail</label>
            <input
              type="email"
              value={farmaciaData.email}
              onChange={(e) => setFarmaciaData({...farmaciaData, email: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">CEP</label>
            <input
              type="text"
              value={farmaciaData.cep}
              onChange={(e) => setFarmaciaData({...farmaciaData, cep: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-md font-medium text-neutral-900 mb-3">Endereço</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-neutral-700 mb-1">Logradouro</label>
            <input
              type="text"
              value={farmaciaData.endereco}
              onChange={(e) => setFarmaciaData({...farmaciaData, endereco: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Bairro</label>
            <input
              type="text"
              value={farmaciaData.bairro}
              onChange={(e) => setFarmaciaData({...farmaciaData, bairro: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Cidade</label>
            <input
              type="text"
              value={farmaciaData.cidade}
              onChange={(e) => setFarmaciaData({...farmaciaData, cidade: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">UF</label>
            <select
              value={farmaciaData.uf}
              onChange={(e) => setFarmaciaData({...farmaciaData, uf: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="SP">São Paulo</option>
              <option value="RJ">Rio de Janeiro</option>
              <option value="MG">Minas Gerais</option>
              {/* Adicionar outros estados */}
            </select>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-md font-medium text-neutral-900 mb-3">Responsável Técnico</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Nome</label>
            <input
              type="text"
              value={farmaciaData.responsavelTecnico}
              onChange={(e) => setFarmaciaData({...farmaciaData, responsavelTecnico: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">CRF</label>
            <input
              type="text"
              value={farmaciaData.crf}
              onChange={(e) => setFarmaciaData({...farmaciaData, crf: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderIntegracoesSection = () => (
    <div className="space-y-6">
      {/* CMED Integration */}
      <div className="border border-neutral-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <Database className="h-5 w-5 text-primary-600" />
            <h4 className="text-md font-medium text-neutral-900">API CMED</h4>
          </div>
          {getStatusBadge(integracoesData.cmedStatus)}
        </div>
        <p className="text-sm text-neutral-600 mb-3">Integração com a base de dados de medicamentos CMED</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">API Key</label>
            <input
              type="password"
              value={integracoesData.cmedApiKey}
              onChange={(e) => setIntegracoesData({...integracoesData, cmedApiKey: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div className="flex items-end">
            <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
              Testar Conexão
            </button>
          </div>
        </div>
      </div>

      {/* Supabase */}
      <div className="border border-neutral-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <Database className="h-5 w-5 text-secondary-600" />
            <h4 className="text-md font-medium text-neutral-900">Supabase</h4>
          </div>
          {getStatusBadge(integracoesData.supabaseStatus)}
        </div>
        <p className="text-sm text-neutral-600 mb-3">Banco de dados e autenticação</p>
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">URL do Projeto</label>
          <input
            type="url"
            value={integracoesData.supabaseUrl}
            onChange={(e) => setIntegracoesData({...integracoesData, supabaseUrl: e.target.value})}
            className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            readOnly
          />
        </div>
      </div>

      {/* Email */}
      <div className="border border-neutral-200 rounded-lg p-4">
        <div className="flex items-center space-x-3 mb-3">
          <Mail className="h-5 w-5 text-blue-600" />
          <h4 className="text-md font-medium text-neutral-900">Configuração de E-mail</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Servidor SMTP</label>
            <input
              type="text"
              value={integracoesData.emailHost}
              onChange={(e) => setIntegracoesData({...integracoesData, emailHost: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Porta</label>
            <input
              type="text"
              value={integracoesData.emailPort}
              onChange={(e) => setIntegracoesData({...integracoesData, emailPort: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Usuário</label>
            <input
              type="email"
              value={integracoesData.emailUser}
              onChange={(e) => setIntegracoesData({...integracoesData, emailUser: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Senha</label>
            <input
              type="password"
              value={integracoesData.emailPassword}
              onChange={(e) => setIntegracoesData({...integracoesData, emailPassword: e.target.value})}
              className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
        </div>
      </div>

      {/* SMS */}
      <div className="border border-neutral-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <Phone className="h-5 w-5 text-green-600" />
            <h4 className="text-md font-medium text-neutral-900">SMS (Twilio)</h4>
          </div>
          {getStatusBadge(integracoesData.smsStatus)}
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">API Key</label>
          <input
            type="password"
            value={integracoesData.smsApiKey}
            onChange={(e) => setIntegracoesData({...integracoesData, smsApiKey: e.target.value})}
            className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </div>
      </div>
    </div>
  );

  const renderNotificacoesSection = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Configurações de Notificações</h3>
        
        {/* Email Notifications */}
        <div className="border border-neutral-200 rounded-lg p-4 mb-4">
          <h4 className="text-md font-medium text-neutral-900 mb-3 flex items-center">
            <Mail className="h-4 w-4 mr-2" />
            Notificações por E-mail
          </h4>
          <div className="space-y-3">
            {[
              { key: 'emailDispensacao', label: 'Dispensação de medicamentos' },
              { key: 'emailEstoqueBaixo', label: 'Estoque baixo' },
              { key: 'emailVencimento', label: 'Medicamentos próximos ao vencimento' },
              { key: 'emailPagamento', label: 'Pagamentos pendentes' }
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-neutral-700">{label}</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificacoesData[key as keyof typeof notificacoesData] as boolean}
                    onChange={(e) => setNotificacoesData({...notificacoesData, [key]: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* SMS Notifications */}
        <div className="border border-neutral-200 rounded-lg p-4 mb-4">
          <h4 className="text-md font-medium text-neutral-900 mb-3 flex items-center">
            <Phone className="h-4 w-4 mr-2" />
            Notificações por SMS
          </h4>
          <div className="space-y-3">
            {[
              { key: 'smsDispensacao', label: 'Dispensação de medicamentos' },
              { key: 'smsEstoqueBaixo', label: 'Estoque baixo' },
              { key: 'smsVencimento', label: 'Medicamentos próximos ao vencimento' },
              { key: 'smsPagamento', label: 'Pagamentos pendentes' }
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-neutral-700">{label}</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificacoesData[key as keyof typeof notificacoesData] as boolean}
                    onChange={(e) => setNotificacoesData({...notificacoesData, [key]: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* System Notifications */}
        <div className="border border-neutral-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-neutral-900 mb-3 flex items-center">
            <Bell className="h-4 w-4 mr-2" />
            Notificações do Sistema
          </h4>
          <div className="space-y-3">
            {[
              { key: 'pushNotifications', label: 'Notificações push no navegador' },
              { key: 'alertasAuditoria', label: 'Alertas de auditoria e segurança' }
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-neutral-700">{label}</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificacoesData[key as keyof typeof notificacoesData] as boolean}
                    onChange={(e) => setNotificacoesData({...notificacoesData, [key]: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSegurancaSection = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Configurações de Segurança</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Timeout de Sessão (minutos)</label>
              <select
                value={segurancaData.sessaoTimeout}
                onChange={(e) => setSegurancaData({...segurancaData, sessaoTimeout: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="15">15 minutos</option>
                <option value="30">30 minutos</option>
                <option value="60">1 hora</option>
                <option value="120">2 horas</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Tentativas de Login</label>
              <select
                value={segurancaData.tentativasLogin}
                onChange={(e) => setSegurancaData({...segurancaData, tentativasLogin: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="3">3 tentativas</option>
                <option value="5">5 tentativas</option>
                <option value="10">10 tentativas</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Complexidade da Senha</label>
              <select
                value={segurancaData.senhaComplexidade}
                onChange={(e) => setSegurancaData({...segurancaData, senhaComplexidade: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="baixa">Baixa (6+ caracteres)</option>
                <option value="media">Média (8+ caracteres, números)</option>
                <option value="alta">Alta (12+ caracteres, números, símbolos)</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg">
              <div>
                <h4 className="text-sm font-medium text-neutral-900">Autenticação de Dois Fatores</h4>
                <p className="text-xs text-neutral-600">Adiciona uma camada extra de segurança</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={segurancaData.autenticacao2FA}
                  onChange={(e) => setSegurancaData({...segurancaData, autenticacao2FA: e.target.checked})}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg">
              <div>
                <h4 className="text-sm font-medium text-neutral-900">Log de Auditoria</h4>
                <p className="text-xs text-neutral-600">Registra todas as ações do sistema</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={segurancaData.logAuditoria}
                  onChange={(e) => setSegurancaData({...segurancaData, logAuditoria: e.target.checked})}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg">
              <div>
                <h4 className="text-sm font-medium text-neutral-900">Backup Automático</h4>
                <p className="text-xs text-neutral-600">Backup automático dos dados</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={segurancaData.backupAutomatico}
                  onChange={(e) => setSegurancaData({...segurancaData, backupAutomatico: e.target.checked})}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
            
            {segurancaData.backupAutomatico && (
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Frequência do Backup</label>
                <select
                  value={segurancaData.frequenciaBackup}
                  onChange={(e) => setSegurancaData({...segurancaData, frequenciaBackup: e.target.value})}
                  className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                >
                  <option value="diario">Diário</option>
                  <option value="semanal">Semanal</option>
                  <option value="mensal">Mensal</option>
                </select>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSistemaSection = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Configurações do Sistema</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Fuso Horário</label>
              <select
                value={sistemaData.timezone}
                onChange={(e) => setSistemaData({...sistemaData, timezone: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="America/Sao_Paulo">Brasília (GMT-3)</option>
                <option value="America/Manaus">Manaus (GMT-4)</option>
                <option value="America/Rio_Branco">Rio Branco (GMT-5)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Idioma</label>
              <select
                value={sistemaData.idioma}
                onChange={(e) => setSistemaData({...sistemaData, idioma: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="pt-BR">Português (Brasil)</option>
                <option value="en-US">English (US)</option>
                <option value="es-ES">Español</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Formato de Data</label>
              <select
                value={sistemaData.formatoData}
                onChange={(e) => setSistemaData({...sistemaData, formatoData: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Formato de Hora</label>
              <select
                value={sistemaData.formatoHora}
                onChange={(e) => setSistemaData({...sistemaData, formatoHora: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="24h">24 horas</option>
                <option value="12h">12 horas (AM/PM)</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Moeda</label>
              <select
                value={sistemaData.moeda}
                onChange={(e) => setSistemaData({...sistemaData, moeda: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="BRL">Real Brasileiro (R$)</option>
                <option value="USD">Dólar Americano ($)</option>
                <option value="EUR">Euro (€)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Casas Decimais</label>
              <select
                value={sistemaData.decimais}
                onChange={(e) => setSistemaData({...sistemaData, decimais: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="0">0 casas decimais</option>
                <option value="2">2 casas decimais</option>
                <option value="4">4 casas decimais</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Tema</label>
              <select
                value={sistemaData.tema}
                onChange={(e) => setSistemaData({...sistemaData, tema: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="claro">Claro</option>
                <option value="escuro">Escuro</option>
                <option value="auto">Automático</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Densidade da Interface</label>
              <select
                value={sistemaData.densidade}
                onChange={(e) => setSistemaData({...sistemaData, densidade: e.target.value})}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="compacta">Compacta</option>
                <option value="normal">Normal</option>
                <option value="confortavel">Confortável</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'farmacia':
        return renderFarmaciaSection();
      case 'integracoes':
        return renderIntegracoesSection();
      case 'notificacoes':
        return renderNotificacoesSection();
      case 'seguranca':
        return renderSegurancaSection();
      case 'sistema':
        return renderSistemaSection();
      default:
        return renderFarmaciaSection();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Configurações</h1>
          <p className="text-neutral-600">Configurações gerais do sistema</p>
        </div>
        {savedMessage && (
          <div className="flex items-center space-x-2 px-4 py-2 bg-green-50 text-green-800 rounded-md">
            <CheckCircle className="h-4 w-4" />
            <span className="text-sm">{savedMessage}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-card p-4">
            <nav className="space-y-2">
              {configSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 text-left text-sm font-medium rounded-md transition-colors ${
                    activeSection === section.id
                      ? 'bg-primary-50 text-primary-700 border-primary-200'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                  }`}
                >
                  {section.icon}
                  <div>
                    <div>{section.title}</div>
                    <div className="text-xs text-neutral-500">{section.description}</div>
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-card p-6">
            {renderContent()}
            
            {/* Save Button */}
            <div className="mt-8 pt-6 border-t border-neutral-200">
              <div className="flex justify-end">
                <button
                  onClick={handleSave}
                  disabled={isLoading}
                  className="inline-flex items-center px-6 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Salvando...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Salvar Configurações
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}