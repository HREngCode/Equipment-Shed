
import type { ReactNode } from 'react';
import Header from './header';
import { Toaster } from "@/components/ui/toaster";


interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-card border-t border-border py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} The Equipment Shed. All rights reserved.</p>
      </footer>
      <Toaster />
    </div>
  );
}
