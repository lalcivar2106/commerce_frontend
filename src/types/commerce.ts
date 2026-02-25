// Record proveniente del CSV commerce_DDMMYYYY.csv
export interface CommerceRecord {
  pc_processdate: string;
  pc_nomcomred: string;
  pc_numdoc: string;
  [key: string]: string;
}

// Registro en cuarentena (no pasó las validaciones)
export interface QuarantineRecord {
  id?: number;
  pc_processdate: string;
  pc_nomcomred: string;
  pc_numdoc: string;
  motivo: string;
  [key: string]: string | number | undefined;
}

export interface UploadResponse {
  message: string;
  recordCount: number;
}

export interface ProcessResponse {
  message: string;
  quarantineCount: number;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}
