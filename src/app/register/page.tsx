
"use client";

import AthleteRegistrationForm from '@/components/athlete-registration-form';
import { useAppContext } from '@/context/app-context';
import type { AthleteRegistrationFormData } from '@/lib/schemas';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus } from 'lucide-react';
import { useRouter } from 'next/navigation';


export default function RegisterPage() {
  const { addAthlete } = useAppContext();
  const router = useRouter();

  const handleRegistration = (data: AthleteRegistrationFormData) => {
    const newAthlete = addAthlete({
      ...data,
      dob: data.dob.toISOString(), // Store DOB as ISO string
    });
    // Optionally redirect or show success message
    // For now, toast is handled in the form component
    router.push(`/admin/athletes/${newAthlete.id}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-2xl">
        <CardHeader className="text-center">
          <UserPlus className="h-12 w-12 text-primary mx-auto mb-4" />
          <CardTitle className="text-3xl font-bold">Athlete Registration</CardTitle>
          <CardDescription className="text-lg">
            Fill in the details below to register a new athlete.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AthleteRegistrationForm onSubmitSuccess={handleRegistration} />
        </CardContent>
      </Card>
    </div>
  );
}
