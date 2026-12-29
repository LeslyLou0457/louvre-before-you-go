// Every avatar id that has a drawing in src/doodles/avatars.tsx.
// Kept here, free of runtime imports, so the content check (plain Node) can
// fail a speaker whose avatar has no drawing. avatars.tsx types its map as
// Record<AvatarId, …>, so TypeScript fails the build if the two lists drift.

export const AVATAR_IDS = ["leonardo", "delacroix", "gericault", "veronese", "castiglione", "ingres", "david", "caravaggio", "titian", "michelangelo", "botticelli", "vaneyck", "rembrandt", "rubens", "poussin", "rigaud", "durer", "canova", "coustou", "puget", "barye", "houdon", "angelico", "uccello", "watteau", "cassatt", "copley", "stuart", "degas", "church", "raphael", "monet", "whistler", "vangogh", "homer", "gainsborough", "manet", "cole", "constable", "turner", "goya", "morse", "murillo", "bingham", "inness", "powers", "duncanson", "gauguin", "filippino", "velazquez", "perugino", "bernini", "reynolds", "renoir", "modigliani", "lautrec", "canaletto", "netscher", "boucher", "carpeaux", "vuillard", "kirchner", "redon", "marc", "klimt", "gentileschi", "jerome", "parmigianino", "mantegna", "sarto", "ghirlandaio", "vasari", "bronzino", "pontormo", "filippolippi", "signorelli", "antoniopollaiolo", "pieropollaiolo", "artemisia", "honthorst", "reni", "sustermans", "credi", "vigeelebrun", "bellini", "bandinelli", "elgreco", "giotto", "cimabue", "masaccio", "pierodellafrancesca", "gentile", "castagno", "lorenzomonaco", "masolino", "rosso", "albertinelli", "luini", "frabartolomeo", "correggio", "lotto", "dosso", "bosch", "rogier", "fragonard", "ribera", "clouet", "vermeer", "simone", "duccio", "giottino", "veneziano", "pierodicosimo", "hugo", "christus", "froment", "claesz", "savage", "lorenzetti", "cellini", "vanorley", "palissy", "agasias", "euphronios", "ibnalzayn", "erhart", "latour", "cope", "duflos", "blanck", "zhangzeduan", "wangximeng", "guhongzhong", "hanhuang", "yanliben", "wangxizhi", "gukaizhi", "wangxun", "langshining", "mayuan", "wangmeng", "qiuying", "sushi", "dumu", "huangtingjian", "mifu", "xuwei", "tangyin", "luji", "huangquan", "dongyuan", "nizan", "guoxi", "wangshen", "zhaomengfu", "huizong", "wuzhen", "huanggongwang", "chenghua", "liusongnian", "picasso", "dali", "warhol", "rousseau", "matisse", "mondrian", "boccioni", "klee", "stieglitz", "chagall", "hopper", "riis", "lange", "malevich", "weston", "adams", "strand", "kahlo", "wyeth", "pollock", "oppenheim", "lichtenstein", "johns", "rauschenberg", "dekooning", "sherman", "kusama", "lawrence", "rosenquist", "richter", "ernst", "giacometti", "newman", "brandt", "ringgold", "rothko", "signac", "rietveld", "mies", "breuer", "rodin", "atget", "gonzaleztorres", "kruger", "lissitzky", "guimard", "leger", "schiele", "delaunay", "kandinsky", "tarsila", "iwatani", "rivera", "miro", "brancusi", "balla", "ensor", "gris", "guide"] as const;

export type AvatarId = (typeof AVATAR_IDS)[number];

/**
 * Heads drawn with no surviving likeness to go on: each is dressed for the
 * artist's time and place, and the app labels it "Imagined portrait" wherever
 * the name shows (product owner, 24 Dec 2026).
 */
export const IMAGINED_PORTRAITS: readonly AvatarId[] = ["simone", "duccio", "giottino", "veneziano", "pierodicosimo", "hugo", "christus", "froment", "claesz", "savage", "agasias", "euphronios", "ibnalzayn", "erhart", "latour", "cope", "duflos", "blanck", "zhangzeduan", "wangximeng", "guhongzhong", "hanhuang", "yanliben", "wangxizhi", "gukaizhi", "wangxun", "langshining", "mayuan", "wangmeng", "qiuying", "sushi", "dumu", "huangtingjian", "mifu", "xuwei", "tangyin", "luji", "huangquan", "dongyuan", "guoxi", "wangshen", "wuzhen", "huanggongwang", "liusongnian"];

export function isImaginedPortrait(avatar: string): boolean {
  return (IMAGINED_PORTRAITS as readonly string[]).includes(avatar);
}
