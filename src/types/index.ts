
export enum Sport {
  Baseball = "Baseball",
  Basketball = "Basketball",
  Football = "Football",
}

export interface EquipmentStatus {
  [itemName: string]: boolean; // true if checked out
}

export interface Athlete {
  id: string;
  name: string;
  address: string;
  contactNumber: string;
  dob: string; // Store as ISO string for simplicity with localStorage
  guardianNames: string;
  sport?: Sport;
  equipment?: EquipmentStatus;
}
