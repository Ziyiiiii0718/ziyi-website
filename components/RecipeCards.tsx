"use client";

import { useState } from "react";
import type { Recipe } from "@/lib/profile";
import { Croissant } from "./Icons";

const TINTS = ["#FFD3BF", "#F9D0DC", "#F6E3A8"];

/** Tilted index cards with washi tape. Hover (or tap) to flip to the back. */
export default function RecipeCards({ recipes }: { recipes: Recipe[] }) {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  return (
    <div className="recipes">
      {recipes.map((r, i) => (
        <button
          key={i}
          type="button"
          className={`recipe ${flipped[i] ? "is-flipped" : ""}`}
          style={{ ["--tilt" as string]: `${[-3, 2, -1.5][i % 3]}deg`, ["--tint" as string]: TINTS[i % TINTS.length] }}
          onClick={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))}
          aria-pressed={!!flipped[i]}
          aria-label={`${r.name} — flip card`}
        >
          <span className="recipe-inner">
            <span className="recipe-face recipe-front">
              <span className="tape" aria-hidden="true" />
              <span className="recipe-icon">
                <Croissant size={34} />
              </span>
              <span className="recipe-tag">{r.tag}</span>
              <span className="recipe-name">{r.name}</span>
              <span className="recipe-hint">flip me ↻</span>
            </span>
            <span className="recipe-face recipe-back">
              <span className="tape" aria-hidden="true" />
              <span className="recipe-label">Ingredients</span>
              <span className="recipe-text">{r.ingredients}</span>
              <span className="recipe-label">The story</span>
              <span className="recipe-text">{r.story}</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
