import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Edit, Phone, Mail, MapPin, Calendar, User, AlertTriangle, Activity, FileText } from 'lucide-react';
import { PacienteService, OperadoraService } from '../services';
import type { Paciente, Operadora } from '../lib/supabase';

interface PacienteDetalhado extends Paciente {
  operadoraNome: string;
  ultimaDispensacao?: string;
  medicamentosAtivos?: number;
  alertas?: number;
}

export default function DetalhesPaciente() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [paciente, setPaciente] = useState<PacienteDetalhado | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadPaciente(id);
    }
  }, [id]);

  const loadPaciente = async (pacienteId: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const [pacienteData, operadoras] = await Promise.all([
        PacienteService.getById(pacienteId),
        OperadoraService.getAll()
      ]);

      if (!pacienteData) {
        setError('Paciente não encontrado');
        return;
      }

      const operadoraNome = operadoras?.find(op => op.id === pacienteData.operadora_id)?.nome || 'N/A';
      
      const pacienteDetalhado: PacienteDetalhado = {
        ...pacienteData,
        operadoraNome,
        ultimaDispensacao: '2024-01-15', // TODO: Implementar busca real
        medicamentosAtivos: Math.floor(Math.random() * 5) + 1, // TODO: Implementar busca real
        alertas: Math.floor(Math.random() * 3) // TODO: Implementar busca real
      };

      setPaciente(pacienteDetalhado);
    } catch (err) {
      console.error('Erro ao carregar paciente:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-2 text-neutral-600">Carregando detalhes do paciente...</p>
        </div>
      </div>
    );
  }

  if (error || !paciente) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
          <p className="text-red-800">{error || 'Paciente não encontrado'}</p>
        </div>
        <button 
          onClick={() => navigate('/pacientes')}
          className="mt-2 text-red-600 hover:text-red-800 underline"
        >
          Voltar para lista de pacientes
        </button>
      </div>
    );
  }

  const formatCPF = (cpf: string) => {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  };

  const formatPhone = (phone: string) => {
    return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/pacientes')}
            className="p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Detalhes do Paciente</h1>
            <p className="text-neutral-600">Informações completas do paciente</p>
          </div>
        </div>
        <Link
          to={`/pacientes/${paciente.id}/editar`}
          className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
        >
          <Edit className="h-4 w-4 mr-2" />
          Editar Paciente
        </Link>
      </div>

      {/* Patient Info Card */}
      <div className="bg-white rounded-lg shadow-card overflow-hidden">
        <div className="px-6 py-4 bg-primary-50 border-b border-primary-100">
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-xl font-bold text-primary-600">
                {paciente.nome.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-neutral-900">{paciente.nome}</h2>
              <p className="text-neutral-600">CPF: {formatCPF(paciente.cpf)}</p>
              <div className="flex items-center mt-1">
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                  paciente.status === 'ativo' ? 'bg-green-100 text-green-800 border border-green-200' : 
                  paciente.status === 'inativo' ? 'bg-red-100 text-red-800 border border-red-200' :
                  'bg-yellow-100 text-yellow-800 border border-yellow-200'
                }`}>
                  {paciente.status === 'ativo' ? 'Ativo' : 
                   paciente.status === 'inativo' ? 'Inativo' : 
                   paciente.status === 'suspenso' ? 'Suspenso' : paciente.status}
                </span>
                {(paciente.alertas || 0) > 0 && (
                  <div className="ml-2 flex items-center space-x-1">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span className="text-sm text-red-600">{paciente.alertas} alertas</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Informações Pessoais */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900 flex items-center">
                <User className="h-5 w-5 mr-2 text-primary-600" />
                Informações Pessoais
              </h3>
              
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-neutral-700">Data de Nascimento</label>
                  <div className="flex items-center mt-1">
                    <Calendar className="h-4 w-4 mr-2 text-neutral-400" />
                    <span className="text-neutral-900">
                      {new Date(paciente.data_nascimento).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-neutral-700">Telefone</label>
                  <div className="flex items-center mt-1">
                    <Phone className="h-4 w-4 mr-2 text-neutral-400" />
                    <span className="text-neutral-900">{formatPhone(paciente.telefone)}</span>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-neutral-700">Email</label>
                  <div className="flex items-center mt-1">
                    <Mail className="h-4 w-4 mr-2 text-neutral-400" />
                    <span className="text-neutral-900">{paciente.email}</span>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-neutral-700">Endereço</label>
                  <div className="flex items-center mt-1">
                    <MapPin className="h-4 w-4 mr-2 text-neutral-400" />
                    <span className="text-neutral-900">{paciente.endereco}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Informações Médicas */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-neutral-900 flex items-center">
                <Activity className="h-5 w-5 mr-2 text-primary-600" />
                Informações Médicas
              </h3>
              
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-neutral-700">Operadora de Saúde</label>
                  <p className="text-neutral-900 mt-1">{paciente.operadoraNome}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-neutral-700">Medicamentos Ativos</label>
                  <p className="text-neutral-900 mt-1">{paciente.medicamentosAtivos || 0} medicamentos</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-neutral-700">Última Dispensação</label>
                  <p className="text-neutral-900 mt-1">
                    {paciente.ultimaDispensacao 
                      ? new Date(paciente.ultimaDispensacao).toLocaleDateString('pt-BR')
                      : 'Nenhuma dispensação registrada'
                    }
                  </p>
                </div>
                
                {paciente.observacoes && (
                  <div>
                    <label className="text-sm font-medium text-neutral-700">Observações</label>
                    <p className="text-neutral-900 mt-1">{paciente.observacoes}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Medicamentos Ativos</p>
              <p className="text-2xl font-bold text-primary-600">{paciente.medicamentosAtivos || 0}</p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Activity className="h-6 w-6 text-primary-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Alertas Ativos</p>
              <p className="text-2xl font-bold text-red-600">{paciente.alertas || 0}</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-600">Prontuário</p>
              <p className="text-sm text-neutral-900">Ver histórico completo</p>
            </div>
            <div className="p-3 bg-neutral-50 rounded-lg">
              <FileText className="h-6 w-6 text-neutral-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}