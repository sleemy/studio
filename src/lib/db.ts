// This is a mock in-memory database to simulate data storage.
// In a real application, you would use a proper database like Cloud SQL.

export type FloatMap = {
  id: string;
  floatValue: number;
  createdAt: Date;
};

// The in-memory store.
// Using a Map for efficient lookups by float value.
const floatStore = new Map<number, FloatMap>();

export const db = {
  find: (floatValue: number): FloatMap | undefined => {
    return floatStore.get(floatValue);
  },
  save: (floatMap: FloatMap): FloatMap => {
    floatStore.set(floatMap.floatValue, floatMap);
    return floatMap;
  },
  getAll: (): FloatMap[] => {
    return Array.from(floatStore.values());
  }
};
