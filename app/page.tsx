import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { featuredItems } from '@/lib/menu-data';
import { formatPrice } from '@/lib/utils';
import { DietaryBadge } from '@/components/ui/Badge';

// ─── Hero Section ────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1600&auto=format&fit=crop&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      <div className="relative container-custom py-20 sm:py-32">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-5">
            <span className="h-px w-8 bg-amber-400" />
            <span className="text-amber-400 text-sm font-medium uppercase tracking-widest">
              Cloud Kitchen · Kolkata
            </span>
          </div>

          <h1 className="text-white leading-[1.1] mb-6" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
            Where Every<br />
            <span className="text-amber-400">Flavour Tells</span><br />
            a Story
          </h1>

          <p className="text-neutral-200 text-lg sm:text-xl leading-relaxed mb-8 max-w-md">
            Honest Indian cooking — fresh ingredients, expert preparation,
            delivered to your door in under 45 minutes.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-900/30"
            >
              Explore the Menu
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
            <a
              href="#story"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white text-white font-semibold px-8 py-4 rounded-xl transition-all"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>

      {/* Delivery badge */}
      <div className="absolute bottom-6 right-6 hidden sm:flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3">
        <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" /></svg>
        </div>
        <div className="text-white">
          <p className="text-xs text-white/70">Delivery time</p>
          <p className="font-semibold text-sm">35 – 45 min</p>
        </div>
      </div>
    </section>
  );
}

