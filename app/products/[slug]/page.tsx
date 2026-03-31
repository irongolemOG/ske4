import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// We generate static params for standard paths or rely on dynamic rendering
export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const formattedTitle = params.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <main className="min-h-screen bg-[#060b14] selection:bg-[#E63946]/30 selection:text-white pt-32">
      <Navbar />
      <div className="container mx-auto px-6 max-w-7xl py-20 pb-32 min-h-[60vh] flex flex-col justify-center items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-white/10">
          <span className="w-2 h-2 rounded-full bg-[#E63946] animate-pulse" />
          <span className="text-sm font-medium tracking-wide text-gray-300 uppercase">Product Category Details</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8">{formattedTitle}</h1>
        <p className="text-gray-400 max-w-2xl text-lg mb-12 leading-relaxed">
          Deep dive into our robust selection of {formattedTitle.toLowerCase()}. We provide industrial-grade, certified materials to ensure maximum performance for your specific applications.
        </p>
        
        <a href="/#contact" className="px-8 py-4 bg-[#E63946] text-white rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(230,57,70,0.3)]">
          Request Technical Data Sheet
        </a>
      </div>
      <Footer />
    </main>
  );
}
