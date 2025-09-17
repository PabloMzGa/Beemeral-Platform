"use client";

import React from "react";
import NavBarLinks from "./NavBarLinks";
import { Grid } from "@mantine/core";
import { usePathname } from "next/navigation";
export default function NavBar() {
  /* Lógicas */

  const pathname = usePathname();

  return (
    // Aqu mel HTML
    <>
      {pathname != "/email_login_success" && pathname != "/google_sigin" ? (
        <nav id="Barra" className="navbar">
          <div style={{ display: "flex" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 2fr",
                width: "100%",
              }}
            >
              <div>
                <img
                  src="logo.webp"
                  style={{ width: "125px", paddingTop: "7px" }}
                />
              </div>

              <div>
                <NavBarLinks />
              </div>
            </div>
          </div>
        </nav>
      ) : null}
    </>
  );
}
