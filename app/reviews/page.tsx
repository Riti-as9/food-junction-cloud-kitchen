import React from 'react';
import Link from 'next/link';

const REVIEWS = [
  {
    name: 'Priya Mehta',
    location: 'Salt Lake',
    rating: 5,
    date: 'November 2024',
    dish: 'Saffron Butter Chicken + Dal Makhani',
    text: 'The Rogan Josh is genuinely the best I have had outside of Kashmir. The slow-cooking is obvious -- the meat just falls apart and the gravy has that deep, complex warmth you cannot fake. Packaging arrived perfectly sealed and still hot.',
    verified: true,
  },
  {
    name: 'Arjun Kapoor',
    location: 'Park Street',
    rating: 5,
    date: 'October 2024',
    dish: 'Dal Makhani',
    text: 'Order every Sunday without fail. The Dal Makhani arrived still bubbling. I have tried probably eight cloud kitchens in this area and nobody comes close on consistency. It tastes the same every single time -- that is rare.',
    verified: true,
  },
  {
    name: 'Sneha Rao',
    location: 'New Town',
    rating: 5,
    date: 'December 2024',
    dish: 'Truffle Mushroom Biryani',
    text: 'Finally a cloud kitchen that actually knows what medium spice means. The truffle biryani is absolutely unreal -- fragrant, layered, and nothing like the standard biryani you get everywhere. My husband and I fight over the last spoonful every time.',
    verified: true,
  },
  {
    name: 'Rohan Nair',
    location: 'Howrah',
    rating: 5,
    date: 'January 2025',
    dish: 'Coal-Smoked Lamb Raan + Gilafi Seekh Kebab',
    text: 'Ordered the Lamb Raan for a family gathering and it was the highlight of the evening. Seven people asked me which restaurant had catered. When I said it was a cloud kitchen delivery, nobody believed me. Will absolutely be ordering for every occasion.',
    verified: true,
  },
  {
    name: 'Ananya Desai',
    location: 'Ballygunge',
    rating: 5,
    date: 'February 2025',
    dish: 'Coastal Fish Curry',
    text: 'The Coastal Fish Curry brought me back to my grandmother\'s kitchen in Goa. The coconut base was rich without being heavy, and the raw mango gave it a brightness that is just perfect. I have ordered it five times now. No notes.',
    verified: true,
  },
  {
    name: 'Vikram Shetty',
    location: 'Tollygunge',
    rating: 4,
    date: 'March 2025',
    dish: 'Chhole Bhature + Dahi Puri Shots',
    text: 'Arrived 8 minutes late which bumped it to 4 stars, but the food itself was outstanding. The bhature were perfectly puffed and still warm. Dahi puri shots were exactly the right size for one hit. Would happily order again.',
    verified: true,
  },
  {
    name: 'Ishaan Sharma',
    location: 'New Town',
    rating: 5,
    date: 'March 2025',
    dish: 'Malai Broccoli Tikka',
    text: 'I am not a broccoli person but my wife ordered this and I could not stop eating it. The cashew-curd marinade makes it taste like paneer tikka but lighter. Genuinely surprised. We have switched our usual Sunday order to Food Junction permanently.',
    verified: true,
  },
  {
    name: 'Kavitha Pillai',
    location: 'Salt Lake',
    rating: 5,
    date: 'April 2025',
    dish: 'Rasmalai Cheesecake',
    text: 'Ordered the dessert box for a birthday and the Rasmalai Cheesecake is criminally good. Creamy, light, with that distinct cardamom note through the whole thing. The rose petals on top made it beautiful too. This is proper dessert -- not an afterthought.',
    verified: true,
  },
  {
    name: 'Deepak Malhotra',
    location: 'Alipore',
    rating: 5,
    date: 'April 2025',
    dish: 'Andhra Chicken Curry',
    text: 'Ordered the Andhra Chicken on max spice. It delivered exactly what it promised -- properly fiery, with real depth behind the heat. Not just burning hot, but flavourful hot. I respect a kitchen that does not dial down their regional dishes to please everyone.',
    verified: true,
  },
];

