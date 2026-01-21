import HeroText from "../components/marketing/HeroText";
import HeroCTA from "../components/marketing/HeroCTA";

export default function Hello() {
  return (
    <div className="min-h-screen bg-white">
      <HeroText
        eyebrow="Who we are"
        title="Grow your business, establish your brand, and put your customers first."
      />
      <HeroCTA
        eyebrow="ABOUT"
        title="Who we are"
        description="Nulla vel sodales tellus, quis condimentum enim. Nunc porttitor venenatis feugiat..."
        ctaText="Learn more"
        ctaHref="/about"
        imageSrc="/og-image.svg" // replace with your image in /public
        imageAlt="Warehouse"
        imageOnRight={true}
      />
      <HeroCTA
        eyebrow="ABOUT"
        title="What we do"
        description="Nulla vel sodales tellus, quis condimentum enim. Nunc porttitor venenatis feugiat..."
        ctaText="Learn more"
        ctaHref="/about"
        imageSrc="/og-image.svg" // replace with your image in /public
        imageAlt="Warehouse"
        imageOnRight={false}
      />
    </div>
  );
}
