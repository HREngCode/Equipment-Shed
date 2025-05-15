
"use client";

import Link from 'next/link';
import { Home, UserPlus, Users, Dumbbell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { APP_NAME } from '@/lib/constants';

export default function Header() {
  return (
    <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary hover:text-primary/90 transition-colors">
          <Dumbbell className="h-7 w-7" />
          <span>{APP_NAME}</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Button variant="ghost" asChild>
            <Link href="/" className="flex items-center gap-1.5 text-sm sm:text-base">
              <Home className="h-4 w-4" />
              Home
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/register" className="flex items-center gap-1.5 text-sm sm:text-base">
              <UserPlus className="h-4 w-4" />
              Register Athlete
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/admin/athletes" className="flex items-center gap-1.5 text-sm sm:text-base">
              <Users className="h-4 w-4" />
              Manage Athletes
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
