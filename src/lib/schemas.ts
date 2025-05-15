
import { z } from 'zod';
import { Sport } from '@/types';

export const athleteRegistrationSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  address: z.string().min(5, { message: "Address must be at least 5 characters." }),
  contactNumber: z.string().regex(/^\+?[1-9]\d{1,14}$/, { message: "Invalid phone number format." }),
  dob: z.date({ required_error: "Date of birth is required." }),
  guardianNames: z.string().min(2, { message: "Guardian name(s) must be at least 2 characters." }),
});

export type AthleteRegistrationFormData = z.infer<typeof athleteRegistrationSchema>;

export const athleteProfileSchema = athleteRegistrationSchema.extend({
  id: z.string(),
  sport: z.nativeEnum(Sport).optional(),
  equipment: z.record(z.string(), z.boolean()).optional(),
});

export type AthleteProfileFormData = z.infer<typeof athleteProfileSchema>;
