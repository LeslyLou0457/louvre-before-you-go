// The "Start here" trail (PRODUCT.md "Progress, 'Next up' and seals"): the
// five 0.5 levels, in route order, with the Close-Up Challenge gated on all
// five. Levels added later (build step 8) live in their chapters only and
// never join the trail, so the trail and its gate never change for players.
// Pure data, shared by the app and the content check (plain Node).

export const TRAIL_LEVEL_IDS = [
  "mona-lisa-1",
  "venus-de-milo-1",
  "winged-victory-1",
  "liberty-leading-the-people-1",
  "raft-of-the-medusa-1",
] as const;

/**
 * Each museum's five, in walking order (PRODUCT.md "05 · Five museums").
 * Lesson ids carry the museum's prefix, so one id is on one trail at most.
 */
export const TRAILS: Record<string, readonly string[]> = {
  louvre: TRAIL_LEVEL_IDS,
  // DRAFT for Steven: five of nga.gov's own "Must-sees", Main Floor, in gallery order (6, 17, 39, 60B, 86).
  nga: [
    "nga-ginevra-de-benci-1",
    "nga-feast-of-the-gods-1",
    "nga-annunciation-van-eyck-1",
    "nga-watson-and-the-shark-1",
    "nga-woman-with-a-sunflower-1",
  ],
  // The coordinator's pick while the product owner slept (23 Dec 2026), for his review: five of the
  // Uffizi's best-known paintings, in walking order: the Botticelli rooms, A35, A38 (two), then D23 downstairs.
  uffizi: [
    "uffizi-birth-of-venus-1",
    "uffizi-annunciation-leonardo-1",
    "uffizi-doni-tondo-1",
    "uffizi-madonna-of-the-goldfinch-1",
    "uffizi-venus-of-urbino-1",
  ],
  // Five of the Palace Museum's best-known treasures (24 Dec 2026), in walking order: the Hall of
  // Supreme Harmony, the three scrolls of the Painting and Calligraphy Gallery (Hall of Literary Glory),
  // then the Ru censer of the Ceramics Gallery (Hall of Martial Valour). No close-up rounds for now.
  "palace-museum": [
    "palace-museum-hall-of-supreme-harmony-1",
    "palace-museum-along-the-river-during-the-qingming-festival-1",
    "palace-museum-a-thousand-li-of-rivers-and-mountains-1",
    "palace-museum-night-revels-of-han-xizai-1",
    "palace-museum-ru-ware-tripod-censer-1",
  ],
  // Five of MoMA's best-known works (28 Dec 2026), in walking order: Floor 5, Galleries 501, 502,
  // 515 and 517, then down to Floor 4, Gallery 412. No close-up rounds for now.
  moma: [
    "moma-the-starry-night-1",
    "moma-les-demoiselles-d-avignon-1",
    "moma-water-lilies-1",
    "moma-the-persistence-of-memory-1",
    "moma-campbell-s-soup-cans-1",
  ],
  // Five Rijksmuseum favourites (29 Dec 2026): the Night Watch Gallery (2.31) first, then back
  // along the Gallery of Honour (2.30), the dolls' houses (2.20), and down to Floor 1 (1.18).
  rijksmuseum: [
    "rijksmuseum-the-night-watch-1",
    "rijksmuseum-the-milkmaid-1",
    "rijksmuseum-the-threatened-swan-1",
    "rijksmuseum-petronella-oortmans-dolls-house-1",
    "rijksmuseum-self-portrait-gogh-1",
  ],
  // The coordinator's pick while the product owner slept (29 Dec 2026), his to change: five of the
  // museum's best-known works, in the order of his life and of the walk: Floor 1, then Floor 3.
  // No close-up rounds for now.
  "van-gogh-museum": [
    "vgm-the-potato-eaters-1",
    "vgm-self-portrait-with-grey-felt-hat-1",
    "vgm-the-bedroom-1",
    "vgm-sunflowers-1",
    "vgm-almond-blossom-1",
  ],
  // Five of the Met's best-known works (30 Dec 2026, the coordinator's pick from my proposal, the product
  // owner's to change), in walking order: the Egyptian galleries on Floor 1 (Gallery 111, then the temple in
  // Gallery 131), up to the American Wing (760), then European Paintings (614, 822). No close-up rounds for now.
  met: [
    "met-william-the-hippopotamus-1",
    "met-the-temple-of-dendur-1",
    "met-washington-crossing-the-delaware-1",
    "met-young-woman-with-a-water-pitcher-1",
    "met-wheat-field-with-cypresses-1",
  ],
  // Five of the British Museum's best-known works, all from its own "A History of the World in 100 Objects"
  // (30 Dec 2026, my pick, the product owner's to change), in walking order on the ground floor: Room 4
  // (Egyptian sculpture), Room 10b (Assyria), Room 18 (Parthenon), Room 24 (Living and Dying), then up to
  // Room 41 (Sutton Hoo). No close-up rounds for now.
  "british-museum": [
    "british-museum-rosetta-stone-1",
    "british-museum-lachish-reliefs-1",
    "british-museum-parthenon-metope-centaur-and-lapith-1",
    "british-museum-hoa-hakananai-a-1",
    "british-museum-sutton-hoo-helmet-1",
  ],
};

export function trailIds(museum = "louvre"): readonly string[] {
  return TRAILS[museum] ?? [];
}

export function isTrailLevel(lessonId: string): boolean {
  return Object.values(TRAILS).some((ids) => ids.includes(lessonId));
}
