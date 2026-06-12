import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Features from "@/components/Features";
import Analytics from "@/components/Analytics";
import VectorScore from "@/components/VectorScore";
import ProtocolManagement from "@/components/ProtocolManagement";
import GoalProgressSection from "@/components/GoalProgressSection";
import AICoach from "@/components/AICoach";
import EaseOfUse from "@/components/EaseOfUse";
import ScreensPreview from "@/components/ScreensPreview";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white text-foreground selection:bg-[#EDF4ED] selection:text-primary">
      {/* Sticky Header */}
      <Header />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Problem Section */}
        <Problem />

        {/* Solution Section */}
        <Solution />

        {/* Feature Breakdown Section */}
        <Features />

        {/* Analytics Section */}
        <Analytics />

        {/* Vector Score Section */}
        <VectorScore />

        {/* Protocol Management Section */}
        <ProtocolManagement />

        {/* Goal Progress Section */}
        <GoalProgressSection />

        {/* AI Coach Section */}
        <AICoach />

        {/* Ease of Use Section */}
        <EaseOfUse />

        {/* App Screens Preview Section */}
        <ScreensPreview />

        {/* Waitlist CTA Section */}
        <Waitlist />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
