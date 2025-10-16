import React from "react";
import ReactDOM from "react-dom/client";
import UserCard from "./UserCard";

import "./index.css";

function App() {
  return (
    <div>
      <UserCard
        name="Siva Prasad"
        age={21}
        bio="A passionate learner who loves coding and design."
      />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
