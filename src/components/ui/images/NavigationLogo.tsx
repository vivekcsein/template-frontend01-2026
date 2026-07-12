import Link from "next/link";
import { memo } from "react";
import type { ImageProps } from "../../../types/app";
import ImageComponent from "./ImageComponent";

interface NavigationImageProps {
  image: ImageProps | string;
  title?: string;
}

const NavigationLogo = ({ image, title }: NavigationImageProps) => {
  const isTextLogo = typeof image === "string";

  const logoTitle = isTextLogo ? image : title;

  const href = isTextLogo ? "/" : (image.href ?? "/");

  return (
    <div className="flex items-center space-x-2 logo-wrapper">
      <Link className="logo-link" href={href}>
        {!isTextLogo && (
          <ImageComponent
            {...image}
            id={
              image.id ??
              `nav-image-logo-${image.alt.toLowerCase().replace(/\s+/g, "-")}`
            }
          />
        )}

        {logoTitle && <h3>{logoTitle}</h3>}
      </Link>
    </div>
  );
};

NavigationLogo.displayName = "NavigationLogo";

export default memo(NavigationLogo);
