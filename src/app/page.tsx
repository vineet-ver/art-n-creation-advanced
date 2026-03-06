import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Courses } from "@/components/sections/Courses";
import { Gallery } from "@/components/sections/Gallery";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { Schedule } from "@/components/sections/Schedule";
import { DemoForm } from "@/components/sections/DemoForm";
import { Location } from "@/components/sections/Location";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { MessageCircle } from "lucide-react";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen">
        <Hero />
        <About />
        <Courses />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Schedule />
        <DemoForm />
        <Location />
        <BlogPreview />
      </main>

      <Footer />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hi,%20I%20would%20like%20to%20know%20more%20about%20Art%20'n'%20Creation%20classes."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:-translate-y-2 transition-all duration-300 group flex items-center justify-center"
      >
        <MessageCircle className="w-7 h-7" />
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-white text-midnight-black px-3 py-1.5 rounded-lg text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Chat with us
        </span>
      </a>
    </>
  );
}
