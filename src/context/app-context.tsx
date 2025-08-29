
"use client";

import type { ReactNode } from 'react';
import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Athlete, Sport, EquipmentStatus } from '@/types';
import { v4 as uuidv4 } from 'uuid'; // Using uuid for unique IDs

interface AppContextType {
  athletes: Athlete[];
  addAthlete: (athleteData: Omit<Athlete, 'id' | 'sport' | 'equipment'>) => Athlete;
  updateAthlete: (athleteId: string, updatedAthleteData: Partial<Omit<Athlete, 'id'>>) => void;
  getAthleteById: (athleteId: string) => Athlete | undefined;
  isInitialized: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'theEquipmentShedAthletes';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const storedAthletes = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedAthletes) {
        setAthletes(JSON.parse(storedAthletes));
      }
    } catch (error) {
      console.error("Failed to load athletes from localStorage:", error);
      // Initialize with empty array if localStorage is corrupt or inaccessible
      setAthletes([]);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(athletes));
      } catch (error) {
        console.error("Failed to save athletes to localStorage:", error);
      }
    }
  }, [athletes, isInitialized]);

  const addAthlete = (athleteData: Omit<Athlete, 'id' | 'sport' | 'equipment'>): Athlete => {
    const newAthlete: Athlete = { ...athleteData, id: uuidv4() };
    setAthletes((prevAthletes) => [...prevAthletes, newAthlete]);
    return newAthlete;
  };

  const updateAthlete = (athleteId: string, updatedAthleteData: Partial<Omit<Athlete, 'id'>>) => {
    setAthletes((prevAthletes) =>
      prevAthletes.map((athlete) =>
        athlete.id === athleteId ? { ...athlete, ...updatedAthleteData } : athlete
      )
    );
  };

  const getAthleteById = (athleteId: string): Athlete | undefined => {
    return athletes.find((athlete) => athlete.id === athleteId);
  };

  return (
    <AppContext.Provider value={{ athletes, addAthlete, updateAthlete, getAthleteById, isInitialized }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
