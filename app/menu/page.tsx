'use client';

import React, { useState, useMemo } from 'react';
import { MenuItem, MenuCategory, DietaryTag } from '@/types';
import { menuItems } from '@/lib/menu-data';
import { cn } from '@/lib/utils';
import MenuItemCard from '@/components/menu/MenuItemCard';
import ItemDetailModal from '@/components/menu/ItemDetailModal';

const CATEGORIES: { value: MenuCategory | 'all'; label: string; emoji: string }[] = [
  { value: 'all', label: 'All', emoji: '🍽️' },
  { value: 'specials', label: 'Chef Specials', emoji: '⭐' },
  { value: 'appetizers', label: 'Starters', emoji: '🥗' },
  { value: 'mains', label: 'Mains', emoji: '🍛' },
  { value: 'desserts', label: 'Desserts', emoji: '🍮' },
  { value: 'beverages', label: 'Drinks', emoji: '🥤' },
];

const DIETARY_FILTERS: { value: DietaryTag; label: string }[] = [
  { value: 'vegetarian', label: '🥬 Veg' },
  { value: 'vegan', label: '🌱 Vegan' },
  { value: 'gluten-free', label: '🌾 Gluten-free' },
  { value: 'spicy', label: '🌶️ Spicy' },
];

type SortOption = 'default' | 'price-asc' | 'price-desc';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all'>('all');
  const [activeDietary, setActiveDietary] = useState<DietaryTag[]>([]);
  const [sort, setSort] = useState<SortOption>('default');
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const toggleDietary = (tag: DietaryTag) =>
    setActiveDietary((prev) =>
      prev.includes(tag) ? prev.filter((d) => d !== tag) : [...prev, tag]
    );

  const filtered = useMemo(() => {
    let items = [...menuItems];
    if (activeCategory !== 'all') items = items.filter((i) => i.category === activeCategory);
    if (activeDietary.length) items = items.filter((i) => activeDietary.every((d) => i.dietary.includes(d)));
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter((i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q));
    }
    if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
    return items;
  }, [activeCategory, activeDietary, sort, search]);

  const hasFilters = activeCategory !== 'all' || activeDietary.length > 0 || search.trim();

  return (
    <>
      <div className="min-h-screen bg-neutral-50">
        {/* Page header */}
        <div className="bg-white border-b border-neutral-200">
          <div className="container-custom py-8">
            <h1 className="text-3xl sm:text-4xl font-display font-semibold text-neutral-900">Our Menu</h1>
            <p className="mt-1 text-neutral-500 text-sm sm:text-base">
              {menuItems.length} dishes · Crafted fresh for every order
            </p>
          </div>
        </div>

        <div className="container-custom py-6 space-y-5">
          {/* Search */}
          <div className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes, ingredients…"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent shadow-sm"
              aria-label="Search menu"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                aria-label="Clear search"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            )}
          </div>

          {/* Category tabs — horizontally scrollable on mobile */}
          <div className="-mx-4 sm:mx-0 px-4 sm:px-0 overflow-x-auto scrollbar-none">
            <div className="flex gap-2 min-w-max sm:flex-wrap sm:min-w-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  aria-pressed={activeCategory === cat.value}
                  className={cn(
                    'flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border transition-all',
                    activeCategory === cat.value
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-300 hover:text-neutral-900'
                  )}
                >
                  <span aria-hidden="true">{cat.emoji}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Dietary filters + Sort */}
          <div className="flex flex-wrap items-center gap-2 justify-between">
            <div className="flex flex-wrap gap-2">
              {DIETARY_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => toggleDietary(f.value)}
                  aria-pressed={activeDietary.includes(f.value)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
                    activeDietary.includes(f.value)
                      ? 'bg-green-600 text-white border-green-600'
                      : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-300'
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="text-xs sm:text-sm border border-neutral-200 rounded-lg px-3 py-1.5 bg-white text-neutral-600 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
              aria-label="Sort dishes"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {/* Results count + clear */}
          <div className="flex items-center justify-between text-sm text-neutral-500">
            <span>
              {filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'} found
            </span>
            {hasFilters && (
              <button
                onClick={() => { setActiveCategory('all'); setActiveDietary([]); setSearch(''); setSort('default'); }}
                className="text-amber-600 hover:text-amber-700 font-medium"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pb-24">
              {filtered.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onOpenDetail={setSelectedItem}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-5xl mb-4">🍽️</div>
              <h2 className="text-lg font-semibold text-neutral-700 mb-1">No dishes found</h2>
              <p className="text-sm text-neutral-500 max-w-xs">
                Try adjusting your filters or searching for something else.
              </p>
              <button
                onClick={() => { setActiveCategory('all'); setActiveDietary([]); setSearch(''); }}
                className="mt-4 text-sm font-medium text-amber-600 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Item Detail Modal */}
      <ItemDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}
