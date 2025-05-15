
"use client";

import AthleteListTable from '@/components/athlete-list-table';
import { useAppContext } from '@/context/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ManageAthletesPage() {
  const { athletes, isInitialized } = useAppContext();

  if (!isInitialized) {
    return (
      <div>
        <CardHeader>
          <Users className="h-10 w-10 text-primary mb-3" />
          <CardTitle className="text-3xl font-bold">Manage Athletes</CardTitle>
          <CardDescription>View and manage athlete profiles and equipment.</CardDescription>
        </CardHeader>
        <div className="space-y-2 mt-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-8">
      <Card className="shadow-xl">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <Users className="h-10 w-10 text-primary" />
            <CardTitle className="text-3xl font-bold">Athlete Roster</CardTitle>
          </div>
          <CardDescription className="text-lg">
            A list of all registered athletes. Click "Edit" to manage their profile, sport, and equipment.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AthleteListTable athletes={athletes} />
        </CardContent>
      </Card>
    </div>
  );
}
