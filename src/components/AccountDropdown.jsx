import { useRef, useEffect } from "react";
import UserIcon from "./UserIcon";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import "../Home.css";


export default function AccountDropdown({ open, setOpen }) {
  const accountRef = useRef(null);
  const [user] = useAuthState(auth);

  // Close dropdown on outside click
  useEffect(() => {
    function handler(e) {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [setOpen]);

  return (
    <div style={{ position: "relative" }} ref={accountRef}>
      <button
        className="cf-account-btn"
        onClick={() => setOpen(o => !o)}
        aria-label="Account menu"
      >
        <UserIcon />
      </button>
      {open && (
        <div className="cf-account-dropdown">
          <div className="cf-dropdown-header">
            <div className="cf-dropdown-name">My Account</div>
            <div className="cf-dropdown-email">{user.email}</div>
          </div>
          <button className="cf-dropdown-item">Profile</button>
          <button className="cf-dropdown-item">My Courses</button>
          <button className="cf-dropdown-item">Settings</button>
          <button onClick={() => signOut(auth)}className="cf-dropdown-item danger">Sign out</button>
        </div>
      )}
    </div>
  );
}