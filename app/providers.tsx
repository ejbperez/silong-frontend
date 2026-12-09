"use client";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import { theme } from "@/theme/theme";
import { AuthProvider } from "@/features/auth/AuthProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return <MantineProvider theme={theme}><Notifications position="bottom-right" /><AuthProvider>{children}</AuthProvider></MantineProvider>;
}
