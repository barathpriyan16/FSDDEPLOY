import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import AppShell from "./components/layout/AppShell.jsx";
import PageLoader from "./components/ui/PageLoader.jsx";
import "./styles/index.css";

const Landing = lazy(() => import("./pages/Landing.jsx"));
const Auth = lazy(() => import("./pages/Auth.jsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Upload = lazy(() => import("./pages/Upload.jsx"));
const Explore = lazy(() => import("./pages/Explore.jsx"));
const NoteDetails = lazy(() => import("./pages/NoteDetails.jsx"));
const Favorites = lazy(() => import("./pages/Favorites.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));

function ProtectedRoute({ children }) {
  const { token, initializing } = useAuth();

  if (initializing) return <PageLoader />;
  return token ? children : <Navigate to="/auth" replace />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/auth" element={<Auth />} />
            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <AppShell />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="upload" element={<Upload />} />
              <Route path="explore" element={<Explore />} />
              <Route path="notes/:id" element={<NoteDetails />} />
              <Route path="favorites" element={<Favorites />} />
              <Route path="profile" element={<Profile />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Router>
    </AuthProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
