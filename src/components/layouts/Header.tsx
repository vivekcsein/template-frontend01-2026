"use client";

// import css
// import "@/styles/navigation/header-classical-corporate-light.css";
// import "@/styles/navigation/header-premium-cyber-dark.css";
import "@/styles/navigation/header-transparent-theme.css";

import NavbarDesktop from "../features/navigation/navbar/desktop/navbar-desktop";
import NavbarDesktopAction from "../features/navigation/navbar/desktop/navbar-desktop-action";
import NavigationProvider, {
  useNavigationState,
} from "../features/navigation/navbar/misc/NavigationProvider";
import NavbarMobile from "../features/navigation/navbar/mobile/navbar-mobile";
import NavbarMobileFooter from "../features/navigation/navbar/mobile/navbar-mobile-footer";
import NavigationLogo from "../ui/images/NavigationLogo";

const HeaderContent = () => {
  const mobileMenuOpen = useNavigationState("mobileMenuOpen");

  return (
    <header className="header-container">
      <div className="header-main-bar">
        <NavigationLogo image={"Logo"} />
        <NavbarDesktop />
        <NavbarDesktopAction />
      </div>

      <div className={`mobile-drawer ${mobileMenuOpen ? "drawer-open" : ""}`}>
        <NavbarMobile />
        <NavbarMobileFooter />
      </div>
    </header>
  );
};

const Header = () => {
  return (
    <NavigationProvider>
      <HeaderContent />
    </NavigationProvider>
  );
};

export default Header;
