"use client";

import Image from "next/image";
import { Check } from "lucide-react";

import type { Skill } from "@/lib/explore/types";
import { cn } from "@/lib/utils";

interface SkillMarkerProps {
  skill: Skill;
  known: boolean;
  onToggle: () => void;
}

/** A stop on the road, ticked by the reader: a square plate for a product, a disc for an idea. */
export function SkillMarker({ skill, known, onToggle }: SkillMarkerProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={known}
      aria-label={`I know ${skill.name}`}
      onClick={onToggle}
      className="group relative flex size-12 shrink-0 items-center justify-center rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {skill.logo ? (
        <span className={cn("flex size-12 items-center justify-center rounded-xl border-2 border-[var(--depth-ink)] bg-white group-hover:border-[var(--highlight)]", known && "border-[var(--highlight)]")}>
          <Image src={`/explore/logos/${skill.logo}`} alt="" width={32} height={32} unoptimized className="size-8 object-contain" />
        </span>
      ) : (
        <span className={cn("flex size-8 items-center justify-center rounded-full border-[5px] border-[var(--marker,var(--depth-ink))] bg-white group-hover:border-[var(--highlight)]", known && "border-[var(--highlight)]")} />
      )}
      {known && (
        <span className={cn("absolute flex size-5 items-center justify-center rounded-full bg-[#c2321f] text-white", skill.logo && "-top-1.5 -right-1.5")}>
          <Check className="size-3.5" strokeWidth={3.5} aria-hidden="true" />
        </span>
      )}
    </button>
  );
}
