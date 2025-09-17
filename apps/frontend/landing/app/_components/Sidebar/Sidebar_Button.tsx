"use client";

import { Button } from "@mantine/core";
import React from "react";

export default function SidebarButton({
  onClick,
  text = "",
  icon = null,
  iconWidth = "",
  type = "button",
  disabled = false,
}: {
  onClick: () => void;
  text?: string;
  icon?: React.ReactNode;
  iconWidth?: string;
  type?: "button" | "submit" | "reset" | undefined;
  disabled?: boolean;
}) {
  return (
    <Button
      fullWidth
      variant="outline"
      leftSection={icon}
      onClick={onClick}
      color="rgba(255, 255, 255, 1)"
      size="md"
      type={type}
      disabled={disabled}
    >
      <p style={{ fontWeight: "bold", fontSize: "16px" }}>{text}</p>
    </Button>
  );
}
