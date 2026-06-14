import { Routes, Route } from "react-router-dom";
// import { useAuth } from "@/hooks/useAuth";

// Frontend Pages
import FrontendLayout from "@/components/frontend/FrontendLayout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import VATraining from "@/pages/VATraining";
import BrandEcosystem from "@/pages/BrandEcosystem";
import Portfolio from "@/pages/Portfolio";
import Blog from "@/pages/Blog";
import BlogDetail from "@/pages/BlogDetail";
import Contact from "@/pages/Contact";

// function ProtectedRoute({ children }: { children: React.ReactNode }) {
//   const { authenticated } = useAuth();
//   if (!authenticated) return <Navigate to="/admin/login" replace />;
//   return <>{children}</>;
// }

export default function App() {
  return (
    <Routes>
      {/* Frontend Routes */}
      <Route element={<FrontendLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/training" element={<VATraining />} />
        <Route path="/ecosystem" element={<BrandEcosystem />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
