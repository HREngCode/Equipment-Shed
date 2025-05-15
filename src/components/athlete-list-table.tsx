
"use client";

import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import type { Athlete } from '@/types';
import { Edit, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { format, parseISO } from 'date-fns';


interface AthleteListTableProps {
  athletes: Athlete[];
}

export default function AthleteListTable({ athletes }: AthleteListTableProps) {
  if (athletes.length === 0) {
    return <p className="text-center text-muted-foreground py-8">No athletes registered yet.</p>;
  }

  return (
    <div className="rounded-lg border shadow-md bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Name</TableHead>
            <TableHead>Sport</TableHead>
            <TableHead>Date of Birth</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {athletes.map((athlete) => (
            <TableRow key={athlete.id}>
              <TableCell className="font-medium">{athlete.name}</TableCell>
              <TableCell>
                {athlete.sport ? <Badge variant="secondary">{athlete.sport}</Badge> : <span className="text-muted-foreground">N/A</span>}
              </TableCell>
              <TableCell>{format(parseISO(athlete.dob), "MM/dd/yyyy")}</TableCell>
              <TableCell>{athlete.contactNumber}</TableCell>
              <TableCell className="text-right">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/admin/athletes/${athlete.id}`}>
                    <Edit className="mr-2 h-4 w-4" /> Edit
                  </Link>
                </Button>
                {/* Optional: Delete button (would need delete functionality in context)
                <Button variant="destructive" size="sm" className="ml-2" onClick={() => console.log('Delete', athlete.id)}>
                  <Trash2 className="mr-2 h-4 w-4" /> Delete
                </Button> */}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
