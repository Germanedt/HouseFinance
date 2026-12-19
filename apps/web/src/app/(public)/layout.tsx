import type { ReactNode } from 'react';

export type PublicLayoutProps = {
  readonly children: ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps): React.JSX.Element {
  return <main className="flex min-h-dvh flex-col bg-background">{children}</main>;
}
