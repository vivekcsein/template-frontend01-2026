export type NavDropdownItem = {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  external?: boolean;
  disabled?: boolean;
};

export type NavDropdownColumn = {
  category: string;
  items: NavDropdownItem[];
};

export type NavTab = {
  id: string;
  title: string;
  href?: string;
  dropdown?: NavDropdownColumn[];
};

export type NavigationState = {
  activeDropdown: string | null;
  activeMobileCategory: string | null;
  mobileMenuOpen: boolean;
};

export type NavigationKey = keyof NavigationState;
