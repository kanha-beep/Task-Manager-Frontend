import { BrowserRouter, Routes, Route } from "react-router-dom";
import AllTasks from "./components/AllTasks.jsx";
import EditTasks from "./components/EditTasks.jsx";
import NewTasks from "./components/NewTasks.jsx";
import Tasks from "./components/Tasks.jsx";
import Auth from "./components/Auth.jsx";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Logout from "./components/Logout.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/" element={<AllTasks />} />
            <Route path="/tasks" element={<AllTasks />} />
            <Route path="/tasks/:id/edit" element={<EditTasks />} />
            <Route path="/tasks/new" element={<NewTasks />} />
            <Route path="/tasks/:id" element={<Tasks />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/logout" element={<Logout />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
