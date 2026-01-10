import { BrowserRouter, Routes, Route } from "react-router-dom";
import AllTasks from "./components/AllTasks.jsx";
import EditTasks from "./components/EditTasks.jsx";
import NewTasks from "./components/NewTasks.jsx";
import Tasks from "./components/Tasks.jsx";
import Auth from "./components/Auth.jsx";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Logout from "./components/Logout.jsx";
import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        <main>
          <Routes>
            <Route path="/dashboard" element={<Dashboard isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="/" element={<AllTasks />} />
            <Route path="/tasks" element={<AllTasks />} />
            <Route path="/tasks/:id/edit" element={<EditTasks />} />
            <Route path="/tasks/new" element={<NewTasks />} />
            <Route path="/tasks/:id" element={<Tasks />} />
            <Route path="/auth" element={<Auth isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="/logout" element={<Logout isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
