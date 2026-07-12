"use client";

import { Button } from "@/components/ui";
import { useNavigationActions } from "../misc/NavigationProvider";

const NavbarMobileFooter = () => {
  const { setMobileMenuOpen } = useNavigationActions();

  return (
    <div className="mobile-drawer-footer">
      <Button
        className="mobile-login-btn"
        onClick={() => setMobileMenuOpen(false)}
      >
        Sign In
      </Button>
    </div>
  );
};

export default NavbarMobileFooter;
