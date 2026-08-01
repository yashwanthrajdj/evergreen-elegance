import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Booking } from "@/components/site/Booking";
import { Contact } from "@/components/site/Contact";
import { Featured } from "@/components/site/Featured";
import { FloatingActions, LoadingScreen } from "@/components/site/FloatingActions";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Packages } from "@/components/site/Packages";
import { Services } from "@/components/site/Services";
import { Team } from "@/components/site/Team";
import { Testimonials } from "@/components/site/Testimonials";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Toaster } from "@/components/ui/sonner";

const TITLE = "Noble Evergreen Unisex Salon | Best Unisex Salon in Malur";
const DESCRIPTION =
  "Experience premium haircuts, hair spa, keratin treatment, crystal pedicure, facials, bridal makeup, beard styling and luxury beauty services at Noble Evergreen Unisex Salon, Malur.";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "Noble Evergreen Unisex Salon",
  description: DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Adarsh Nagar 7th Main, 1st Cross, NH-207, Above Domino's Pizza",
    addressLocality: "Malur",
    addressRegion: "Karnataka",
    postalCode: "563130",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 09:00-21:00",
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "171" },
  priceRange: "₹₹",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Best Salon Malur, Unisex Salon Malur, Hair Salon Malur, Beauty Parlour Malur, Crystal Pedicure Malur, Hair Colour Malur, Keratin Treatment Malur, Bridal Makeup Malur",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSON_LD) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <h1 className="sr-only">
          Noble Evergreen Unisex Salon — premium hair, skin and grooming in Malur, Karnataka
        </h1>
        <Hero />
        <WhyChooseUs />
        <Services />
        <Featured />
        <Packages />
        <BeforeAfter />
        <Gallery />
        <Testimonials />
        <Team />
        <About />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <Toaster />
      <div className="h-16 lg:hidden" />
    </>
  );
}
