export interface DispositivoIot {
  id: string;
  nombre: string;
  tipo: string;
  identificadorDispositivo: string;
  vinculadoEn: string;
}

export interface VincularDispositivoInput {
  identificadorDispositivo: string;
  nombre: string;
  tipo: string;
}
