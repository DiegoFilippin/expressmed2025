// Exportar todos os serviços
export { OperadoraService } from './operadoraService'
export { PacienteService } from './pacienteService'
export { MedicamentoService } from './medicamentoService'
export { KanbanService } from './kanbanService'
export { DispensacaoService } from './dispensacaoService'

// Tipos re-exportados do Supabase
export type {
  Operadora,
  Paciente,
  Medicamento,
  ProcessoKanban,
  Dispensacao,
  Fornecedor,
  Contrato,
  Cotacao
} from '../lib/supabase'