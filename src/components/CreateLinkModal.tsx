import React, { useState } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Button } from './Button';
import { api, APP_HOST } from '../utils/api';
import { useToast } from './Toast';

interface CreateLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateLinkModal({ isOpen, onClose, onSuccess }: CreateLinkModalProps) {
  const [to, setTo] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [errors, setErrors] = useState<{ to?: string; shortUrl?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useToast();

  const handleClose = () => {
    setTo('');
    setShortUrl('');
    setErrors({});
    onClose();
  };

  const validate = (): boolean => {
    const newErrors: { to?: string; shortUrl?: string } = {};

    if (!to.trim()) {
      newErrors.to = 'La URL de destino es requerida';
    } else {
      try {
        new URL(to);
      } catch {
        newErrors.to = 'Por favor ingresa una URL válida (ejemplo: https://example.com)';
      }
    }

    if (shortUrl.trim()) {
      if (!/^[A-Za-z0-9_-]+$/.test(shortUrl)) {
        newErrors.shortUrl = 'Solo se permiten letras, números, guiones y guiones bajos';
      } else if (shortUrl.length > 64) {
        newErrors.shortUrl = 'El código no puede exceder 64 caracteres';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsLoading(true);

    try {
      const result = await api.createLink({
        to: to.trim(),
        shortUrl: shortUrl.trim() || undefined
      });

      const shortCode = result.shortUrl.replace('/links/', '');
      showToast(`Enlace creado: ${shortCode}`, 'success');
      handleClose();
      onSuccess();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Error al crear el enlace';
      showToast(message, 'error');
      
      if (message.includes('código corto')) {
        setErrors({ shortUrl: message });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Crear nuevo enlace"
      size="md"
      footer={
        <>
          <Button variant="ghost" onClick={handleClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} isLoading={isLoading}>
            Crear enlace
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="to"
          label="URL de destino"
          type="url"
          placeholder="https://example.com"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          error={errors.to}
          required
          autoFocus
        />

        <Input
          id="shortUrl"
          label="Código corto (opcional)"
          type="text"
          placeholder="mi-enlace"
          value={shortUrl}
          onChange={(e) => setShortUrl(e.target.value)}
          error={errors.shortUrl}
          helperText="Si no especificas uno, se generará automáticamente"
        />

        {shortUrl.trim() && !errors.shortUrl && (
          <div className="p-3 bg-[var(--color-bg-muted)] rounded-lg">
            <p className="text-xs text-[var(--color-text-muted)] mb-1">Tu enlace corto será:</p>
            <p className="text-sm font-medium text-[var(--color-primary)]">
              https://{APP_HOST}/links/{shortUrl}
            </p>
          </div>
        )}
      </form>
    </Modal>
  );
}
