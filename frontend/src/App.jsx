import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/crud/Dashboard";
import Main from "./pages/Main"

const Protected = ({ children }) => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  return isLoggedIn ? children : <Navigate to="/" replace />;
};

const App = () => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? <Navigate to="/dashboard" replace /> : <Login />
          }
        />
        <Route
          path="/register"
          element={
            isLoggedIn ? <Navigate to="/dashboard" replace /> : <Register />
          }
        />

        {/* Protected routes with Main layout */}
        <Route
          element={
            <Protected>
              <Main />
            </Protected>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          {/* Add more protected routes here as children of Main */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
