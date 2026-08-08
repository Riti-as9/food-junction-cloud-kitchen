import React from 'react';
import Link from 'next/link';

function PageHero({ label, title, sub }: { label: string; title: React.ReactNode; sub: string }) {
  return (
    <div className="bg-white border-b border-neutral-200">
      <div className="container-custom py-12 sm:py-16">
        <p className="text-amber-600 text-sm font-medium uppercase tracking-widest mb-3">{label}</p>
        <h1 className="text-neutral-900 mb-4">{title}</h1>
        <p className="text-neutral-500 text-base sm:text-lg max-w-2xl leading-relaxed">{sub}</p>
      </div>
    </div>
  );
}

const VALUES = [
  {
    icon: '🌿',
    title: 'No Shortcuts',
    body: 'We grind our own spice blends every morning. No jarred pastes, no powdered shortcuts. If a dish needs 18 hours, it gets 18 hours.',
  },
  {
    icon: '🧑‍🍳',
    title: 'Recipes That Live',
    body: 'Every item on our menu traces back to a specific regional kitchen -- Kashmiri, Hyderabadi, Bengali, Punjabi. We preserve the original, not a diluted copy.',
  },
  {
    icon: '📦',
    title: 'Arrives as Intended',
    body: 'Packaging is part of the dish. Our containers are tamper-evident, spill-proof, and microwave-safe so your food arrives the way it left our kitchen.',
  },
  {
    icon: '🤝',
    title: 'Sourced with Care',
    body: 'We buy produce daily from New Market, Kolkata. Dairy from a cooperative in Nadia district. Saffron directly from a grower in Pampore, Kashmir.',
  },
];

const TIMELINE = [
  {
    year: '2019',
    title: 'It Started With a Tiffin Box',
    body: 'Priya Sen, then a food writer, began sending home-cooked tiffin boxes to five neighbours in Salt Lake. Demand grew faster than her kitchen could handle.',
  },
  {
    year: '2020',
    title: 'First Cloud Kitchen',
    body: 'With a modest 200 sq ft dark kitchen in Ballygunge and two staff, Food Junction took its first online orders. Week one: 14 orders. Week four: 160 orders.',
  },
  {
    year: '2021',
    title: 'The Menu Took Shape',
    body: 'Head Chef Arnab Ghosh joined -- a ITC Sonar veteran who had spent years documenting regional Indian recipes. He rebuilt the menu around eight culinary traditions.',
  },
  {
    year: '2022',
    title: 'Expanding the Radius',
    body: 'Coverage extended from Ballygunge to Park Street, Salt Lake, and New Town. A second kitchen was set up to handle volume without sacrificing preparation time.',
  },
  {
    year: '2024',
    title: '400+ Orders a Week',
    body: 'Today the team is 16 people strong. The notebook Priya\'s grandmother wrote recipes in still sits on the pass. Nothing has been torn from it -- only borrowed.',
  },
];

