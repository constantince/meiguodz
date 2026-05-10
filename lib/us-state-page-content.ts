import type { USState } from "./address-data";
import { SPOTLIGHT_BATCH_1 } from "./spotlight/spotlight-batch-1";
import { SPOTLIGHT_BATCH_2 } from "./spotlight/spotlight-batch-2";
import { SPOTLIGHT_BATCH_3 } from "./spotlight/spotlight-batch-3";
import { SPOTLIGHT_BATCH_4 } from "./spotlight/spotlight-batch-4";
import { SPOTLIGHT_BATCH_5 } from "./spotlight/spotlight-batch-5";

export type StateSpotlightEntry = {
  zh: string;
  en: string;
  wikipediaZh: string;
  wikipediaEn: string;
};

/** 各州特色长文简介 + 维基百科外链，用于州落地页「本州简介」 */
export const US_STATE_SPOTLIGHT: Record<USState, StateSpotlightEntry> = {
  ...SPOTLIGHT_BATCH_1,
  ...SPOTLIGHT_BATCH_2,
  ...SPOTLIGHT_BATCH_3,
  ...SPOTLIGHT_BATCH_4,
  ...SPOTLIGHT_BATCH_5,
} as Record<USState, StateSpotlightEntry>;
