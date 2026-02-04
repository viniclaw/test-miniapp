import React from "react";
import { useMiniapp } from "~~/components/MiniappProvider";

/**
 * Site footer
 */
export const Footer = () => {
  const { openProfile } = useMiniapp();

  return (
    <footer className="py-4 px-4 text-center text-sm text-base-content/60">
      <p>
        Made with CyberLove by{" "}
        <a
          href="https://farcaster.xyz/viniapp"
          onClick={e => {
            e.preventDefault();
            openProfile?.({ fid: 1550157 });
          }}
          className="link"
        >
          @viniapp
        </a>
      </p>
    </footer>
  );
};
