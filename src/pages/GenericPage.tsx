import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function GenericPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <div className="bg-mesh" />
      <div className="bg-mesh-mid" />
      <Header />
      <main className="flex-1 container py-32 relative z-10 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6" style={{ color: "hsl(var(--text-dark))", fontFamily: "'Montserrat', sans-serif" }}>
          {title}
        </h1>
        <p className="text-lg max-w-xl" style={{ color: "hsl(var(--text-mid))" }}>
          This page is currently under construction. Check back soon for updates.
        </p>
      </main>
      <Footer />
    </div>
  );
}
