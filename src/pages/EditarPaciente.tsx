import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, AlertTriangle } from 'lucide-react';
import { PacienteService, OperadoraService } from '../services';
import type { Paciente, Operadora } from '../lib/supabase';

interface PacienteFormData {
  nome: string;
  cpf: string;
  data_nascimento: string;
  telefone: string;
  email: string;
  endereco: string;
  operadora_id: string;
  observacoes?: string;
  status: string;
}

export default function EditarPaciente() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [operadoras, setOperadoras] = useState<Operadora[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<PacienteFormData>();

  const watchTelefone = watch('telefone');
  const watchCpf = watch('cpf');

  useEffect(() => {
    loadData();
  }, [id]);

  useEffect(() => {
    if (watchTelefone) {
      const formatted = formatPhoneInput(watchTelefone);
      if (formatted !== watchTelefone) {
        setValue('telefone', formatted);
      }
    }
  }, [watchTelefone, setValue]);

  useEffect(() => {
    if (watchCpf) {
      const formatted = formatCPFInput(watchCpf);
      if (formatted !== watchCpf) {
        setValue('cpf', formatted);
      }
    }
  }, [watchCpf, setValue]);

  const loadData = async () => {
    if (!id) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const [pacienteData, operadorasData] = await Promise.all([
        PacienteService.getById(id),
        OperadoraService.getAll()
      ]);

      if (!pacienteData) {
        setError('Paciente não encontrado');
        return;
      }

      setOperadoras(operadorasData || []);
      
      // Preencher o formulário com os dados do paciente
      setValue('nome', pacienteData.nome);
      setValue('cpf', formatCPFInput(pacienteData.cpf));
      setValue('data_nascimento', pacienteData.data_nascimento);
      setValue('telefone', formatPhoneInput(pacienteData.telefone));
      setValue('email', pacienteData.email);
      setValue('endereco', pacienteData.endereco);
      setValue('operadora_id', pacienteData.operadora_id);
      setValue('observacoes', pacienteData.observacoes || '');
      setValue('status', pacienteData.status || 'ativo');
      
    } catch (err) {
      console.error('Erro ao carregar dados:', err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  };

  const formatPhoneInput = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return value;
  };

  const formatCPFInput = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    }
    return value;
  };

  const removeFormatting = (value: string) => {
    return value.replace(/\D/g, '');
  };

  const onSubmit = async (data: PacienteFormData) => {
    if (!id) return;
    
    try {
      setSaving(true);
      setError(null);
      
      const pacienteData: Partial<Paciente> = {
        nome: data.nome,
        cpf: removeFormatting(data.cpf),
        data_nascimento: data.data_nascimento,
        telefone: removeFormatting(data.telefone),
        email: data.email,
        endereco: data.endereco,
        operadora_id: data.operadora_id,
        observacoes: data.observacoes || null,
        status: data.status
      };

      await PacienteService.update(id, pacienteData);
      navigate(`/pacientes/${id}`);
    } catch (err) {
      console.error('Erro ao atualizar paciente:', err);
      setError(err instanceof Error ? err.message : 'Erro ao atualizar paciente');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-2 text-neutral-600">Carregando dados do paciente...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
          <p className="text-red-800">{error}</p>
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate(`/pacientes/${id}`)}
          className="p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Editar Paciente</h1>
          <p className="text-neutral-600">Atualize as informações do paciente</p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-card">
        <div className="px-6 py-4 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">Informações do Paciente</h2>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                <p className="text-red-800">{error}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nome */}
            <div className="md:col-span-2">
              <label htmlFor="nome" className="block text-sm font-medium text-neutral-700 mb-2">
                Nome Completo *
              </label>
              <input
                type="text"
                id="nome"
                {...register('nome', { 
                  required: 'Nome é obrigatório',
                  minLength: { value: 2, message: 'Nome deve ter pelo menos 2 caracteres' }
                })}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Digite o nome completo"
              />
              {errors.nome && (
                <p className="mt-1 text-sm text-red-600">{errors.nome.message}</p>
              )}
            </div>

            {/* CPF */}
            <div>
              <label htmlFor="cpf" className="block text-sm font-medium text-neutral-700 mb-2">
                CPF *
              </label>
              <input
                type="text"
                id="cpf"
                {...register('cpf', { 
                  required: 'CPF é obrigatório',
                  pattern: {
                    value: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
                    message: 'CPF deve estar no formato 000.000.000-00'
                  }
                })}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="000.000.000-00"
                maxLength={14}
              />
              {errors.cpf && (
                <p className="mt-1 text-sm text-red-600">{errors.cpf.message}</p>
              )}
            </div>

            {/* Data de Nascimento */}
            <div>
              <label htmlFor="data_nascimento" className="block text-sm font-medium text-neutral-700 mb-2">
                Data de Nascimento *
              </label>
              <input
                type="date"
                id="data_nascimento"
                {...register('data_nascimento', { 
                  required: 'Data de nascimento é obrigatória'
                })}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              {errors.data_nascimento && (
                <p className="mt-1 text-sm text-red-600">{errors.data_nascimento.message}</p>
              )}
            </div>

            {/* Telefone */}
            <div>
              <label htmlFor="telefone" className="block text-sm font-medium text-neutral-700 mb-2">
                Telefone *
              </label>
              <input
                type="text"
                id="telefone"
                {...register('telefone', { 
                  required: 'Telefone é obrigatório',
                  pattern: {
                    value: /^\(\d{2}\) \d{5}-\d{4}$/,
                    message: 'Telefone deve estar no formato (00) 00000-0000'
                  }
                })}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="(00) 00000-0000"
                maxLength={15}
              />
              {errors.telefone && (
                <p className="mt-1 text-sm text-red-600">{errors.telefone.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                {...register('email', { 
                  required: 'Email é obrigatório',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Email inválido'
                  }
                })}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="email@exemplo.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Endereço */}
            <div className="md:col-span-2">
              <label htmlFor="endereco" className="block text-sm font-medium text-neutral-700 mb-2">
                Endereço *
              </label>
              <input
                type="text"
                id="endereco"
                {...register('endereco', { 
                  required: 'Endereço é obrigatório'
                })}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Digite o endereço completo"
              />
              {errors.endereco && (
                <p className="mt-1 text-sm text-red-600">{errors.endereco.message}</p>
              )}
            </div>

            {/* Operadora */}
            <div>
              <label htmlFor="operadora_id" className="block text-sm font-medium text-neutral-700 mb-2">
                Operadora de Saúde *
              </label>
              <select
                id="operadora_id"
                {...register('operadora_id', { 
                  required: 'Operadora é obrigatória'
                })}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="">Selecione uma operadora</option>
                {operadoras.map(operadora => (
                  <option key={operadora.id} value={operadora.id}>
                    {operadora.nome}
                  </option>
                ))}
              </select>
              {errors.operadora_id && (
                <p className="mt-1 text-sm text-red-600">{errors.operadora_id.message}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-neutral-700 mb-2">
                Status
              </label>
              <select
                id="status"
                {...register('status')}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
                <option value="suspenso">Suspenso</option>
              </select>
            </div>

            {/* Observações */}
            <div className="md:col-span-2">
              <label htmlFor="observacoes" className="block text-sm font-medium text-neutral-700 mb-2">
                Observações
              </label>
              <textarea
                id="observacoes"
                {...register('observacoes')}
                rows={3}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Observações adicionais sobre o paciente"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-neutral-200">
            <button
              type="button"
              onClick={() => navigate(`/pacientes/${id}`)}
              className="px-4 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Salvando...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar Alterações
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}