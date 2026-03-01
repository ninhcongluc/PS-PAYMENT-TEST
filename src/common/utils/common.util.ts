import { v4 as uuidv4 } from 'uuid';
export function round(value: number): number {
  return Math.round(value * 100) / 100; // 2 decimal
}

export function generateId(): string {
  return uuidv4();
}
