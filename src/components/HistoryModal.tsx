import React, { useState } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { type ShortLink } from '../utils/api';
import { ExternalLink, Copy, Check } from 'lucide-react';
import { IconButton } from './Button';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  link: ShortLink | null;
}

export function HistoryModal({ isOpen, onClose, link }: HistoryModalProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (url: string, index: number) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleOpen = (url: string) => {
    window.open(url, '_blank');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!link) return null;

  const shortCode = link.shortUrl.replace('/links/', '');
  // Reverse to show newest first
  const sortedHistory = [...link.history].reverse();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Historial de redirecciones"
      size="lg"
      footer={
        <Button variant="ghost" onClick={onClose}>
          Cerrar
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="p-3 bg-[var(--color-bg-muted)] rounded-lg">
          <p className="text-xs text-[var(--color-text-muted)] mb-1">Código corto:</p>
          <p className="text-sm font-medium text-[var(--color-primary)]">{shortCode}</p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium text-[var(--color-text-secondary)]">
            {link.history.length} {link.history.length === 1 ? 'entrada' : 'entradas'} en el historial
          </p>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="text-left py-3 px-2 text-sm font-medium text-[var(--color-text-secondary)]">
                    URL de destino
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-[var(--color-text-secondary)]">
                    Fecha
                  </th>
                  <th className="text-right py-3 px-2 text-sm font-medium text-[var(--color-text-secondary)]">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedHistory.map((entry, index) => (
                  <tr
                    key={index}
                    className="border-b border-[var(--color-border)] last:border-b-0 hover:bg-[var(--color-bg-muted)] transition-colors"
                  >
                    <td className="py-3 px-2">
                      <p className="text-sm text-[var(--color-text-primary)] break-all">
                        {entry.to}
                      </p>
                    </td>
                    <td className="py-3 px-2">
                      <p className="text-sm text-[var(--color-text-muted)] whitespace-nowrap">
                        {formatDate(entry.createdAt)}
                      </p>
                      {index === 0 && (
                        <span className="inline-block mt-1 px-2 py-0.5 bg-[var(--color-success)]/10 text-[var(--color-success)] text-xs rounded">
                          Actual
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        <IconButton
                          onClick={() => handleCopy(entry.to, index)}
                          title="Copiar URL"
                        >
                          {copiedIndex === index ? (
                            <Check className="w-4 h-4 text-[var(--color-success)]" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </IconButton>
                        <IconButton
                          onClick={() => handleOpen(entry.to)}
                          title="Abrir URL"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </IconButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {sortedHistory.map((entry, index) => (
              <div
                key={index}
                className="p-4 bg-[var(--color-bg-muted)] rounded-lg border border-[var(--color-border)]"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[var(--color-text-primary)] break-all mb-1">
                      {entry.to}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {formatDate(entry.createdAt)}
                    </p>
                  </div>
                  {index === 0 && (
                    <span className="inline-block px-2 py-0.5 bg-[var(--color-success)]/10 text-[var(--color-success)] text-xs rounded flex-shrink-0">
                      Actual
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <button
                    onClick={() => handleCopy(entry.to, index)}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white rounded border border-[var(--color-border)] hover:bg-gray-50 transition-colors"
                  >
                    {copiedIndex === index ? (
                      <>
                        <Check className="w-4 h-4 text-[var(--color-success)]" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleOpen(entry.to)}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm bg-white rounded border border-[var(--color-border)] hover:bg-gray-50 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Abrir</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
