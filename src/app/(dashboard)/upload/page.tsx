'use client';

import { Upload, CheckCircle2 } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { FileDropzone } from '@/components/upload/FileDropzone';
import { DataPreviewTable } from '@/components/upload/DataPreviewTable';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useUploadCommerce } from '@/hooks/useUploadCommerce';

/**
 * Pantalla principal de carga de archivo CSV.
 * Orquesta el flujo en 3 pasos visibles: seleccionar archivo → previsualizar → enviar.
 * Toda la lógica vive en useUploadCommerce; esta página solo renderiza la UI.
 */
export default function UploadPage() {
  const {
    file,
    preview,
    isParsing,
    isUploading,
    isSuccess,
    handleFileSelect,
    handleClear,
    handleUpload,
  } = useUploadCommerce();

  /**
   * Devuelve el Badge de estado del archivo según el paso actual del flujo.
   * Retorna null si no hay archivo seleccionado.
   */
  const getFileBadge = () => {
    if (!file) return null;
    if (isSuccess) return <Badge variant="success">Cargado exitosamente</Badge>;
    if (isParsing) return <Badge variant="info">Analizando...</Badge>;
    if (preview.length > 0) return <Badge variant="info">Listo para enviar</Badge>;
    return null;
  };

  return (
    <>
      <Header
        title="Carga de Archivo"
        subtitle="Sube el archivo commerce_DDMMYYYY.csv, revisa la previsualización y envíalo al servidor."
      />

      <div className="space-y-5">
        {/* Step 1: Select file */}
        <Card
          title="1. Seleccionar archivo CSV"
          subtitle="El nombre debe seguir el formato: commerce_DDMMYYYY.csv"
          actions={getFileBadge()}
        >
          <FileDropzone
            onFileSelect={handleFileSelect}
            isLoading={isParsing || isUploading}
            selectedFile={file}
            onClear={handleClear}
          />
        </Card>

        {/* Step 2: Preview */}
        {preview.length > 0 && !isSuccess && (
          <Card
            title="2. Previsualización de datos"
            subtitle={`Se encontraron ${preview.length} registros en el archivo`}
          >
            <DataPreviewTable data={preview} />
          </Card>
        )}

        {/* Step 3: Upload action */}
        {preview.length > 0 && (
          <div className="flex items-center justify-end gap-3 py-1">
            {!isSuccess && (
              <Button variant="secondary" onClick={handleClear} disabled={isUploading}>
                Cancelar
              </Button>
            )}
            <Button
              onClick={handleUpload}
              isLoading={isUploading}
              disabled={isSuccess}
              leftIcon={
                isSuccess
                  ? <CheckCircle2 className="h-4 w-4" />
                  : <Upload className="h-4 w-4" />
              }
              variant={isSuccess ? 'secondary' : 'primary'}
            >
              {isSuccess ? 'Archivo enviado' : `Enviar ${preview.length} registros`}
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
