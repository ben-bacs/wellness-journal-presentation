import React from 'react';
import { Utensils, MapPin, ExternalLink, Flame } from 'lucide-react';
import { NutritionData } from '../types';
import { ImagePlaceholder } from './ImagePlaceholder';

interface NutritionSectionProps {
  data: NutritionData;
}

export const NutritionSection: React.FC<NutritionSectionProps> = ({ data }) => {
  return (
    <section id="nutrition-section" className="py-24 bg-charcoal/30 border-t border-border-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-brand/10 border border-yellow-brand/30 text-yellow-brand text-xs font-mono font-bold uppercase tracking-widest mb-3">
            <Utensils className="w-3.5 h-3.5" />
            <span>HABIT 02 / FOUR HABITS PROTOCOL</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-offwhite uppercase tracking-tight mb-4">
            Healthy Eating — <span className="text-yellow-brand">{data.subtitle}</span>
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-2xl">
            {data.intro}
          </p>
        </div>

        {/* 3 Meals Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.meals.map((meal) => (
            <div
              key={meal.id}
              className="rounded-3xl bg-surface border border-border-dark flex flex-col justify-between overflow-hidden group hover:border-yellow-brand/50 transition-all duration-300 hover:shadow-card-dark"
            >
              <div>
                {/* Meal Image */}
                <ImagePlaceholder
                  src={meal.imagePath}
                  alt={`${meal.mealType} - ${meal.name}`}
                  aspectRatio="video"
                  badge={`${meal.number} / ${meal.mealType}`}
                  className="rounded-b-none border-0 border-b border-border-dark"
                />

                {/* Content Details */}
                <div className="p-6 sm:p-7">
                  {/* Meal Name & Time */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="text-lg font-extrabold text-offwhite leading-snug group-hover:text-yellow-brand transition-colors">
                      {meal.name}
                    </h3>
                  </div>

                  {/* Meal Tags */}
                  {meal.tags && (
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {meal.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[10px] font-bold bg-charcoal text-yellow-warm border border-border-dark"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Main Ingredients */}
                  <div className="mb-4">
                    <span className="text-[11px] font-bold text-yellow-brand uppercase tracking-wider block mb-1">
                      Main Ingredients
                    </span>
                    <ul className="space-y-1 text-xs text-muted">
                      {meal.ingredients.map((ing, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-brand/60" />
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Nutritional Note */}
                  <div className="p-3.5 rounded-2xl bg-charcoal/90 border border-border-dark mb-4">
                    <span className="text-[10px] font-bold text-yellow-warm uppercase tracking-wider block mb-1 flex items-center gap-1.5">
                      <Flame className="w-3 h-3 text-yellow-brand" />
                      Nutritional Impact
                    </span>
                    <p className="text-xs text-offwhite/90 leading-relaxed">
                      {meal.nutritionNote}
                    </p>
                  </div>

                  {/* Location label */}
                  <div className="flex items-center gap-2 text-xs text-muted mb-2">
                    <MapPin className="w-3.5 h-3.5 text-yellow-brand shrink-0" />
                    <span className="truncate">{meal.locationName}</span>
                  </div>
                </div>
              </div>

              {/* Map Button Action */}
              <div className="p-6 pt-0">
                <a
                  href={meal.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-charcoal hover:bg-yellow-brand text-muted hover:text-black border border-border-dark hover:border-yellow-brand text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                >
                  <MapPin className="w-4 h-4 text-yellow-brand group-hover/btn:text-black transition-colors" />
                  <span>View Map Location</span>
                  <ExternalLink className="w-3 h-3 ml-auto opacity-60 group-hover/btn:opacity-100" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

