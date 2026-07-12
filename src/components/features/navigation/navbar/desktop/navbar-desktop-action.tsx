"use client";

import { Button } from "@/components/ui";
import {
  useNavigationActions,
  useNavigationState,
} from "../misc/NavigationProvider";

const NavbarDesktopAction = () => {
  const mobileMenuOpen = useNavigationState("mobileMenuOpen");
  const { toggleMobileMenu } = useNavigationActions();

  return (
    <div className="header-actions">
      <Button className="login-btn">Sign In</Button>

      {/* Mobile Menu Toggle Burger Button */}
      <Button
        className={`mobile-toggle-btn ${mobileMenuOpen ? "open" : ""}`}
        onClick={toggleMobileMenu}
        aria-label="Toggle navigation menu"
        variant="ghost"
      >
        <span></span>
        <span></span>
        <span></span>
      </Button>
    </div>
  );
};

export default NavbarDesktopAction;