const TEAM = [
  {
    name: 'Priya Sen',
    role: 'Founder & Creative Director',
    bio: 'Food writer turned entrepreneur. Grew up eating across Bengal and Odisha and never got over it.',
    initials: 'PS',
    color: 'bg-amber-100 text-amber-800',
  },
  {
    name: 'Arnab Ghosh',
    role: 'Head Chef',
    bio: '14 years in five-star kitchens before joining Food Junction to cook food that actually tastes like home.',
    initials: 'AG',
    color: 'bg-orange-100 text-orange-800',
  },
  {
    name: 'Meera Roy',
    role: 'Operations Manager',
    bio: 'The reason every order leaves on time. Meera built our kitchen systems from a single spreadsheet.',
    initials: 'MR',
    color: 'bg-rose-100 text-rose-800',
  },
  {
    name: 'Siddharth Das',
    role: 'Quality & Sourcing',
    bio: 'Visits vendors personally, tastes every new ingredient, and has a fiercely low tolerance for mediocrity.',
    initials: 'SD',
    color: 'bg-teal-100 text-teal-800',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <PageHero
        label="Our Story"
        title={<>Born in a Home Kitchen,<br className="hidden sm:block" /> Grown by Demand</>}
        sub="Food Junction exists because real Indian food -- the kind that takes time, skill, and the memory of a grandmother's kitchen -- deserves to be on more tables in Kolkata."
      />

      {/* Origin story */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-5 text-neutral-600 text-base leading-relaxed">
              <p>
                It started with a batch of kosha mangsho and five tiffin boxes. Priya Sen had
                spent years writing about food -- reviewing restaurants, testing recipes, documenting
                dying regional dishes. But there was a gap she could not write her way around: the
                best Indian food she had ever eaten was cooked by people who would never open a
                restaurant, in kitchens that would never make it onto any map.
              </p>
              <p>
                Food Junction was an attempt to fix that. Not to replicate fine dining, and not to
                sell fast food dressed up in nice packaging -- but to put genuinely well-made,
                regionally rooted Indian cooking in the hands of people in Kolkata who wanted it
                without having to spend three hours making it themselves.
              </p>
              <p>
                Five years later, the recipes are still sourced the same way: from home cooks,
                grandmothers, regional food writers, and long road trips with a notebook. The only
                thing that has changed is the scale.
              </p>
            </div>

            <div className="relative grid grid-cols-2 gap-3">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&auto=format&fit=crop&q=80"
                  alt="Chef grilling kebabs over live coals"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mt-8 relative">
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&auto=format&fit=crop&q=80"
                  alt="Freshly ground spices in bowls"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-amber-600 text-white rounded-2xl px-5 py-3 text-center shadow-xl whitespace-nowrap">
                <p className="text-2xl font-bold leading-none">2019</p>
                <p className="text-xs text-amber-100 mt-0.5">Founded in Ballygunge</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-amber-600 text-sm font-medium uppercase tracking-widest mb-3">What We Stand For</p>
            <h2 className="text-neutral-900">Our Four Principles</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="text-base font-display font-semibold text-neutral-900 mb-2">{v.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-amber-600 text-sm font-medium uppercase tracking-widest mb-3">The Journey</p>
            <h2 className="text-neutral-900">Five Years in Five Moments</h2>
          </div>
          <div className="relative">
            <div className="absolute left-[52px] top-0 bottom-0 w-px bg-neutral-200 hidden sm:block" aria-hidden="true" />
            <div className="space-y-8">
              {TIMELINE.map((item, i) => (
                <div key={item.year} className="flex gap-6 items-start">
                  <div className="shrink-0 flex flex-col items-center gap-1 sm:w-[52px]">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold z-10 ${i === TIMELINE.length - 1 ? 'bg-amber-600 text-white' : 'bg-white border-2 border-amber-300 text-amber-700'}`}>
                      {item.year.slice(2)}
                    </div>
                  </div>
                  <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-5 flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-semibold text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">{item.year}</span>
                      <h3 className="font-display font-semibold text-base text-neutral-900">{item.title}</h3>
                    </div>
                    <p className="text-sm text-neutral-500 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-amber-600 text-sm font-medium uppercase tracking-widest mb-3">The People</p>
            <h2 className="text-neutral-900">Who Makes It Happen</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((person) => (
              <div key={person.name} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 ${person.color}`}>
                  {person.initials}
                </div>
                <h3 className="font-display font-semibold text-base text-neutral-900">{person.name}</h3>
                <p className="text-xs font-medium text-amber-600 mt-0.5 mb-3">{person.role}</p>
                <p className="text-sm text-neutral-500 leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-amber-700 text-center">
        <div className="container-custom max-w-xl">
          <h2 className="text-white mb-4">Try It for Yourself</h2>
          <p className="text-amber-100 mb-8 text-base leading-relaxed">
            The story only makes sense when you taste it. Browse the menu and order tonight.
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-white text-amber-700 font-bold px-8 py-4 rounded-xl text-base hover:bg-amber-50 transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            Explore the Menu
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
