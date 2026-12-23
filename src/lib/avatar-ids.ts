// Every avatar id that has a drawing in src/doodles/avatars.tsx.
// Kept here, free of runtime imports, so the content check (plain Node) can
// fail a speaker whose avatar has no drawing. avatars.tsx types its map as
// Record<AvatarId, …>, so TypeScript fails the build if the two lists drift.

export const AVATAR_IDS = ["leonardo", "delacroix", "gericault", "veronese", "castiglione", "ingres", "david", "caravaggio", "titian", "michelangelo", "botticelli", "vaneyck", "rembrandt", "rubens", "poussin", "rigaud", "durer", "canova", "coustou", "puget", "barye", "houdon", "angelico", "uccello", "watteau", "cassatt", "copley", "stuart", "degas", "church", "raphael", "monet", "whistler", "vangogh", "homer", "gainsborough", "manet", "cole", "constable", "turner", "goya", "morse", "murillo", "bingham", "inness", "powers", "duncanson", "gauguin", "filippino", "velazquez", "perugino", "bernini", "reynolds", "renoir", "modigliani", "lautrec", "canaletto", "netscher", "boucher", "carpeaux", "vuillard", "kirchner", "redon", "marc", "klimt", "gentileschi", "jerome", "parmigianino", "guide"] as const;

export type AvatarId = (typeof AVATAR_IDS)[number];
