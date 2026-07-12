"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo, useCallback } from "react";
import { Button } from "@/components/ui";
import { navData } from "@/packages/configs/navigation.config";
import type { NavTab } from "@/types/navigation";
import {
  useNavigationActions,
  useNavigationState,
} from "../misc/NavigationProvider";

type NavItemProps = {
  tab: NavTab;
  isActive: boolean;
  onSelect: (id: string | null) => void;
};

const NavItem = memo(({ tab, isActive, onSelect }: NavItemProps) => {
  const pathname = usePathname();
  const hasDropdown = Boolean(tab.dropdown?.length);

  const handleEnter = useCallback(() => onSelect(tab.id), [onSelect, tab.id]);
  const handleLeave = useCallback(() => onSelect(null), [onSelect]);

  // No dropdown for this tab -> it's just a destination. Render a plain Link,
  // skip the hover handlers and mega-dropdown markup entirely (nothing to
  // toggle, so no reason to touch the shared navigation store for this item),
  // and highlight it when it matches the current route.
  if (!hasDropdown) {
    const isCurrentRoute = tab.href !== undefined && pathname === tab.href;

    return (
      <li className="nav-item">
        <Link
          href={tab.href ?? "#"}
          className={`nav-btn ${isCurrentRoute ? "active" : ""}`}
        >
          {tab.title}
        </Link>
      </li>
    );
  }

  return (
    <li
      className="nav-item"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Button
        variant="ghost"
        className={`nav-btn ${isActive ? "active" : ""}`}
        aria-haspopup="true"
        aria-expanded={isActive}
      >
        {tab.title}
        <span className="chevron-arrow"></span>
      </Button>

      {/* Content-Driven Dropdown Panel */}
      <div className={`mega-dropdown ${isActive ? "is-visible" : ""}`}>
        <div className="mega-dropdown-inner">
          {tab.dropdown?.map((subCat) => (
            <div key={subCat.category} className="dropdown-column">
              <h4 className="column-heading">{subCat.category}</h4>
              <ul className="column-links">
                {subCat.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="dropdown-link-item">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </li>
  );
});

NavItem.displayName = "NavItem";

const NavbarDesktop = () => {
  const activeDropdown = useNavigationState("activeDropdown");
  const { setActiveDropdown } = useNavigationActions();

  return (
    <nav className="desktop-nav">
      <ul className="nav-links-list">
        {navData.map((tab: NavTab) => (
          <NavItem
            key={tab.id}
            tab={tab}
            isActive={activeDropdown === tab.id}
            onSelect={setActiveDropdown}
          />
        ))}
      </ul>
    </nav>
  );
};

export default NavbarDesktop;
