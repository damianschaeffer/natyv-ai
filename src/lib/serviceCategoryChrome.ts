type CategoryChrome = {
  titleColor: string;
  pillBorder: string;
  iconColor: string;
  expandLinkColor: string;
};

/** Light-mode text/border tints measured for >=4.5:1 title on pill fill and >=3:1 pill borders. */
const LIGHT_CHROME: Record<string, { title: string; pillBorder: string }> = {
  "#06B6D4": { title: "#0E7490", pillBorder: "#059bb4" },
  "#10B981": { title: "#047857", pillBorder: "#0da170" },
  "#3C83F6": { title: "#1D4ED8", pillBorder: "#3c83f6" },
  "#EF4444": { title: "#B91C1C", pillBorder: "#ef4444" },
  "#FB923C": { title: "#C2410C", pillBorder: "#d07932" },
  "#8B5CF6": { title: "#6D28D9", pillBorder: "#8b5cf6" },
};

export function getCategoryChrome(categoryColor: string, isDark: boolean): CategoryChrome {
  if (isDark) {
    return {
      titleColor: categoryColor,
      pillBorder: categoryColor,
      iconColor: categoryColor,
      expandLinkColor: categoryColor,
    };
  }

  const light = LIGHT_CHROME[categoryColor];
  if (light) {
    return {
      titleColor: light.title,
      pillBorder: light.pillBorder,
      iconColor: light.title,
      expandLinkColor: light.title,
    };
  }

  return {
    titleColor: categoryColor,
    pillBorder: categoryColor,
    iconColor: categoryColor,
    expandLinkColor: categoryColor,
  };
}