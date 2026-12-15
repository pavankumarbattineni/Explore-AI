"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui";

interface FilterSelectProps {
  label: string;
  /** Empty when nothing is chosen. */
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
  /** The first option's text; "<label>: any" without it. */
  any?: string;
}

const ANY = "any";

/** One filter of a list; its first option clears it. */
export function FilterSelect({ label, value, options, onChange, any }: FilterSelectProps) {
  const first = any ?? `${label}: any`;
  return (
    <Select value={value || ANY} onValueChange={(next) => onChange(next === ANY ? "" : next)}>
      <SelectTrigger aria-label={label} className="w-auto min-w-36">
        {/* Given here, so it is there before the page has loaded its scripts. */}
        <SelectValue>{options.find((option) => option.value === value)?.label ?? first}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ANY}>{first}</SelectItem>
        {options.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
