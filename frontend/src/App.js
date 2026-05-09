import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { AudioPlayerProvider } from "./contexts/AudioPlayerContext";
import StickyPlayer from "./components/fraternite/StickyPlayer";

import HomePage from "./pages/fraternite/HomePage";
import ActualitesPage from "./pages/fraternite/ActualitesPage";
import ArticlePage from "./pages/fraternite/ArticlePage";
import RadioPage from "./pages/fraternite/RadioPage";
import TVPage from "./pages/fraternite/TVPage";
import VideosPage from "./pages/fraternite/VideosPage";
import ProgrammesPage from "./pages/fraternite/ProgrammesPage";
import ContactPage from "./pages/fraternite/ContactPage";
import EquipePage from "./pages/fraternite/EquipePage";
import SponsorsPage from "./pages/fraternite/SponsorsPage";
import DonsPage from "./pages/fraternite/DonsPage";
import FavorisPage from "./pages/fraternite/FavorisPage";

import LoginPage from "./pages/admin/LoginPage";
import AdminLayout from "./pages/admin/AdminLayout";
import DashboardPage from "./pages/admin/DashboardPage";
import ArticlesAdminPage from "./pages/admin/ArticlesAdminPage";
import ArticleEditPage from "./pages/admin/ArticleEditPage";
import UsersAdminPage from "./pages/admin/UsersAdminPage";
import ProgramsAdminPage from "./pages/admin/ProgramsAdminPage";
import VideosAdminPage from "./pages/admin/VideosAdminPage";
import MediaAdminPage from "./pages/admin/MediaAdminPage";
import MessagesAdminPage from "./pages/admin/MessagesAdminPage";
import NewsletterAdminPage from "./pages/admin/NewsletterAdminPage";
import BreakingAdminPage from "./pages/admin/BreakingAdminPage";
import LoginLogsPage from "./pages/admin/LoginLogsPage";

const ProtectedRoute = ({ children, minRole = "editor" }) => {
  const { user, ready } = useAuth();
  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
        <div className="w-12 h-12 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }
  if (!user) return <Navigate to="/admin/login" replace />;
  const rank = { reader: 0, journalist: 1, editor: 2, admin: 3 };
  if ((rank[user.role] ?? 0) < (rank[minRole] ?? 99)) {
    return <Navigate to="/admin" replace />;
  }
  return children;
};

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <AudioPlayerProvider>
          <BrowserRouter>
            <Toaster theme="dark" position="top-right" richColors />
            <Routes>
              {/* Public site */}
              <Route path="/" element={<HomePage />} />
              <Route path="/actualites" element={<ActualitesPage />} />
              <Route path="/category/:slug" element={<ActualitesPage />} />
              <Route path="/article/:id" element={<ArticlePage />} />
              <Route path="/radio" element={<RadioPage />} />
              <Route path="/tv" element={<TVPage />} />
              <Route path="/videos" element={<VideosPage />} />
              <Route path="/programmes" element={<ProgrammesPage />} />
              <Route path="/equipe" element={<EquipePage />} />
              <Route path="/sponsors" element={<SponsorsPage />} />
              <Route path="/dons" element={<DonsPage />} />
              <Route path="/favoris" element={<FavorisPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Admin */}
              <Route path="/admin/login" element={<LoginPage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute minRole="editor">
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<DashboardPage />} />
                <Route path="articles" element={<ArticlesAdminPage />} />
                <Route path="articles/new" element={<ArticleEditPage />} />
                <Route path="articles/:id" element={<ArticleEditPage />} />
                <Route path="programs" element={<ProgramsAdminPage />} />
                <Route path="videos" element={<VideosAdminPage />} />
                <Route path="media" element={<MediaAdminPage />} />
                <Route path="messages" element={<MessagesAdminPage />} />
                <Route path="breaking" element={<BreakingAdminPage />} />
                <Route
                  path="newsletter"
                  element={
                    <ProtectedRoute minRole="admin">
                      <NewsletterAdminPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="security"
                  element={
                    <ProtectedRoute minRole="admin">
                      <LoginLogsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="users"
                  element={
                    <ProtectedRoute minRole="admin">
                      <UsersAdminPage />
                    </ProtectedRoute>
                  }
                />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <StickyPlayer />
          </BrowserRouter>
        </AudioPlayerProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
