import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";

export const MdxComponents = {
  Image,
  a: ({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) => {
    const isExternal = href.startsWith("http");

    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  },
};
