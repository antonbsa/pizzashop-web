import { Search, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function OrderTableFilters() {
  return (
    <form className="flex items-center gap-2">
      <span className="text-sm font-semibold">Filtros:</span>
      <input
        className="h-8 w-auto rounded-md border p-2"
        placeholder="ID do pedido"
      />
      <input
        className="h-8 w-[320px] rounded-md border p-2"
        placeholder="Nome do cliente"
      />
      <Select>
        <SelectTrigger className="h-8 w-[180px] rounded-md border px-2 text-left">
          <SelectValue placeholder="Status do pedido" />
        </SelectTrigger>
        <SelectContent defaultValue="all">
          <SelectItem value="all">Todos status</SelectItem>
          <SelectItem value="pending">Pendente</SelectItem>
          <SelectItem value="canceled">Cancelado</SelectItem>
          <SelectItem value="processing">Em produção</SelectItem>
          <SelectItem value="delivering">Em entrega</SelectItem>
          <SelectItem value="delivered">Entregue</SelectItem>
        </SelectContent>
      </Select>

      <Button type="submit" variant="secondary" size="sm">
        <Search className="mr-2 size-4" />
        Filtrar resultados
      </Button>

      <Button type="button" variant="outline" size="sm">
        <X className="mr-2 size-4" />
        Remover filtros
      </Button>
    </form>
  )
}
