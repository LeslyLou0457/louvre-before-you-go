/** Room to leave at the bottom of a page so the fixed tab bar (components/TabBar)
 * never covers its last line. Kept out of TabBar.tsx, a client module, because
 * server pages read it while they render. */
export const TAB_BAR_SPACE = "pb-[calc(96px+env(safe-area-inset-bottom,0px))]";
