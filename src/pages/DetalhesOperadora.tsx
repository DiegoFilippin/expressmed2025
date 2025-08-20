import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, FileText, Building2, Phone, Mail, User, Calendar, Percent, Clock, CheckCircle, XCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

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
  updated_at: string;
}

export default function DetalhesOperadora() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [operadora, setOperadora] = useState<Operadora | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchOperadora(id);
    }
  }, [id]);

  const fetchOperadora = async (operadoraId: string) => {
    try {
      setLoading(true);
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
    } finally {
      setLoading(false);
    }
  };

  const formatCNPJ = (cnpj: string) => {
    return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  };

  const formatTelefone = (telefone: string) => {
    return telefone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando dados da operadora...</p>
        </div>
      </div>
    );
  }

  if (!operadora) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Building2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Operadora não encontrada</h2>
          <p className="text-gray-600 mb-6">A operadora solicitada não foi encontrada.</p>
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
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/operadoras"
                className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Voltar
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{operadora.nome}</h1>
                <p className="text-gray-600">Detalhes da Operadora</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Link
                to={`/operadoras/${operadora.id}/editar`}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </Link>
              <Link
                to={`/operadoras/${operadora.id}/relatorio`}
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <FileText className="h-4 w-4 mr-2" />
                Relatório
              </Link>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="mb-6">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
            operadora.ativo 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {operadora.ativo ? (
              <CheckCircle className="h-4 w-4 mr-1" />
            ) : (
              <XCircle className="h-4 w-4 mr-1" />
            )}
            {operadora.ativo ? 'Ativa' : 'Inativa'}
          </span>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informações Básicas */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Building2 className="h-5 w-5 mr-2 text-blue-600" />
              Informações Básicas
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                <p className="text-gray-900">{operadora.nome}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CNPJ</label>
                <p className="text-gray-900">{formatCNPJ(operadora.cnpj)}</p>
              </div>
              {operadora.registro_ans && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Registro ANS</label>
                  <p className="text-gray-900">{operadora.registro_ans}</p>
                </div>
              )}
            </div>
          </div>

          {/* Contato */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Phone className="h-5 w-5 mr-2 text-blue-600" />
              Contato
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                <p className="text-gray-900">{formatTelefone(operadora.telefone)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                <p className="text-gray-900">{operadora.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Responsável Técnico</label>
                <p className="text-gray-900 flex items-center">
                  <User className="h-4 w-4 mr-2 text-gray-500" />
                  {operadora.responsavel_tecnico}
                </p>
              </div>
            </div>
          </div>

          {/* Contrato */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-blue-600" />
              Informações do Contrato
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Contrato</label>
                <p className="text-gray-900">{operadora.tipo_contrato}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Percentual de Desconto</label>
                <p className="text-gray-900 flex items-center">
                  <Percent className="h-4 w-4 mr-2 text-gray-500" />
                  {operadora.percentual_desconto}%
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Prazo de Reembolso</label>
                <p className="text-gray-900 flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-gray-500" />
                  {operadora.prazo_reembolso} dias
                </p>
              </div>
            </div>
          </div>

          {/* Histórico */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-blue-600" />
              Histórico
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Data de Cadastro</label>
                <p className="text-gray-900">{formatDate(operadora.created_at)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Última Atualização</label>
                <p className="text-gray-900">{formatDate(operadora.updated_at)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}