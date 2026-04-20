import React from 'react';

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="page-header">
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export function ContentBlock({ children }: { children: React.ReactNode }) {
  return <div className="card">{children}</div>;
}

export function ActionButton({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button onClick={onClick}>
      {label}
    </button>
  );
}
