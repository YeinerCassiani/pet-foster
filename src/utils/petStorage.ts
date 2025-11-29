import type { Pet } from '../data/pets';

const STORAGE_KEY = 'pet-foster-pets';

export function savePetToStorage(pet: Omit<Pet, 'id'>): Pet {
  const pets = getPetsFromStorage();
  const newPet: Pet = {
    ...pet,
    id: generateId(),
  };
  pets.push(newPet);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pets));
  return newPet;
}

export function getPetsFromStorage(): Pet[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function clearPetsFromStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}

function generateId(): string {
  return `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
