import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Building2, Phone, Mail, MapPin, User, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

interface Fornecedor {
  id: string;
  nome: string;
  cnpj: string;
  telefone: string;
  email: string;
  endereco: string;
  contato_responsavel: string;
  especialidade: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export default function DetalhesFornecedor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [fornecedor, setFornecedor] = useState<Fornecedor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchFornecedor();
    }
  }, [id]);

  const fetchFornecedor = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('fornecedores')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        throw error;
      }

      if (!data) {
        setError('Fornecedor não encontrado');
        return;
      }

      setFornecedor(data);
    } catch (error: any) {
      console.error('Erro ao buscar fornecedor:', error);
      setError('Erro ao carregar dados do fornecedor');
      toast.error('Erro ao carregar dados do fornecedor');
    } finally {
      setLoading(false);
    }
  };

  const formatCNPJ = (cnpj: string) => {
    if (!cnpj) return '';
    return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  };

  const formatPhone = (phone: string) => {
    if (!phone) return '';
    return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <div className="h-8 w-8 bg-neutral-200 rounded animate-pulse"></div>
          <div className="h-8 w-48 bg-neutral-200 rounded animate-pulse"></div>
        </div>
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="space-y-4">
            <div className="h-6 w-32 bg-neutral-200 rounded animate-pulse"></div>
            <div className="space-y-2">
              <div className="h-4 w-full bg-neutral-200 rounded animate-pulse"></div>
              <div className="h-4 w-3/4 bg-neutral-200 rounded animate-pulse"></div>
              <div className="h-4 w-1/2 bg-neutral-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !fornecedor) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/fornecedores')}
            className="p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-bold text-neutral-900">Fornecedor não encontrado</h1>
        </div>
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="text-center py-8">
            <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <p className="text-neutral-600 mb-4">{error || 'Fornecedor não encontrado'}</p>
            <Link
              to="/fornecedores"
              className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 transition-colors"
            >
              Voltar para Fornecedores
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/fornecedores')}
            className="p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">{fornecedor.nome}</h1>
            <p className="text-neutral-600">Detalhes do fornecedor</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
            fornecedor.status === 'ativo'
              ? 'bg-green-100 text-green-800 border border-green-200'
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            {fornecedor.status === 'ativo' ? (
              <CheckCircle className="h-4 w-4 mr-1" />
            ) : (
              <XCircle className="h-4 w-4 mr-1" />
            )}
            {fornecedor.status === 'ativo' ? 'Ativo' : 'Inativo'}
          </span>
          <Link
            to={`/fornecedores/${fornecedor.id}/editar`}
            className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 transition-colors"
          >
            <Edit className="h-4 w-4 mr-2" />
            Editar
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informações Básicas */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-card p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center">
              <Building2 className="h-5 w-5 mr-2 text-primary-600" />
              Informações Básicas
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium text-neutral-700">Nome da Empresa</label>
                <p className="text-neutral-900 mt-1">{fornecedor.nome}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-neutral-700">CNPJ</label>
                <p className="text-neutral-900 mt-1">{formatCNPJ(fornecedor.cnpj)}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-neutral-700">Especialidade</label>
                <p className="text-neutral-900 mt-1">{fornecedor.especialidade || 'Não informado'}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-neutral-700">Status</label>
                <p className="text-neutral-900 mt-1 capitalize">{fornecedor.status}</p>
              </div>
            </div>
          </div>

          {/* Informações de Contato */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center">
              <Phone className="h-5 w-5 mr-2 text-primary-600" />
              Informações de Contato
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-neutral-700 flex items-center">
                  <Phone className="h-4 w-4 mr-1" />
                  Telefone
                </label>
                <p className="text-neutral-900 mt-1">{formatPhone(fornecedor.telefone) || 'Não informado'}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-neutral-700 flex items-center">
                  <Mail className="h-4 w-4 mr-1" />
                  E-mail
                </label>
                <p className="text-neutral-900 mt-1">{fornecedor.email || 'Não informado'}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-neutral-700 flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  Contato Responsável
                </label>
                <p className="text-neutral-900 mt-1">{fornecedor.contato_responsavel || 'Não informado'}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-neutral-700 flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  Endereço
                </label>
                <p className="text-neutral-900 mt-1">{fornecedor.endereco || 'Não informado'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Informações do Sistema */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-primary-600" />
              Informações do Sistema
            </h3>
            
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-neutral-700">Data de Cadastro</label>
                <p className="text-neutral-900 mt-1">{formatDate(fornecedor.created_at)}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-neutral-700">Última Atualização</label>
                <p className="text-neutral-900 mt-1">{formatDate(fornecedor.updated_at)}</p>
              </div>
            </div>
          </div>

          {/* Ações Rápidas */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <h3 className="text-lg font-semibold text-neutral-900 mb-4">Ações Rápidas</h3>
            
            <div className="space-y-3">
              <Link
                to={`/fornecedores/${fornecedor.id}/editar`}
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-primary-600 text-primary-600 text-sm font-medium rounded-md hover:bg-primary-50 transition-colors"
              >
                <Edit className="h-4 w-4 mr-2" />
                Editar Fornecedor
              </Link>
              
              <button
                onClick={() => navigate('/fornecedores')}
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-neutral-300 text-neutral-700 text-sm font-medium rounded-md hover:bg-neutral-50 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar à Lista
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}