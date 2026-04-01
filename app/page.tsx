import Hero from "./components/Hero";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Extra scroll space */}
      <div className="h-[200vh] bg-gray-100"></div>
    </main>
  );
}