/** Maksymalne długości pól zgodne z walidacją API (backend/app/schemas). */
export const FIELD_LIMITS = {
  email: 320,
  password: 128,
  fullName: 200,
  addressLine: 300,
  city: 120,
  postalCode: 32,
  country: 120,
  orderNotes: 8000,
} as const;
