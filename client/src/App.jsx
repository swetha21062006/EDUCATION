import React from "react";
import { AuthProvider } from "./context/AuthContext";
export default function App() {
  return (
    <AuthProvider>
      <div>App</div>
    </AuthProvider>
  );
}
