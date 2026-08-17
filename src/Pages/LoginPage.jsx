import React, { useState } from "react";
import LeftPanel from "../Components/LeftPanel";
import RightPanel from "../Components/RightPanel";
import "../Components/Login.css";

function LoginPage({ onLoginSuccess }) {
  const [customImage, setCustomImage] = useState(null);

  return (
    <div className="login">
      <div className="login-left">
        <LeftPanel customImage={customImage} setCustomImage={setCustomImage} />
      </div>

      <div className="login-right">
        <RightPanel onLoginSuccess={onLoginSuccess} />
      </div>
    </div>
  );
}

export default LoginPage;
