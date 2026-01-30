import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Button } from './Button';
import { api, type ShortLink } from '../utils/api';
import { useToast } from './Toast';

interface EditLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  link: ShortLink | null;
}

export function EditLinkModal({ isOpen, onClose, onSuccess, link }: EditLinkModalProps) {
  const [to, setTo] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (link && link.history.length > 0) {
      const latestHistory = link.history[link.history.length - 1];
      setTo(latestHistory.to);
    }
  }, [link]);

  const handleClose = () => {
    setTo('');
    setError('');
    onClose();
  };

  const validate = (): boolean => {
    if (!to.trim()) {
      setError('La URL de destino es requerida');
      return false;
    }

    try {
      new URL(to);
      setError('');
      return true;
    } catch {
      setError('Por favor ingresa una URL válida (ejemplo: https://example.com)');
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!link || !validate()) {
      return;
    }

    setIsLoading(true);

    try {
      await api.updateLink({
        shortLinkId: link.id,
        to: to.trim()
      });

      showToast('Enlace actualizado correctamente', 'success');
      handleClose();
      onSuccess();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Error al actualizar el enlace';
      showToast(message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (!link) return null;

  const shortCode = link.shortUrl.replace('/links/', '');

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Editar destino del enlace"
      size="md"
      footer={
        <>
          <Button variant="ghost" onClick={handleClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} isLoading={isLoading}>
            Guardar cambios
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-3 bg-[var(--color-bg-muted)] rounded-lg mb-4">
          <p className="text-xs text-[var(--color-text-muted)] mb-1">Código corto:</p>
          <p className="text-sm font-medium text-[var(--color-primary)]">{shortCode}</p>
        </div>

        <Input
          id="to"
          label="Nueva URL de destino"
          type="url"
          placeholder="https://example.com"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          error={error}
          required
          autoFocus
        />

        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-blue-800">
            💡 El cambio se guardará en el historial y comenzará a redirigir a la nueva URL.
          </p>
        </div>
      </form>
    </Modal>
  );
}
