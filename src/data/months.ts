export type MonthEntry = {
  month: number;
  /** Google Doc URL for months 1–9. Replace the placeholder when you have the link. */
  docUrl: string;
};

/**
 * Paste your Google Doc share links here (one per month).
 * Use “Anyone with the link can view” on each doc.
 */
export const monthDocLinks: Record<number, string> = {
  1: "https://docs.google.com/document/d/13gpyu7pdRqMzGEmu0N4B6qA3QgP5glx5iQdWcFZx07Y/edit?usp=sharing",
  2: "https://docs.google.com/document/d/10MZIEll0nNPiewKdnT2HXF_Qto_ZfDW3IBxKQXAc1hQ/edit?usp=sharing",
  3: "https://docs.google.com/document/d/19enZlFQFJGwNC303_YlnSKvzM9l2-fbzBBP-csLWtXE/edit?usp=sharing",
  4: "https://drive.google.com/file/d/1rsfEPPkcH8mblidrZcwM853dXkbDHm7l/view?usp=sharing",
  5: "https://docs.google.com/document/d/12WXyCZCMN8EUuBay94Hey3W_emh70xKP1TMzL8vKK6A/edit?usp=sharing",
  6: "https://drive.google.com/file/d/1-Ys5DokOz5hmRvsNAVXCnRtpMdC4xun0/view?usp=sharing",
  7: "https://game4simar.vercel.app/",
  8: "https://drive.google.com/file/d/1Ril2tI4W-YNKei7KF2asXEtWP9Gs_5Jp/view?usp=sharing",
  9: "https://drive.google.com/file/d/1uYDt4IGI_pU0hyoz7c2NBWz1dlmIPlnq/view?usp=sharing",
};

export const TOTAL_MONTHS = 10;

export const monthEntries: MonthEntry[] = Array.from(
  { length: TOTAL_MONTHS - 1 },
  (_, i) => ({
    month: i + 1,
    docUrl: monthDocLinks[i + 1],
  }),
);

/** Edit this letter for your 10th month — it appears on the home view. */
export const tenthMonthLetter = `My love,

Ten months. I still catch myself smiling when you message me. It's been 10 months and I still cannot sleep without you.

Thank you for choosing me, again and again, in the small moments and the big ones. You make ordinary days feel like something worth remembering.

I am very proud of you and the person you are becoming. You are a great person and I am lucky to have you in my life.

Here is a website I made for you. It is to keep track of all the letters and gifts I made for you during each month.

Always,
Gurjot`;
