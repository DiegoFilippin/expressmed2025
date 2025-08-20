import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

interface OperadoraFormData {
  nome: string;
  cnpj: string;
  telefone: string;
  email: string;
  responsavel: string;
  tipo_contrato: string;
  percentual_desconto?: number;
  prazo_reembolso?: number;
  registro_ans?: string;
}

// Funções para máscaras
const formatCNPJ = (value: string) => {
  const numbers = value.replace(/\D/g, '');
  return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
};

const formatPhone = (value: string) => {
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 10) {
    return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  }
  return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
};

const removeMask = (value: string) => {
  return value.replace(/\D/g, '');
};

export default function NovaOperadora() {
  const navigate = useNavigate();
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<OperadoraFormData>();

  const onSubmit = async (data: OperadoraFormData) => {
    try {
      const { error } = await supabase
        .from('operadoras')
        .insert([{
          nome: data.nome,
          cnpj: removeMask(data.cnpj), // Remove máscara antes de salvar
          telefone: removeMask(data.telefone), // Remove máscara antes de salvar
          email: data.email,
          contato_responsavel: data.responsavel,
          tipo_contrato: data.tipo_contrato,
          percentual_desconto: data.percentual_desconto || 0,
          prazo_reembolso: data.prazo_reembolso || 30,
          registro_ans: data.registro_ans || null,
          status: 'ativo'
        }]);

      if (error) {
        console.error('Erro ao cadastrar operadora:', error);
        toast.error(`Erro ao cadastrar operadora: ${error.message}`);
        return;
      }

      toast.success('Operadora cadastrada com sucesso!');
      navigate('/operadoras');
    } catch (error) {
      console.error('Erro inesperado:', error);
      toast.error('Erro inesperado ao cadastrar operadora');
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate('/operadoras')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
        >
          <ArrowLeft className="h-5 w-5" />
          Voltar
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Nova Operadora</h1>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome da Operadora *
              </label>
              <input
                type="text"
                {...register('nome', { required: 'Nome é obrigatório' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Digite o nome da operadora"
              />
              {errors.nome && (
                <p className="mt-1 text-sm text-red-600">{errors.nome.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                CNPJ *
              </label>
              <input
                type="text"
                {...register('cnpj', { 
                  required: 'CNPJ é obrigatório',
                  pattern: {
                    value: /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$|^\d{14}$/,
                    message: 'CNPJ deve ter formato válido'
                  }
                })}
                onChange={(e) => {
                  const formatted = formatCNPJ(e.target.value);
                  e.target.value = formatted;
                  setValue('cnpj', formatted);
                }}
                maxLength={18}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="00.000.000/0000-00"
              />
              {errors.cnpj && (
                <p className="mt-1 text-sm text-red-600">{errors.cnpj.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Telefone *
              </label>
              <input
                type="tel"
                {...register('telefone', { required: 'Telefone é obrigatório' })}
                onChange={(e) => {
                  const formatted = formatPhone(e.target.value);
                  e.target.value = formatted;
                  setValue('telefone', formatted);
                }}
                maxLength={15}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="(11) 99999-9999"
              />
              {errors.telefone && (
                <p className="mt-1 text-sm text-red-600">{errors.telefone.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                {...register('email', { 
                  required: 'Email é obrigatório',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Email deve ter formato válido'
                  }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="contato@operadora.com.br"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Responsável *
              </label>
              <input
                type="text"
                {...register('responsavel', { required: 'Responsável é obrigatório' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Nome do responsável"
              />
              {errors.responsavel && (
                <p className="mt-1 text-sm text-red-600">{errors.responsavel.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Contrato *
              </label>
              <select
                {...register('tipo_contrato', { required: 'Tipo de contrato é obrigatório' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Selecione o tipo</option>
                <option value="Particular">Particular</option>
                <option value="Convênio">Convênio</option>
                <option value="SUS">SUS</option>
                <option value="Plano de Saúde">Plano de Saúde</option>
              </select>
              {errors.tipo_contrato && (
                <p className="mt-1 text-sm text-red-600">{errors.tipo_contrato.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Percentual de Desconto (%)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="100"
                {...register('percentual_desconto', { 
                  valueAsNumber: true,
                  min: { value: 0, message: 'Percentual deve ser maior ou igual a 0' },
                  max: { value: 100, message: 'Percentual deve ser menor ou igual a 100' }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0.00"
              />
              {errors.percentual_desconto && (
                <p className="mt-1 text-sm text-red-600">{errors.percentual_desconto.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prazo de Reembolso (dias)
              </label>
              <input
                type="number"
                min="0"
                {...register('prazo_reembolso', { 
                  valueAsNumber: true,
                  min: { value: 0, message: 'Prazo deve ser maior ou igual a 0' }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="30"
              />
              {errors.prazo_reembolso && (
                <p className="mt-1 text-sm text-red-600">{errors.prazo_reembolso.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Registro ANS
              </label>
              <input
                type="text"
                {...register('registro_ans', {
                  pattern: {
                    value: /^\d{6}$/,
                    message: 'Registro ANS deve conter 6 dígitos'
                  }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="123456"
                maxLength={6}
              />
              {errors.registro_ans && (
                <p className="mt-1 text-sm text-red-600">{errors.registro_ans.message}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">
                Número de registro da operadora na ANS (opcional)
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate('/operadoras')}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Save className="h-4 w-4" />
              {isSubmitting ? 'Salvando...' : 'Salvar Operadora'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}