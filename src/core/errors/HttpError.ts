import { AppError } from './AppError';

export class NetworkError extends AppError {
    constructor(message = 'Falha de conexão com o servidor.') {
        super(message, 'NETWORK_ERROR', 0);
    }
}

export class ValidationError extends AppError {
    public readonly fields?: Record<string, string[]>;

    constructor(message = 'Dados inválidos.', fields?: Record<string, string[]>) {
        super(message, 'VALIDATION_ERROR', 422);
        if (fields) this.fields = fields;
    }
}