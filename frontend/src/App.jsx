import { useEffect } from "react";

import AppRouter from "@/routes/AppRouter";

import { useAuthStore } from "@/store/authStore";

function App() {
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, []);

  return <AppRouter />;
}

export default App;
