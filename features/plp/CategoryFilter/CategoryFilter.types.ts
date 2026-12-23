export type CategoryFilterProps = {
  categories: string[];
  value: string | null;
  onChange: (category: string | null) => void;
};
