import React, { useState } from "react";
import "./header.css";
import logo from "../../assets/images/logo.png";
import { TextAlignJustify, X } from "lucide-react";
import UserForm from "../../components/form/user-form";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-container">
          <div className="header-logo">
            <img src={logo} alt="Zest Logo" />
          </div>

          <div className="header-right">
            <button
              className="contact-btn desktop-only"
              onClick={() => setFormOpen(true)}
            >
              Reach Out
            </button>
            <div
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <TextAlignJustify />}
            </div>
          </div>
        </div>

        <div className={`header-nav ${menuOpen ? "active" : ""}`}>
          <button
            className="contact-btn"
            onClick={() => setFormOpen(true)}
          >
            Reach Out
          </button>
        </div>
      </header>

      {formOpen && <UserForm onClose={() => setFormOpen(false)} />}
    </>
  );
}
