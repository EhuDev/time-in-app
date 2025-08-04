import { Route, Routes } from "react-router-dom"
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TimeIn from "./pages/TimeIn";
import Signup from "./pages/SignUp";
import { ProtectedRoute } from "./components/protected-route";
import { TestUser } from "./pages/TestUser";

function App() {

  return (
    <>
      <Routes >
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
        <Route path="/time-in" element={<TimeIn />} />
        <Route path="/test" element={<TestUser />} />
      </Routes>
    </>
  )
}

export default App
