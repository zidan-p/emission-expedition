import { Item } from "database/schema/item";


// Asumsi Kapasitas Truk Standar
const TRUCK_MAX_WEIGHT = 5000000; // 5 Ton (dalam gram)
const TRUCK_MAX_DIMENSION = 15;   // 15 m3

export function optimizeScheduleBPSO(pendingItems: Item[]): Item[] {
  if (pendingItems.length === 0) return [];

  const SWARM_SIZE = 30;
  const MAX_ITER = 50;
  const W = 0.5;   // Inertia weight
  const C1 = 1.5;  // Cognitive coefficient
  const C2 = 1.5;  // Social coefficient

  const numItems = pendingItems.length;

  // Struktur Partikel
  let particles = Array.from({ length: SWARM_SIZE }, () => {
    const position = Array.from({ length: numItems }, () => Math.round(Math.random()));
    const velocity = Array.from({ length: numItems }, () => (Math.random() * 2) - 1);
    return { position, velocity, pBest: [...position], pBestFitness: -Infinity };
  });

  let gBest = [...particles[0].position];
  let gBestFitness = -Infinity;

  // Fungsi Fitness
  const evaluateFitness = (position: number[]) => {
    let totalWeight = 0;
    let totalDim = 0;

    for (let i = 0; i < numItems; i++) {
      if (position[i] === 1) {
        totalWeight += pendingItems[i].weight;
        totalDim += pendingItems[i].dimension;
      }
    }

    // Penalti ekstrim jika melebihi kapasitas
    if (totalWeight > TRUCK_MAX_WEIGHT || totalDim > TRUCK_MAX_DIMENSION) {
      return -10000; 
    }

    // Objektif: Memaksimalkan rasio bobot dan volume yang terisi
    const weightRatio = totalWeight / TRUCK_MAX_WEIGHT;
    const dimRatio = totalDim / TRUCK_MAX_DIMENSION;
    
    // Asumsi: Berat dan volume sama pentingnya (bobot 0.5 masing-masing)
    return (0.5 * weightRatio) + (0.5 * dimRatio);
  };

  // Loop BPSO
  for (let iter = 0; iter < MAX_ITER; iter++) {
    for (let p of particles) {
      const fitness = evaluateFitness(p.position);

      // Update pBest
      if (fitness > p.pBestFitness) {
        p.pBestFitness = fitness;
        p.pBest = [...p.position];
      }

      // Update gBest
      if (fitness > gBestFitness) {
        gBestFitness = fitness;
        gBest = [...p.position];
      }
    }

    // Update Kecepatan dan Posisi
    for (let p of particles) {
      for (let i = 0; i < numItems; i++) {
        const r1 = Math.random();
        const r2 = Math.random();

        // Hitung Kecepatan baru
        p.velocity[i] = (W * p.velocity[i]) + 
                        (C1 * r1 * (p.pBest[i] - p.position[i])) + 
                        (C2 * r2 * (gBest[i] - p.position[i]));

        // Sigmoid Transformation
        const sigmoidV = 1 / (1 + Math.exp(-p.velocity[i]));

        // Update Posisi Biner
        p.position[i] = Math.random() < sigmoidV ? 1 : 0;
      }
    }
  }

  // Menerjemahkan gBest (array biner) kembali menjadi array Item
  const selectedItems: Item[] = [];
  for (let i = 0; i < numItems; i++) {
    if (gBest[i] === 1) {
      selectedItems.push(pendingItems[i]);
    }
  }

  return selectedItems;
}