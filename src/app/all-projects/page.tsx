import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Projects } from "@/components/Projects";

export default function AllProjectsPage() {
  return (
    <main className="relative">
      <Navbar />
      <Projects />
      <Footer />
    </main>
  );
}
