import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./feature/auth/loginpage";
import DashboardPage from "./feature/dashboard/dashboardPage";
import { AuthProvider } from "./feature/auth/authContext";
import { ProtectedRoute } from "./feature/auth/protectedRoute";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-gray-100">
          {/* ===== Header ===== */}
          <header className="bg-blue-700 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
              <h1 className="text-2xl font-bold tracking-wide">Admin_pannel</h1>
            </div>
          </header>

          {/* ===== Main Content (Form + Pages Centered) ===== */}
          <main className="flex-1 flex items-center justify-center p-6">
            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-8">
              <Routes>
                {/* Redirect root to login */}
                <Route path="/" element={<Navigate to="/login" />} />

                {/* Login page */}
                <Route path="/login" element={<LoginPage />} />

                {/* Dashboard page */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={["admin"]}>
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </div>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
