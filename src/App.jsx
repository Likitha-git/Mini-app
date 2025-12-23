
import { useState } from "react";

import Signup from "./SIgnup";
import Login from "./Login";
import Home from "./Home";
// import Timer from "./Timer";

import "./App.css";
// import "./Home.css";

function App() {
  const [page, setPage] = useState("login");
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
       {page === "login" && (
        <Login setPage={setPage} userData={userData} />
      )}
      {page === "signup" && (
        <Signup setPage={setPage} setUserData={setUserData} />
      )}
      {page === "home" && (
        <Home username={userData.username} setPage={setPage} />
      )}

      {/* <Timer /> */}
    </div>
  );
}

export default App;
