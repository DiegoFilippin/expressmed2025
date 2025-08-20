import React, { useState, useEffect } from 'react';
import { Search, Filter, User, Calendar, AlertCircle } from 'lucide-react';
import { KanbanService } from '../services/KanbanService';
import { ProcessoKanban } from '../lib/supabase';

const columnsOrder = ['contato', 'cotacao', 'compra', 'dispensacao', 'envio', 'recebimento'];

const columnTitles: { [key: string]: string } = {
  contato: 'Contato',
  cotacao: 'Cotação',
  compra: 'Compra',
  dispensacao: 'Dispensação',
  envio: 'Envio',
  recebimento: 'Recebimento'
};

function KanbanCard({ item }: { item: ProcessoKanban }) {
  const getPrioridadeColor = (prioridade: string) => {
    switch (prioridade) {
      case 'alta':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'media':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'baixa':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'urgente':
        return 'bg-red-200 text-red-900 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-4 hover:shadow-md transition-shadow">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h4 className="font-medium text-neutral-900 text-sm">
              {item.paciente?.nome || 'Paciente não informado'}
            </h4>
            <p className="text-xs text-neutral-600 mt-1">
              {item.medicamento?.nome || 'Medicamento não informado'}
            </p>
          </div>
          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getPrioridadeColor(item.prioridade)}`}>
            {item.prioridade}
          </span>
        </div>

        {/* Responsável */}
        {item.responsavel && (
          <div className="flex items-center space-x-2">
            <User className="h-3 w-3 text-neutral-400" />
            <span className="text-xs text-neutral-600">{item.responsavel}</span>
          </div>
        )}

        {/* Data de início */}
        <div className="flex items-center space-x-2">
          <Calendar className="h-3 w-3 text-neutral-400" />
          <span className="text-xs text-neutral-600">
            {new Date(item.data_inicio).toLocaleDateString('pt-BR')}
          </span>
        </div>

        {/* Observações */}
        {item.observacoes && (
          <div className="text-xs text-neutral-600 line-clamp-2">
            {item.observacoes}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Kanban() {
  const [processos, setProcessos] = useState<ProcessoKanban[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');

  useEffect(() => {
    loadKanbanData();
  }, []);

  const loadKanbanData = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await KanbanService.getAll();
      setProcessos(result || []);
    } catch (err) {
      console.error('Erro ao carregar dados do Kanban:', err);
      setError('Erro ao carregar dados do Kanban');
    } finally {
      setLoading(false);
    }
  };

  // Organizar processos por status
  const processosPorStatus = columnsOrder.reduce((acc, status) => {
    acc[status] = processos.filter(processo => processo.status === status);
    return acc;
  }, {} as Record<string, ProcessoKanban[]>);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-2 text-neutral-600">Carregando processos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
          <p className="text-red-800">Erro ao carregar processos: {error}</p>
        </div>
        <button 
          onClick={loadKanbanData}
          className="mt-2 text-red-600 hover:text-red-800 underline"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Kanban</h1>
          <p className="text-neutral-600">Acompanhe o fluxo de processos</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Buscar processos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-50">
            <Filter className="h-4 w-4" />
            <span>Filtros</span>
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex space-x-6 overflow-x-auto pb-6">
        {columnsOrder.map((status) => {
          const items = processosPorStatus[status] || [];
          
          return (
            <div key={status} className="bg-neutral-50 rounded-lg p-4 min-h-[600px] w-80 flex-shrink-0">
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-medium text-neutral-900">{columnTitles[status]}</h3>
                  <p className="text-sm text-neutral-600">{items.length} itens</p>
                </div>
              </div>

              {/* Column Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <KanbanCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}