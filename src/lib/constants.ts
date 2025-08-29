
import { Sport } from '@/types';
import type { Sport as SportType } from '@/types';

export const SPORTS_EQUIPMENT: Record<SportType, string[]> = {
  [Sport.Baseball]: [
    "Helmet", "Pants", "Cleats", "Bat", "Baseball Glove", "Hitting Gloves", "Equipment Bag"
  ],
  [Sport.Basketball]: [
    "Jersey", "Shorts", "Sweatpants", "Sweatshirt"
  ],
  [Sport.Football]: [
    "Helmet", "Hip Pads", "Knee Pads", "Thigh Pads", "Pants", "Practice Jersey", "Game Jersey", "Mouth Piece", "Shoulder Pads", "Cleats"
  ],
};

export const APP_NAME = "The Equipment Shed";
