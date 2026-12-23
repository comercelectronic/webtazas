import { assetUrl } from '../graphics/scans';

/** Menu pictures, rendered from the game's own models by `scripts/portraits.mjs`. */
export const pics = {
  vehicle: (id: string): string => assetUrl(`p/v_${id}.webp`), object: (id: string): string => assetUrl(`p/o_${id}.webp`), boss: (id: string): string => assetUrl(`p/b_${id}.webp`),
  style: (slot: string, id: string): string => assetUrl(`p/s_${slot}_${id}.webp`), world: (id: string): string => assetUrl(`p/w_${id}.webp`),
};
