import { PlayerBetRow } from '../types/aviator';

export function generateRandomHex(bytes = 32): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function sha256Hex(input: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Computes a deterministic Provably Fair crash point from Server Seed, Client Seed, and Nonce.
 * Uses standard 3% house edge (3/100 instant 1.00x risk + heavy-tail inverse distribution).
 */
export async function computeCrashPoint(
  serverSeed: string,
  clientSeed: string,
  nonce: number
): Promise<{ crashPoint: number; combinedHash: string }> {
  const combinedHash = await sha256Hex(`${serverSeed}:${clientSeed}:${nonce}`);

  // 1 in 33 chance (~3% house edge) for instant 1.00x takeoff crash
  const edgeCheck = parseInt(combinedHash.slice(0, 8), 16);
  if (edgeCheck % 33 === 0) {
    return { crashPoint: 1.0, combinedHash };
  }

  // Use next 52 bits for uniform float in [0, 1)
  const slice52 = combinedHash.slice(8, 21); // 13 hex chars = 52 bits
  const intVal = parseInt(slice52, 16);
  const maxVal = Math.pow(2, 52);
  const r = intVal / maxVal;

  // Classic crash formula: 0.99 / (1 - r)
  const raw = 0.99 / (1 - r);
  const clamped = Math.min(1000, Math.max(1.01, Math.floor(raw * 100) / 100));

  return { crashPoint: clamped, combinedHash };
}

/**
 * Multiplier as a function of elapsed flight seconds.
 * Smooth exponential climb matching real Aviator pacing.
 */
export function multiplierAtTime(elapsedSeconds: number): number {
  if (elapsedSeconds <= 0) return 1.0;
  return Math.max(1.0, Math.exp(0.068 * elapsedSeconds));
}

export function timeForMultiplier(multiplier: number): number {
  if (multiplier <= 1.0) return 0;
  return Math.log(multiplier) / 0.068;
}

const CALLSIGNS = [
  'Aarav_K', 'Vikram99', 'Elena_V', 'Marcus_T', 'Zoya_M', 'Rohan_S',
  'Sasha_B', 'Kiran_P', 'Liam_O', 'Nadia_R', 'Dev_77', 'Chloe_D',
  'Tariq_A', 'Hana_Y', 'Noah_W', 'Priya_N', 'Lucas_G', 'Maya_C',
  'Arjun_X', 'Sofia_L', 'Omar_F', 'Nina_H', 'Ishan_J', 'Clara_K',
  'Yusuf_Z', 'Eva_S', 'Kabir_R', 'Mila_T', 'Rehan_B', 'Lina_P'
];

const AVATAR_COLORS = [
  '#e11d48', '#2563eb', '#059669', '#d97706', '#7c3aed',
  '#0891b2', '#db2777', '#4f46e5', '#0d9488', '#ea580c'
];

const STAKE_POOL = [10, 15, 20, 25, 40, 50, 75, 100, 150, 200, 250, 500, 1000];

export function generateSimulatedPlayers(roundId: number): PlayerBetRow[] {
  const count = 18 + (roundId % 9);
  const shuffled = [...CALLSIGNS].sort((a, b) => {
    const ha = (a.charCodeAt(0) * 31 + roundId) % 97;
    const hb = (b.charCodeAt(0) * 31 + roundId) % 97;
    return ha - hb;
  });

  return shuffled.slice(0, count).map((name, idx) => {
    const stake = STAKE_POOL[(idx * 7 + roundId) % STAKE_POOL.length];
    // Realistic target cashout distribution: most between 1.25x and 4.5x, some higher
    const roll = ((idx * 17 + roundId * 13) % 100) / 100;
    let targetCashOut = 1.45;
    if (roll < 0.35) {
      targetCashOut = Number((1.15 + roll * 1.4).toFixed(2));
    } else if (roll < 0.78) {
      targetCashOut = Number((1.65 + (roll - 0.35) * 4.5).toFixed(2));
    } else if (roll < 0.94) {
      targetCashOut = Number((3.6 + (roll - 0.78) * 18).toFixed(2));
    } else {
      targetCashOut = Number((7.5 + (roll - 0.94) * 120).toFixed(2));
    }

    const parts = name.split('_');
    const initials = (parts[0][0] + (parts[1]?.[0] || parts[0][1] || 'X')).toUpperCase();

    return {
      id: `sim-${roundId}-${idx}`,
      playerName: name,
      avatarInitials: initials,
      avatarColor: AVATAR_COLORS[(idx + roundId) % AVATAR_COLORS.length],
      stake,
      targetCashOut,
      cashedOutAt: null,
      payout: null,
    };
  });
}
