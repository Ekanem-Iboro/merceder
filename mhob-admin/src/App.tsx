import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import ContentManagement from "@/pages/ContentManagement";
import LeadsManagement from "@/pages/LeadsManagement";
import ServicesManager from "@/pages/ServicesManager";
import BlogManager from "@/pages/BlogManager";
import PortfolioManager from "@/pages/PortfolioManager";
import Settings from "@/pages/Settings";
import AdminLayout from "@/components/AdminLayout";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { authenticated, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-gold border-t-transparent" />
      </div>
    );
  }
  if (!authenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/content" element={<ContentManagement />} />
        <Route path="/leads" element={<LeadsManagement />} />
        <Route path="/services" element={<ServicesManager />} />
        <Route path="/blog" element={<BlogManager />} />
        <Route path="/portfolio" element={<PortfolioManager />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
