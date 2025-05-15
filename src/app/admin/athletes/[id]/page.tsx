
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useAppContext } from '@/context/app-context';
import AthleteProfileForm from '@/components/athlete-profile-form';
import { useEffect, useState } from 'react';
import type { Athlete } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserCog, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';


export default function AthleteProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { getAthleteById, updateAthlete, isInitialized } = useAppContext();
  const [athlete, setAthlete] = useState<Athlete | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  const athleteId = typeof params.id === 'string' ? params.id : undefined;

  useEffect(() => {
    if (isInitialized && athleteId) {
      const foundAthlete = getAthleteById(athleteId);
      setAthlete(foundAthlete);
      setIsLoading(false);
    } else if (isInitialized && !athleteId) {
      // Handle case where ID might be missing or invalid early
      setIsLoading(false);
    }
  }, [athleteId, getAthleteById, isInitialized]);

  if (!isInitialized || isLoading) {
    return (
       <div className="max-w-4xl mx-auto space-y-6">
        <Skeleton className="h-16 w-1/2 mb-4" />
        <Skeleton className="h-10 w-1/3 mb-6" />
        <div className="space-y-4">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  if (!athlete) {
    return (
      <Card className="max-w-md mx-auto text-center shadow-xl border-destructive">
        <CardHeader>
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <CardTitle className="text-2xl text-destructive">Athlete Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            The athlete profile you are looking for does not exist or could not be loaded.
          </CardDescription>
          <Button asChild className="mt-6">
            <Link href="/admin/athletes">Back to Athlete List</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="shadow-2xl mb-8">
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <UserCog className="h-10 w-10 text-primary" />
            <CardTitle className="text-3xl font-bold">Edit Athlete Profile</CardTitle>
          </div>
          <CardDescription className="text-lg">
            Manage {athlete.name}'s details, assigned sport, and checked-out equipment.
          </CardDescription>
        </CardHeader>
      </Card>
      <AthleteProfileForm athlete={athlete} onUpdate={updateAthlete} />
    </div>
  );
}