// ─── Trust Bar ────────────────────────────────────────────────────────────────
function TrustBar() {
  const stats = [
    { value: '4.9★', label: '2,400+ ratings' },
    { value: '45 min', label: 'Average delivery' },
    { value: 'Free', label: 'Delivery over ₹299' },
    { value: '100%', label: 'Fresh, never frozen' },
  ];

  return (
    <div className="bg-amber-600">
      <div className="container-custom py-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-amber-500">
          {stats.map((s) => (
            <div key={s.value} className="flex flex-col items-center py-3 px-2 text-center">
              <span className="text-white font-bold text-xl leading-none">{s.value}</span>
              <span className="text-amber-100 text-xs mt-0.5">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Featured Dishes ─────────────────────────────────────────────────────────
function FeaturedDishes() {
  return (
    <section className="py-16 sm:py-24 bg-neutral-50">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-amber-600 text-sm font-medium uppercase tracking-wider mb-2">
              Chef Recommends
            </p>
            <h2 className="text-neutral-900" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
              Dishes Worth<br className="hidden sm:block" /> Coming Back For
            </h2>
          </div>
          <Link
            href="/menu"
            className="shrink-0 text-sm font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1 transition-colors"
          >
            View full menu
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item) => (
            <Link
              key={item.id}
              href="/menu"
              className="group bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative aspect-[3/2] overflow-hidden bg-neutral-100">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  {item.dietary.slice(0, 2).map((tag) => (
                    <DietaryBadge key={tag} tag={tag} />
                  ))}
                </div>
                <div className="absolute bottom-3 right-3 bg-amber-600 text-white text-sm font-bold px-3 py-1 rounded-full">
                  {formatPrice(item.price)}
                </div>
              </div>
              {/* Body */}
              <div className="p-5">
                <h3 className="font-display font-semibold text-lg text-neutral-900 mb-1.5 group-hover:text-amber-700 transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-neutral-500 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-neutral-400 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {item.preparationTime} min
                  </span>
                  <span className="text-xs font-semibold text-amber-600 group-hover:gap-2 flex items-center gap-1 transition-all">
                    Order now
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Brand Story ─────────────────────────────────────────────────────────────
function BrandStory() {
  return (
    <section id="story" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <div className="relative grid grid-cols-2 gap-3">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
              <Image
                src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&auto=format&fit=crop&q=80"
                alt="Chef preparing seekh kebabs over a live coal grill"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden mt-8 relative">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&auto=format&fit=crop&q=80"
                alt="Freshly ground Indian spices in small bowls"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-amber-600 text-white rounded-2xl px-5 py-3 text-center shadow-xl">
              <p className="text-2xl font-bold leading-none">5+</p>
              <p className="text-xs text-amber-100 mt-0.5">Years of craft</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-amber-600 text-sm font-medium uppercase tracking-wider mb-3">Our Story</p>
            <h2 className="text-neutral-900 mb-6" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
              Born in a Home<br />Kitchen, Grown<br />by Demand
            </h2>
            <div className="space-y-4 text-neutral-600 text-base leading-relaxed">
              <p>
                Food Junction started as a passion project — a home cook with an obsession for regional Indian
                food who couldn&apos;t find the real stuff anywhere. No shortcuts, no jarred pastes.
                Spices ground fresh. Marinades measured in hours, not minutes.
              </p>
              <p>
                What began as tiffin boxes for neighbours in Ballygunge grew into a full cloud kitchen. Today we serve
                over 400 orders a week across Salt Lake, Park Street, and New Town — and the recipes have
                stayed exactly the same as when Dida wrote them in that little notebook.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: '🌿', title: 'Fresh Ingredients', body: 'Sourced daily from New Market and local Kolkata vendors' },
                { icon: '👨‍🍳', title: 'Expert Chefs', body: 'A tight team trained in regional Indian technique' },
                { icon: '📦', title: 'Careful Packing', body: 'Spill-proof, tamper-evident, eco-friendly packaging' },
              ].map((card) => (
                <div key={card.title} className="bg-neutral-50 rounded-xl p-4 border border-neutral-100">
                  <div className="text-2xl mb-2">{card.icon}</div>
                  <h4 className="text-sm font-semibold text-neutral-800 mb-1">{card.title}</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Delivery Info ────────────────────────────────────────────────────────────
function DeliveryInfo() {
  const steps = [
    {
      num: '01',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
      ),
      title: 'Pick Your Dishes',
      body: 'Browse 20+ hand-crafted items across 5 categories. Filter by diet, price, or mood.',
    },
    {
      num: '02',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
      ),
      title: 'Checkout Securely',
      body: 'Pay online or cash on delivery. Minimum order ₹199. Free delivery over ₹299.',
    },
    {
      num: '03',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1" /></svg>
      ),
      title: 'Hot at Your Door',
      body: 'Your order leaves the kitchen in 25–30 min. Live tracking keeps you in the loop.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-neutral-900 text-white">
      <div className="container-custom">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-amber-400 text-sm font-medium uppercase tracking-wider mb-3">How it works</p>
          <h2 style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
            From Our Kitchen<br />to Your Table
          </h2>
          <p className="mt-4 text-neutral-400 text-base leading-relaxed">
            We currently deliver within <strong className="text-white">8 km of Ballygunge, Kolkata</strong>.
            Enter your PIN code at checkout to confirm availability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-neutral-800/60 border border-neutral-700/50 rounded-2xl p-6 relative overflow-hidden"
            >
              <span className="absolute top-4 right-4 text-6xl font-bold text-neutral-700/40 leading-none select-none">
                {step.num}
              </span>
              <div className="w-12 h-12 rounded-xl bg-amber-600 flex items-center justify-center text-white mb-5">
                {step.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
                {step.title}
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>

        {/* Delivery area map placeholder */}
        <div className="mt-12 bg-neutral-800 rounded-2xl border border-neutral-700 overflow-hidden">
          <div className="relative h-48 sm:h-56 flex items-center justify-center">
            <Image
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1400&auto=format&fit=crop&q=80"
              alt=""
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover opacity-30"
              aria-hidden="true"
            />
            <div className="relative text-center px-6">
              <div className="inline-flex items-center gap-2 bg-amber-600 text-white px-5 py-2.5 rounded-full font-semibold mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Ballygunge · Park Street · Salt Lake · New Town
              </div>
              <p className="text-neutral-300 text-sm">8 km delivery radius · ₹29 delivery fee · Free above ₹299</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-900/30"
          >
            Start Your Order
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const reviews = [
    {
      name: 'Priya M.',
      location: 'Salt Lake, Kolkata',
      rating: 5,
      text: 'The Kosha Mangsho is genuinely the best I have had outside of a Bengali household. The kind of slow cooking you just cannot do at home.',
    },
    {
      name: 'Arjun K.',
      location: 'Park Street',
      rating: 5,
      text: 'Order every Sunday without fail. The Macher Jhol arrived still piping hot. Packaging is excellent -- no spills, everything sealed perfectly.',
    },
    {
      name: 'Sneha R.',
      location: 'New Town',
      rating: 5,
      text: 'Finally a cloud kitchen that actually knows what "medium spice" means. And the Dum Gosht Biryani? Absolutely unreal. 10/10 every time.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-amber-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-amber-600 text-sm font-medium uppercase tracking-wider mb-3">Reviews</p>
          <h2 className="text-neutral-900" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
            What Our Regulars Say
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-neutral-600 text-sm leading-relaxed mb-5 italic">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                  {r.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-800">{r.name}</p>
                  <p className="text-xs text-neutral-400">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-amber-700">
      <div className="absolute inset-0 opacity-10">
        <Image
          src="https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=1200&auto=format&fit=crop&q=60"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>
      <div className="relative container-custom text-center max-w-2xl mx-auto">
        <h2 className="text-white mb-4" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
          Dinner Shouldn't Be a Compromise
        </h2>
        <p className="text-amber-100 text-lg leading-relaxed mb-8">
          Real ingredients. Real technique. Real flavour at your door.
          Order now and eat well tonight.
        </p>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 bg-white text-amber-700 font-bold px-10 py-4 rounded-xl text-lg transition-all hover:bg-amber-50 hover:scale-105 active:scale-95 shadow-2xl"
        >
          Order Now
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </Link>
        <p className="text-amber-200 text-sm mt-4">Free delivery on orders over ₹299</p>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <FeaturedDishes />
      <BrandStory />
      <DeliveryInfo />
      <Testimonials />
      <FinalCTA />
    </main>
  );
}
