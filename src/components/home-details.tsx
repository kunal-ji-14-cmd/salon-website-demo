"use client";

import type { Dish, RestaurantSettings } from "@/lib/demo-data";

type Offer = {
  id: string;
  title: string;
  detail: string;
  price: string;
  tag: string;
  active: boolean;
};

export function HomeDetails({
  settings,
  dishes,
  offers,
}: {
  settings: RestaurantSettings;
  dishes: Dish[];
  offers: Offer[];
}) {
  const featured = dishes.filter((dish) => dish.available).slice(0, 4);
  const activeOffers = offers.filter((offer) => offer.active);

  return (
    <>
      <section className="home-details-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A CLOSER LOOK</p>
            <h2>Made for moments<br /><em>worth sharing.</em></h2>
          </div>
          <p>{settings.tagline}</p>
        </div>
        <div className="values-grid">
          {featured.slice(0, 3).map((dish, index) => (
            <article key={dish.id}>
              <b>0{index + 1}</b>
              <h3>{dish.name}</h3>
              <p>{dish.description}</p>
            </article>
          ))}
        </div>
      </section>
      {activeOffers.length > 0 && (
        <section className="home-details-offers">
          <p className="eyebrow">CURRENT HIGHLIGHTS</p>
          <div className="values-grid">
            {activeOffers.slice(0, 3).map((offer) => (
              <article key={offer.id}>
                <span>{offer.tag}</span>
                <h3>{offer.title}</h3>
                <p>{offer.detail}</p>
                <strong>{offer.price}</strong>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
