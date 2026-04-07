import type { PropsWithChildren } from 'react';

export const AppShell = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen bg-canvas bg-glow text-ink">
      <div className="mx-auto flex min-h-screen max-w-8xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
};