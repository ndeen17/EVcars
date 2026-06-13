export const CAR_COLORS = [
  { name: 'Pearl White',   hex: '#F8F8FA', metalness: 0.22, roughness: 0.40 },
  { name: 'Galaxy Blue',   hex: '#4a90e2', metalness: 0.38, roughness: 0.28 },
  { name: 'Midnight Navy', hex: '#04095c', metalness: 0.42, roughness: 0.26 },
  { name: 'Space Grey',    hex: '#2d3748', metalness: 0.36, roughness: 0.36 },
]

export const CAR_MODELS = {
  deepal: {
    name:   'Changan Deepal 2025',
    short:  'Deepal 2025',
    kind:   'Electric sedan',
    L: 4.72, H: 0.68, roof: 0.30, ride: 0.14, W: 1.86, wheelR: 0.335,
    range: 420, accel: 6.5, batt: 55, top: 180,
    price:  55000000,
    charge: '45 min',
    image:  '/cars/deepal.jpg',
  },
  bz3: {
    name:   'Toyota BZ3 2023',
    short:  'BZ3 2023',
    kind:   'Electric sedan',
    L: 4.70, H: 0.66, roof: 0.28, ride: 0.13, W: 1.83, wheelR: 0.328,
    range: 500, accel: 7.5, batt: 50, top: 160,
    price:  45000000,
    charge: '1 hr',
    image:  '/cars/bz3.jpg',
  },
  aion: {
    name:   'GAC Aion Y Plus 2025',
    short:  'Aion Y Plus',
    kind:   '5-seat electric SUV',
    L: 4.65, H: 0.84, roof: 0.42, ride: 0.20, W: 1.88, wheelR: 0.362,
    range: 520, accel: 7.0, batt: 50, top: 160,
    price:  35000000,
    charge: '1 hr',
    image:  '/cars/aion.jpg',
  },
}