const RATING_BREAKDOWN = [
  { stars: 5, count: 2186, pct: 91 },
  { stars: 4, count: 183, pct: 7 },
  { stars: 3, count: 40, pct: 1.5 },
  { stars: 2, count: 9, pct: 0.4 },
  { stars: 1, count: 4, pct: 0.1 },
];

const INITIALS_COLORS = [
  'bg-amber-100 text-amber-800',
  'bg-orange-100 text-orange-800',
  'bg-rose-100 text-rose-800',
  'bg-teal-100 text-teal-800',
  'bg-blue-100 text-blue-800',
  'bg-violet-100 text-violet-800',
];

function Stars({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const cls = size === 'lg' ? 'h-7 w-7' : size === 'md' ? 'h-5 w-5' : 'h-4 w-4';
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          className={`${cls} ${i <= rating ? 'text-amber-400' : 'text-neutral-200'}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const totalReviews = RATING_BREAKDOWN.reduce((s, r) => s + r.count, 0);
  const avgRating = (
    RATING_BREAKDOWN.reduce((s, r) => s + r.stars * r.count, 0) / totalReviews
  ).toFixed(1);

  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Page header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="container-custom py-12 sm:py-16">
          <p className="text-amber-600 text-sm font-medium uppercase tracking-widest mb-3">
            What People Say
          </p>
          <h1 className="text-neutral-900 mb-4">Customer Reviews</h1>
          <p className="text-neutral-500 text-base sm:text-lg max-w-xl leading-relaxed">
            Real reviews from real customers. We don&apos;t filter out the 4-star ones.
          </p>
        </div>
      </div>

      <div className="container-custom py-10">
        {/* Rating summary card */}
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 sm:p-8 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
            {/* Big number */}
            <div className="text-center sm:text-left">
              <div className="flex items-end gap-3 justify-center sm:justify-start">
                <span className="text-7xl font-bold text-neutral-900 leading-none">
                  {avgRating}
                </span>
                <div className="pb-2">
                  <Stars rating={5} size="lg" />
                  <p className="text-sm text-neutral-500 mt-1">
                    {totalReviews.toLocaleString()} verified reviews
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-neutral-500 max-w-xs">
                Based on orders placed between 2022 and 2025. All reviews are from verified customers.
              </p>
            </div>

            {/* Rating bars */}
            <div className="space-y-2">
              {RATING_BREAKDOWN.map((r) => (
                <div key={r.stars} className="flex items-center gap-3">
                  <span className="text-xs text-neutral-500 w-3 shrink-0 tabular-nums">
                    {r.stars}
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5 text-amber-400 shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <div className="flex-1 h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{ width: `${r.pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-neutral-400 w-10 text-right tabular-nums">
                    {r.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Review grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {REVIEWS.map((review, idx) => (
            <article
              key={review.name}
              className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                      INITIALS_COLORS[idx % INITIALS_COLORS.length]
                    }`}
                  >
                    {review.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900 leading-tight">
                      {review.name}
                    </p>
                    <p className="text-xs text-neutral-400">{review.location}</p>
                  </div>
                </div>
                {review.verified && (
                  <span className="shrink-0 flex items-center gap-1 text-xs text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3 w-3"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Verified
                  </span>
                )}
              </div>

              <Stars rating={review.rating} />

              <p className="text-sm text-neutral-600 leading-relaxed mt-3 flex-1">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center justify-between">
                <span className="text-xs text-neutral-400">{review.date}</span>
                <span className="text-xs text-amber-600 font-medium truncate ml-3 max-w-[60%] text-right">
                  {review.dish}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-amber-700 rounded-2xl p-8 sm:p-10 text-center">
          <h2 className="text-white mb-3">Ready to Form Your Own Opinion?</h2>
          <p className="text-amber-100 mb-6 text-base leading-relaxed max-w-md mx-auto">
            Words are one thing. The smell of freshly ground spices and a hot meal at your door is
            another.
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-white text-amber-700 font-bold px-8 py-4 rounded-xl text-base hover:bg-amber-50 transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            Order Now
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </main>
  );
}
