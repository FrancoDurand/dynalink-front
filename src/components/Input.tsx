import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({ label, error, helperText, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2" htmlFor={props.id}>
          {label}
          {props.required && <span className="text-[var(--color-danger)] ml-1">*</span>}
        </label>
      )}
      <input
        className={`w-full px-4 py-2 bg-[var(--color-surface)] border rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 ${
          error 
            ? 'border-[var(--color-danger)] focus:ring-[var(--color-danger)]' 
            : 'border-[var(--color-border)] focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]'
        } disabled:bg-gray-50 disabled:cursor-not-allowed ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-[var(--color-danger)] text-xs">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1.5 text-[var(--color-text-muted)] text-xs">{helperText}</p>
      )}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Textarea({ label, error, helperText, className = '', ...props }: TextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2" htmlFor={props.id}>
          {label}
          {props.required && <span className="text-[var(--color-danger)] ml-1">*</span>}
        </label>
      )}
      <textarea
        className={`w-full px-4 py-2 bg-[var(--color-surface)] border rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 resize-none ${
          error 
            ? 'border-[var(--color-danger)] focus:ring-[var(--color-danger)]' 
            : 'border-[var(--color-border)] focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]'
        } disabled:bg-gray-50 disabled:cursor-not-allowed ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-[var(--color-danger)] text-xs">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1.5 text-[var(--color-text-muted)] text-xs">{helperText}</p>
      )}
    </div>
  );
}
