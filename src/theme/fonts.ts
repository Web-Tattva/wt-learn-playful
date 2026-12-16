/**
 * Active font pairing.
 *
 * Swap this one import to change the site's typography:
 * - ./font-pairings/playful  (default: Fredoka + Nunito — preschools, daycare, art, music, dance)
 * - ./font-pairings/friendly (Outfit + Plus Jakarta Sans — fitness, coding, yoga, coaching, coworking)
 *
 * Kept as a single static import (not a site.json value) so next/font only preloads
 * the fonts actually used.
 */
export { fontVariables } from "./font-pairings/playful";
