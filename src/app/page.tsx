
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { APP_NAME } from '@/lib/constants';
import { BarChart, Edit3, UserPlus } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="text-center py-12 bg-card shadow-lg rounded-lg">
        <h1 className="text-5xl font-bold text-primary mb-4">{APP_NAME}</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Efficiently manage your sports team's equipment. Register athletes, track checkouts, and keep everything organized.
        </p>
        <div className="mt-8">
          <Image 
            src="https://placehold.co/800x400.png" 
            alt="Sports equipment organized in a locker room" 
            data-ai-hint="sports equipment locker"
            width={800} 
            height={400}
            className="rounded-lg mx-auto shadow-md"
            priority
          />
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8">
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <UserPlus className="h-10 w-10 text-primary mb-3" />
            <CardTitle className="text-2xl">Register Athletes</CardTitle>
            <CardDescription>Easily add new athletes to the system with all their necessary details.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/register">Go to Registration</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <Edit3 className="h-10 w-10 text-primary mb-3" />
            <CardTitle className="text-2xl">Manage Profiles</CardTitle>
            <CardDescription>Update athlete information, assign sports, and manage checked-out equipment.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/admin/athletes">Manage Athletes</Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <BarChart className="h-10 w-10 text-primary mb-3" />
            <CardTitle className="text-2xl">Track Equipment</CardTitle>
            <CardDescription>Keep a clear record of which equipment is assigned to each athlete for different sports.</CardDescription>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground">View equipment status via athlete profiles in "Manage Athletes".</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
