import type { CSSProperties, ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function Card({ children, className = '', style }: CardProps) {
  return (
    <div
      className={`glass rounded-2xl p-6 shadow-soft transition-all duration-300 hover:shadow-glass sm:p-8 ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
