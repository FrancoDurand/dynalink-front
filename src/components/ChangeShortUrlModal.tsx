import React, { useState } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Button } from './Button';
import { api, type ShortLink, APP_HOST } from '../utils/api';
import { useToast } from './Toast';
import { AlertTriangle } from 'lucide-react';

interface ChangeShortUrlModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  link: ShortLink | null;
}

export function ChangeShortUrlModal({ isOpen, onClose, onSuccess, link }: ChangeShortUrlModalProps) {
  const [newShortUrl, setNewShortUrl] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const { showToast } = useToast();

  const handleClose = () => {
    setNewShortUrl('');
    setError('');
    setConfirmed(false);
    onClose();
  };

  const validate = (): boolean => {
    if (!newShortUrl.trim()) {
      setError('El código corto es requerido');
      return false;
    }

    if (!/^[A-Za-z0-9_-]+$/.test(newShortUrl)) {
      setError('Solo se permiten letras, números, guiones y guiones bajos');
      return false;
    }

    if (newShortUrl.length > 64) {
      setError('El código no puede exceder 64 caracteres');
      return false;
    }

    setError('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!link || !validate()) {
      return;
    }

    if (!confirmed) {
      setConfirmed(true);
      return;
    }

    setIsLoading(true);

    try {
      await api.updateShortUrl({
        shortLinkId: link.id,
        shortUrl: newShortUrl.trim()
      });

      showToast('Código corto actualizado correctamente', 'success');
      handleClose();
      onSuccess();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Error al cambiar el código corto';
      showToast(message, 'error');
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!link) return null;

  const currentShortCode = link.shortUrl.replace('/links/', '');

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Cambiar código corto"
      size="md"
      footer={
        <>
          <Button variant="ghost" onClick={handleClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            isLoading={isLoading}
            variant={confirmed ? 'danger' : 'primary'}
          >
            {confirmed ? 'Confirmar cambio' : 'Continuar'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-3 bg-[var(--color-bg-muted)] rounded-lg mb-4">
          <p className="text-xs text-[var(--color-text-muted)] mb-1">Código actual:</p>
          <p className="text-sm font-medium text-[var(--color-text-secondary)]">{currentShortCode}</p>
        </div>

        <Input
          id="newShortUrl"
          label="Nuevo código corto"
          type="text"
          placeholder="mi-nuevo-enlace"
          value={newShortUrl}
          onChange={(e) => {
            setNewShortUrl(e.target.value);
            setConfirmed(false);
          }}
          error={error}
          required
          autoFocus
        />

        {newShortUrl.trim() && !error && (
          <div className="p-3 bg-[var(--color-bg-muted)] rounded-lg">
            <p className="text-xs text-[var(--color-text-muted)] mb-1">Nuevo enlace:</p>
            <p className="text-sm font-medium text-[var(--color-primary)]">
              https://{APP_HOST}/links/{newShortUrl}
            </p>
          </div>
        )}

        <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
          <div className="flex gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="text-sm font-medium text-amber-900">Advertencia importante</p>
              <ul className="text-xs text-amber-800 space-y-1 list-disc list-inside">
                <li>El código anterior dejará de funcionar inmediatamente</li>
                <li>Los enlaces antiguos compartidos mostrarán error 404</li>
                <li>El historial de redirecciones se mantiene intacto</li>
                <li>Esta acción no se puede deshacer fácilmente</li>
              </ul>
            </div>
          </div>
        </div>

        {confirmed && (
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <p className="text-sm text-red-800">
              ⚠️ Haz clic en "Confirmar cambio" para proceder con esta acción permanente.
            </p>
          </div>
        )}
      </form>
    </Modal>
  );
}
