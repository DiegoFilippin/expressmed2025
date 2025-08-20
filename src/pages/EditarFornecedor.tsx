import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Building2, Phone, Mail, MapPin, User, FileText } from 'lucide-react';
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
}

export default function EditarFornecedor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Fornecedor>({
    id: '',
    nome: '',
    cnpj: '',
    telefone: '',
    email: '',
    endereco: '',
    contato_responsavel: '',
    especialidade: '',
    status: 'ativo'
  });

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

      setFormData({
        id: data.id,
        nome: data.nome || '',
        cnpj: data.cnpj || '',
        telefone: data.telefone || '',
        email: data.email || '',
        endereco: data.endereco || '',
        contato_responsavel: data.contato_responsavel || '',
        especialidade: data.especialidade || '',
        status: data.status || 'ativo'
      });
    } catch (error: any) {
      console.error('Erro ao buscar fornecedor:', error);
      setError('Erro ao carregar dados do fornecedor');
      toast.error('Erro ao carregar dados do fornecedor');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const formatCNPJ = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 14) {
      return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    }
    return value;
  };

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return value;
  };

  const handleCNPJChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCNPJ(e.target.value);
    setFormData(prev => ({ ...prev, cnpj: formatted }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setFormData(prev => ({ ...prev, telefone: formatted }));
  };

  const removeMask = (value: string) => {
    return value.replace(/\D/g, '');
  };

  const validateForm = () => {
    if (!formData.nome.trim()) {
      toast.error('Nome é obrigatório');
      return false;
    }
    if (!formData.cnpj.trim()) {
      toast.error('CNPJ é obrigatório');
      return false;
    }
    if (removeMask(formData.cnpj).length !== 14) {
      toast.error('CNPJ deve ter 14 dígitos');
      return false;
    }
    if (formData.telefone && removeMask(formData.telefone).length < 10) {
      toast.error('Telefone deve ter pelo menos 10 dígitos');
      return false;
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('E-mail inválido');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setSaving(true);

      const dataToUpdate = {
        nome: formData.nome.trim(),
        cnpj: removeMask(formData.cnpj),
        telefone: formData.telefone ? removeMask(formData.telefone) : null,
        email: formData.email.trim() || null,
        endereco: formData.endereco.trim() || null,
        contato_responsavel: formData.contato_responsavel.trim() || null,
        especialidade: formData.especialidade.trim() || null,
        status: formData.status,
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('fornecedores')
        .update(dataToUpdate)
        .eq('id', id);

      if (error) {
        throw error;
      }

      toast.success('Fornecedor atualizado com sucesso!');
      navigate(`/fornecedores/${id}`);
    } catch (error: any) {
      console.error('Erro ao atualizar fornecedor:', error);
      toast.error('Erro ao atualizar fornecedor');
    } finally {
      setSaving(false);
    }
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
              <div className="h-10 w-full bg-neutral-200 rounded animate-pulse"></div>
              <div className="h-10 w-full bg-neutral-200 rounded animate-pulse"></div>
              <div className="h-10 w-full bg-neutral-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/fornecedores')}
            className="p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-bold text-neutral-900">Erro ao carregar fornecedor</h1>
        </div>
        <div className="bg-white rounded-lg shadow-card p-6">
          <div className="text-center py-8">
            <p className="text-neutral-600 mb-4">{error}</p>
            <button
              onClick={() => navigate('/fornecedores')}
              className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-md hover:bg-primary-700 transition-colors"
            >
              Voltar para Fornecedores
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate(`/fornecedores/${id}`)}
          className="p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Editar Fornecedor</h1>
          <p className="text-neutral-600">Atualize as informações do fornecedor</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-6 flex items-center">
            <Building2 className="h-5 w-5 mr-2 text-primary-600" />
            Informações Básicas
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="nome" className="block text-sm font-medium text-neutral-700 mb-2">
                Nome da Empresa *
              </label>
              <input
                type="text"
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleInputChange}
                required
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Digite o nome da empresa"
              />
            </div>
            
            <div>
              <label htmlFor="cnpj" className="block text-sm font-medium text-neutral-700 mb-2">
                CNPJ *
              </label>
              <input
                type="text"
                id="cnpj"
                name="cnpj"
                value={formData.cnpj}
                onChange={handleCNPJChange}
                required
                maxLength={18}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="00.000.000/0000-00"
              />
            </div>
            
            <div>
              <label htmlFor="especialidade" className="block text-sm font-medium text-neutral-700 mb-2">
                Especialidade
              </label>
              <input
                type="text"
                id="especialidade"
                name="especialidade"
                value={formData.especialidade}
                onChange={handleInputChange}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Ex: Medicamentos oncológicos"
              />
            </div>
            
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-neutral-700 mb-2">
                Status *
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                required
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              >
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-6 flex items-center">
            <Phone className="h-5 w-5 mr-2 text-primary-600" />
            Informações de Contato
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="telefone" className="block text-sm font-medium text-neutral-700 mb-2">
                <Phone className="h-4 w-4 inline mr-1" />
                Telefone
              </label>
              <input
                type="text"
                id="telefone"
                name="telefone"
                value={formData.telefone}
                onChange={handlePhoneChange}
                maxLength={15}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="(00) 00000-0000"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                <Mail className="h-4 w-4 inline mr-1" />
                E-mail
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="contato@empresa.com"
              />
            </div>
            
            <div>
              <label htmlFor="contato_responsavel" className="block text-sm font-medium text-neutral-700 mb-2">
                <User className="h-4 w-4 inline mr-1" />
                Contato Responsável
              </label>
              <input
                type="text"
                id="contato_responsavel"
                name="contato_responsavel"
                value={formData.contato_responsavel}
                onChange={handleInputChange}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Nome do responsável"
              />
            </div>
            
            <div>
              <label htmlFor="endereco" className="block text-sm font-medium text-neutral-700 mb-2">
                <MapPin className="h-4 w-4 inline mr-1" />
                Endereço
              </label>
              <textarea
                id="endereco"
                name="endereco"
                value={formData.endereco}
                onChange={handleInputChange}
                rows={3}
                className="w-full rounded-md border border-neutral-300 bg-white py-2 px-3 text-sm placeholder:text-neutral-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Endereço completo"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate(`/fornecedores/${id}`)}
            className="px-4 py-2 border border-neutral-300 text-neutral-700 text-sm font-medium rounded-md hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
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
  );
}