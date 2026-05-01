import Navbar from "@/components/Navbar";
import AlertBanner from "@/components/AlertBanner";
import HeroSection from "@/components/HeroSection";

export default function HomePage() {
  // In a real app, fetch this from your backend/API
  const visiteTechniqueExpiry = {
    isExpiringSoon: true,
    daysLeft: 3,
  };

  return (
    <main>
      <Navbar />

      {visiteTechniqueExpiry.isExpiringSoon && (
        <AlertBanner
          message={`Votre visite technique s'expire en ${visiteTechniqueExpiry.daysLeft} jours !`}
          daysLeft={visiteTechniqueExpiry.daysLeft}
        />
      )}

      <HeroSection />
    </main>
  );
}
