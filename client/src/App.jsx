import { BrowserRouter } from "react-router-dom";
import AuthProvider from "./context/AuthContext.jsx";
import AppRoute from "./routes/AppRoute";
import NavBar from "./components/NavBar.jsx";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NavBar />
        <AppRoute />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
