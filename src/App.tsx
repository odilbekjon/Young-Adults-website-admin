import React from "react";
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Layout } from "./components/Layout";
import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ResourcePage } from "./pages/ResourcePage";
import { EnrollmentsPage } from "./pages/EnrollmentsPage";
import { MessagesPage } from "./pages/MessagesPage";
import { SettingsPage } from "./pages/SettingsPage";
import {
  coursesConfig,
  teachersConfig,
  branchesConfig,
  eventsConfig,
  countriesConfig,
} from "./config/resources";

function Protected({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route path="/" element={<Protected><DashboardPage /></Protected>} />
      <Route path="/courses" element={<Protected><ResourcePage config={coursesConfig} /></Protected>} />
      <Route path="/teachers" element={<Protected><ResourcePage config={teachersConfig} /></Protected>} />
      <Route path="/branches" element={<Protected><ResourcePage config={branchesConfig} /></Protected>} />
      <Route path="/events" element={<Protected><ResourcePage config={eventsConfig} /></Protected>} />
      <Route path="/countries" element={<Protected><ResourcePage config={countriesConfig} /></Protected>} />
      <Route path="/enrollments" element={<Protected><EnrollmentsPage /></Protected>} />
      <Route path="/messages" element={<Protected><MessagesPage /></Protected>} />
      <Route path="/settings" element={<Protected><SettingsPage /></Protected>} />
    </Routes>
  );
}
