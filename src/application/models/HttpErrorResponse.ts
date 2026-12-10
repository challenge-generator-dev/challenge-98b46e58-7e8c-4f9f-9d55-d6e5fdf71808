import { FieldError } from '../../domain/models/FieldError';

// Cuerpo seguro: solo contiene información destinada al consumidor HTTP.
export interface HttpErrorBody {
  error: string;
  message: string;
  details?: FieldError[];
}

// La capa HTTP adapta este modelo a la respuesta concreta del framework.
export interface HttpErrorResponse {
  status: number;
  body: HttpErrorBody;
}