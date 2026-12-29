// An entry in the Resources section of messages/*.json
export type ResourceItem = {
  title: string;
  description: string;
  core?: string;
  insights?: string[];
  lessons?: string[];
  list?: string[];
  methods?: string[];
  practices?: string[];
  steps?: string[];
  suggestions?: string[];
  themes?: string[];
  tips?: string[];
  topics?: string[];
};

export function resourceEntries(items: Record<string, ResourceItem>) {
  return Object.entries(items);
}
