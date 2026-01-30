import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Link, Search, ExternalLink, CheckCircle2, XCircle } from 'lucide-react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { api, APP_HOST } from '../utils/api';

export function PublicPreview() {
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ redirectUrl: string } | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleTest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setNotFound(false);

    if (!shortUrl.trim()) {
      setError('Por favor ingresa un código corto');
      return;
    }

    setIsLoading(true);

    try {
      const data = await api.getLinkByShortUrl(shortUrl.trim());
      setResult(data);
    } catch (error) {
      setNotFound(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenRedirect = () => {
    if (result) {
      window.open(result.redirectUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--color-primary)]/5 via-white to-[var(--color-secondary)]/5">
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-[var(--color-border)] sticky top-0 z-40">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-lg flex items-center justify-center">
                <Link className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold">Dynalink</span>
            </div>
            
            <div className="flex items-center gap-3">
              <RouterLink to="/auth/sign-in">
                <Button variant="ghost" size="sm">
                  Iniciar sesión
                </Button>
              </RouterLink>
              <RouterLink to="/auth/sign-up">
                <Button size="sm">
                  Crear cuenta
                </Button>
              </RouterLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container py-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] rounded-2xl mb-6">
              <Search className="w-10 h-10 text-white" />
            </div>
            <h1 className="mb-4">Probar redirección pública</h1>
            <p className="text-[var(--color-text-secondary)] text-lg">
              Verifica a dónde redirige un enlace corto de Dynalink antes de visitarlo
            </p>
          </div>

          {/* Search Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-[var(--color-border)] mb-8">
            <form onSubmit={handleTest} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <Input
                    id="shortUrl"
                    type="text"
                    placeholder="abc123"
                    value={shortUrl}
                    onChange={(e) => {
                      setShortUrl(e.target.value);
                      setError('');
                      setResult(null);
                      setNotFound(false);
                    }}
                    error={error}
                    autoFocus
                  />
                </div>
                <Button 
                  type="submit" 
                  isLoading={isLoading}
                  size="lg"
                  className="sm:w-auto w-full"
                >
                  <Search className="w-5 h-5" />
                  Probar
                </Button>
              </div>

              {shortUrl.trim() && !error && (
                <div className="p-3 bg-[var(--color-bg-muted)] rounded-lg">
                  <p className="text-xs text-[var(--color-text-muted)] mb-1">
                    URL completa:
                  </p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    https://{APP_HOST}/links/{shortUrl}
                  </p>
                </div>
              )}
            </form>

            {/* Result - Success */}
            {result && (
              <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-green-900 mb-1">Enlace encontrado</h4>
                    <p className="text-sm text-green-800 mb-3">
                      Este enlace corto redirige a:
                    </p>
                    <div className="p-3 bg-white rounded border border-green-300">
                      <p className="text-sm font-medium text-[var(--color-text-primary)] break-all">
                        {result.redirectUrl}
                      </p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  onClick={handleOpenRedirect}
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  <ExternalLink className="w-5 h-5" />
                  Abrir en nueva pestaña
                </Button>
              </div>
            )}

            {/* Result - Not Found */}
            {notFound && (
              <div className="mt-6 p-6 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-red-900 mb-1">Enlace no encontrado</h4>
                    <p className="text-sm text-red-800">
                      El código corto <strong>"{shortUrl}"</strong> no existe en nuestro sistema.
                      Verifica que sea correcto o contacta al creador del enlace.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-xl border border-[var(--color-border)]">
              <div className="w-10 h-10 bg-[var(--color-primary)]/10 rounded-lg flex items-center justify-center mb-3">
                <Link className="w-5 h-5 text-[var(--color-primary)]" />
              </div>
              <h4 className="mb-2">Seguro</h4>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Verifica destinos antes de hacer clic
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[var(--color-border)]">
              <div className="w-10 h-10 bg-[var(--color-primary)]/10 rounded-lg flex items-center justify-center mb-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--color-primary)]" />
              </div>
              <h4 className="mb-2">Confiable</h4>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Enlaces privados y seguros
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-[var(--color-border)]">
              <div className="w-10 h-10 bg-[var(--color-primary)]/10 rounded-lg flex items-center justify-center mb-3">
                <ExternalLink className="w-5 h-5 text-[var(--color-primary)]" />
              </div>
              <h4 className="mb-2">Rápido</h4>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Redirecciones instantáneas
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-[var(--color-text-secondary)] mb-4">
              ¿Quieres crear tus propios enlaces cortos?
            </p>
            <RouterLink to="/auth/sign-up">
              <Button size="lg">
                Crear cuenta gratis
              </Button>
            </RouterLink>
          </div>
        </div>
      </main>
    </div>
  );
}
