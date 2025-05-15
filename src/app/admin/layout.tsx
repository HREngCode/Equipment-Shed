
import type { ReactNode } from 'react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  // This layout can be expanded later if admin section needs specific UI elements
  // like a sub-navigation or sidebar distinct from the main header.
  // For now, it will use the MainLayout provided by the root layout.
  return <>{children}</>;
}
