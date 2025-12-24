import { useState } from "react";
import Tasks from "./pages/Tasks";
import Login from "./pages/ Login";

function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  return (
    <div>
      {isAuth ? (
        <Tasks onLogout={() => setIsAuth(false)} />
      ) : (
        <Login onLogin={() => setIsAuth(true)} />
      )}
    </div>
  );
}

export default App;
