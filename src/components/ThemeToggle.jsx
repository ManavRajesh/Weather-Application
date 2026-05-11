import { useState, useEffect } from "react";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="theme-toggle" onClick={() => setDark(!dark)}>
      <div className={`toggle-thumb ${dark ? "toggle-dark" : ""}`}>
        {dark ? "🌙" : "☀️"}
      </div>
    </div>
  );
}

export default ThemeToggle;
