
"use client";

import type { SubmitHandler } from 'react-hook-form';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import type { Athlete, EquipmentStatus } from '@/types';
import { Sport } from '@/types';
import type { AthleteProfileFormData } from '@/lib/schemas';
import { athleteProfileSchema } from '@/lib/schemas';
import { SPORTS_EQUIPMENT } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { format, parseISO } from 'date-fns';
import { CalendarIcon, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AthleteProfileFormProps {
  athlete: Athlete;
  onUpdate: (athleteId: string, data: Partial<Omit<Athlete, 'id'>>) => void;
}

export default function AthleteProfileForm({ athlete, onUpdate }: AthleteProfileFormProps) {
  const { toast } = useToast();
  const form = useForm<AthleteProfileFormData>({
    resolver: zodResolver(athleteProfileSchema),
    defaultValues: {
      id: athlete.id,
      name: athlete.name,
      address: athlete.address,
      contactNumber: athlete.contactNumber,
      dob: parseISO(athlete.dob),
      guardianNames: athlete.guardianNames,
      sport: athlete.sport,
      equipment: athlete.equipment || {},
    },
  });

  const selectedSport = form.watch('sport');

  const onSubmit: SubmitHandler<AthleteProfileFormData> = (data) => {
    const { id, dob, ...restOfData } = data;
    onUpdate(id, { ...restOfData, dob: dob.toISOString() });
    toast({
      title: "Profile Updated",
      description: `${data.name}'s profile has been successfully updated.`,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="address" render={({ field }) => (
              <FormItem>
                <FormLabel>Address</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="contactNumber" render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Number</FormLabel>
                <FormControl><Input type="tel" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="dob" render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Date of Birth</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button variant={"outline"} className={cn("w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                        {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date > new Date() || date < new Date("1900-01-01")} initialFocus />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="guardianNames" render={({ field }) => (
              <FormItem>
                <FormLabel>Parent/Guardian Name(s)</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Sport & Equipment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="sport"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sport</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a sport" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.values(Sport).map((sportName) => (
                        <SelectItem key={sportName} value={sportName}>{sportName}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {selectedSport && SPORTS_EQUIPMENT[selectedSport] && (
              <FormItem>
                <FormLabel className="text-lg font-semibold">Equipment for {selectedSport}</FormLabel>
                <FormDescription>Select items checked out to the athlete.</FormDescription>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                  {SPORTS_EQUIPMENT[selectedSport].map((item) => (
                    <FormField
                      key={item}
                      control={form.control}
                      name={`equipment.${item}`}
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4 shadow-sm bg-background hover:bg-muted/50 transition-colors">
                          <FormControl>
                            <Checkbox
                              checked={field.value || false}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <FormLabel className="font-normal cursor-pointer flex-grow">{item}</FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              </FormItem>
            )}
          </CardContent>
        </Card>

        <Button type="submit" className="w-full text-lg py-3" disabled={form.formState.isSubmitting}>
          <Save className="mr-2 h-5 w-5" />
          {form.formState.isSubmitting ? 'Saving Changes...' : 'Save Changes'}
        </Button>
      </form>
    </Form>
  );
}
