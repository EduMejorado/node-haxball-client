// The client's split-screen column (src/features/game/splitScreen.js), shared with its rooms panel.
const S = () => globalThis.__nodeHaxballClientUi.split;
export const claimSplit = (...a) => S().claimSplit(...a);
export const releaseSplit = (...a) => S().releaseSplit(...a);
export const clampSplitWidth = (...a) => S().clampSplitWidth(...a);
export const startSplitDrag = (...a) => S().startSplitDrag(...a);
export const useActiveSplit = (...a) => S().useActiveSplit(...a);
export const useWindowSize = (...a) => S().useWindowSize(...a);
