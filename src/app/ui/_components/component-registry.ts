export type UiComponentEntry = {
  name: string;
  file: string;
};

// Every shadcn primitive in src/components/ui. The matching test fails if a
// primitive is added or removed without updating this list, so the UI book
// cannot silently drift from the code.
export const uiComponents: UiComponentEntry[] = [
  { name: "Badge", file: "badge.tsx" },
  { name: "Button", file: "button.tsx" },
  { name: "Card", file: "card.tsx" },
  { name: "Checkbox", file: "checkbox.tsx" },
  { name: "Input", file: "input.tsx" },
  { name: "Label", file: "label.tsx" },
  { name: "Separator", file: "separator.tsx" },
];
