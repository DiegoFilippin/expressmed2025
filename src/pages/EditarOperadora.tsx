import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Building2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

interface OperadoraForm {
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
}

export default function EditarOperadora() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<OperadoraForm>();

  const watchTelefone = watch('telefone');
  const watchCnpj = watch('cnpj');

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

      // Preencher o formulário com os dados existentes
      setValue('nome', data.nome);
      setValue('cnpj', data.cnpj);
      setValue('telefone', data.telefone);
      setValue('email', data.email);
      setValue('responsavel_tecnico', data.responsavel_tecnico);
      setValue('tipo_contrato', data.tipo_contrato);
      setValue('percentual_desconto', data.percentual_desconto);
      setValue('prazo_reembolso', data.prazo_reembolso);
      setValue('registro_ans', data.registro_ans || '');
      setValue('ativo', data.ativo);
    } catch (error) {
      console.error('Erro ao buscar operadora:', error);
      toast.error('Erro ao carregar dados da operadora');
      navigate('/operadoras');
    } finally {
      setLoading(false);
    }
  };

  const formatTelefone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return value;
  };

  const formatCNPJ = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 14) {
      return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    }
    return value;
  };

  const removeMask = (value: string) => {
    return value.replace(/\D/g, '');
  };

  useEffect(() => {
    if (watchTelefone) {
      const formatted = formatTelefone(watchTelefone);
      if (formatted !== watchTelefone) {
        setValue('telefone', formatted);
      }
    }
  }, [watchTelefone, setValue]);

  useEffect(() => {
    if (watchCnpj) {
      const formatted = formatCNPJ(watchCnpj);
      if (formatted !== watchCnpj) {
        setValue('cnpj', formatted);
      }
    }
  }, [watchCnpj, setValue]);

  const onSubmit = async (data: OperadoraForm) => {
    if (!id) return;

    try {
      setSaving(true);

      // Remover máscaras antes de salvar
      const dataToSave = {
        ...data,
        telefone: removeMask(data.telefone),
        cnpj: removeMask(data.cnpj),
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('operadoras')
        .update(dataToSave)
        .eq('id', id);

      if (error) {
        console.error('Erro ao atualizar operadora:', error);
        toast.error('Erro ao atualizar operadora');
        return;
      }

      toast.success('Operadora atualizada com sucesso!');
      navigate(`/operadoras/${id}`);
    } catch (error) {
      console.error('Erro ao atualizar operadora:', error);
      toast.error('Erro ao atualizar operadora');
    } finally {
      setSaving(false);
    }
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4">
            <Link
              to={`/operadoras/${id}`}
              className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Voltar
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Editar Operadora</h1>
              <p className="text-gray-600">Atualize as informações da operadora</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <div className="flex items-center mb-6">
              <Building2 className="h-6 w-6 text-blue-600 mr-3" />
              <h2 className="text-lg font-semibold text-gray-900">Informações da Operadora</h2>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome da Operadora *
                  </label>
                  <input
                    type="text"
                    id="nome"
                    {...register('nome', { required: 'Nome é obrigatório' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Digite o nome da operadora"
                  />
                  {errors.nome && (
                    <p className="mt-1 text-sm text-red-600">{errors.nome.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="cnpj" className="block text-sm font-medium text-gray-700 mb-2">
                    CNPJ *
                  </label>
                  <input
                    type="text"
                    id="cnpj"
                    {...register('cnpj', { 
                      required: 'CNPJ é obrigatório',
                      pattern: {
                        value: /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/,
                        message: 'CNPJ deve ter o formato XX.XXX.XXX/XXXX-XX'
                      }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="XX.XXX.XXX/XXXX-XX"
                    maxLength={18}
                  />
                  {errors.cnpj && (
                    <p className="mt-1 text-sm text-red-600">{errors.cnpj.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="registro_ans" className="block text-sm font-medium text-gray-700 mb-2">
                    Registro ANS
                  </label>
                  <input
                    type="text"
                    id="registro_ans"
                    {...register('registro_ans')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Digite o registro ANS"
                  />
                </div>

                <div>
                  <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone *
                  </label>
                  <input
                    type="text"
                    id="telefone"
                    {...register('telefone', { 
                      required: 'Telefone é obrigatório',
                      pattern: {
                        value: /^\(\d{2}\) \d{5}-\d{4}$/,
                        message: 'Telefone deve ter o formato (XX) XXXXX-XXXX'
                      }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="(XX) XXXXX-XXXX"
                    maxLength={15}
                  />
                  {errors.telefone && (
                    <p className="mt-1 text-sm text-red-600">{errors.telefone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register('email', { 
                      required: 'E-mail é obrigatório',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'E-mail inválido'
                      }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Digite o e-mail"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="responsavel_tecnico" className="block text-sm font-medium text-gray-700 mb-2">
                    Responsável Técnico *
                  </label>
                  <input
                    type="text"
                    id="responsavel_tecnico"
                    {...register('responsavel_tecnico', { required: 'Responsável técnico é obrigatório' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Digite o nome do responsável técnico"
                  />
                  {errors.responsavel_tecnico && (
                    <p className="mt-1 text-sm text-red-600">{errors.responsavel_tecnico.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="tipo_contrato" className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de Contrato *
                  </label>
                  <select
                    id="tipo_contrato"
                    {...register('tipo_contrato', { required: 'Tipo de contrato é obrigatório' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Selecione o tipo</option>
                    <option value="Reembolso">Reembolso</option>
                    <option value="Coparticipação">Coparticipação</option>
                    <option value="Misto">Misto</option>
                  </select>
                  {errors.tipo_contrato && (
                    <p className="mt-1 text-sm text-red-600">{errors.tipo_contrato.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="percentual_desconto" className="block text-sm font-medium text-gray-700 mb-2">
                    Percentual de Desconto (%) *
                  </label>
                  <input
                    type="number"
                    id="percentual_desconto"
                    step="0.01"
                    min="0"
                    max="100"
                    {...register('percentual_desconto', { 
                      required: 'Percentual de desconto é obrigatório',
                      min: { value: 0, message: 'Percentual deve ser maior ou igual a 0' },
                      max: { value: 100, message: 'Percentual deve ser menor ou igual a 100' }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0.00"
                  />
                  {errors.percentual_desconto && (
                    <p className="mt-1 text-sm text-red-600">{errors.percentual_desconto.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="prazo_reembolso" className="block text-sm font-medium text-gray-700 mb-2">
                    Prazo de Reembolso (dias) *
                  </label>
                  <input
                    type="number"
                    id="prazo_reembolso"
                    min="1"
                    {...register('prazo_reembolso', { 
                      required: 'Prazo de reembolso é obrigatório',
                      min: { value: 1, message: 'Prazo deve ser maior que 0' }
                    })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="30"
                  />
                  {errors.prazo_reembolso && (
                    <p className="mt-1 text-sm text-red-600">{errors.prazo_reembolso.message}</p>
                  )}
                </div>

                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      {...register('ativo')}
                      className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                    />
                    <span className="ml-2 text-sm text-gray-700">Operadora ativa</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <Link
                  to={`/operadoras/${id}`}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </Link>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
      </div>
    </div>
  );
}