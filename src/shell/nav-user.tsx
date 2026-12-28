"use client";

import { ChevronsUpDown, ExternalLink, LogOut, UserCog } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu.js";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "../ui/sidebar.js";
import * as React from "react";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { useLogout } from "./logout-button.js";

function getInitials(name?: string | null | undefined, email?: string | null | undefined) {
  const base = (name?.trim() || email?.trim() || "").trim();
  if (!base) {
    return "?";
  }

  const parts = base.split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = (parts.length > 1 ? parts[parts.length - 1]?.[0] : parts[0]?.[1]) ?? "";

  return (first + last).toUpperCase();
}

const failedAvatars = new Set<string>();

export type SessionUser = { name: string; email: string; image?: string | null };

/**
 * The user at the bottom of the sidebar, with a menu: *Mitt FGV-konto*, the application's own entries (`children`, such
 * as a `DropdownMenuItem` to the user's profile) above it, and logging out. `loading` shows a placeholder while the
 * application does not know the user yet.
 */
export function NavUser({
  accountUrl,
  user,
  loading = false,
  children,
}: {
  accountUrl: string;
  user: SessionUser | null | undefined;
  loading?: boolean;
  children?: React.ReactNode;
}) {
  const { isMobile } = useSidebar();
  const t = useTranslations("FgvUi");
  const logout = useLogout();

  const initials = useMemo(() => getInitials(user?.name, user?.email), [user?.name, user?.email]);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const avatarSrc = !avatarFailed && user?.image && !failedAvatars.has(user.image) ? user.image : undefined;

  const handleAvatarStatus = (status: string) => {
    if (status === "error" && avatarSrc) {
      failedAvatars.add(avatarSrc);
      setAvatarFailed(true);
    }
  };

  if (loading) {
    return (
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            size="lg"
            disabled
            className="cursor-default hover:bg-transparent!"
          >
            <div className="bg-sidebar-accent-foreground/10 h-8 w-8 animate-pulse rounded-lg" />
            <div className="grid flex-1 gap-1">
              <div className="bg-sidebar-accent-foreground/10 h-3 w-24 animate-pulse rounded" />
              <div className="bg-sidebar-accent-foreground/10 h-2 w-32 animate-pulse rounded" />
            </div>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    );
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                className="data-popup-open:bg-sidebar-accent data-popup-open:text-sidebar-accent-foreground"
              />
            }
          >
            <Avatar className="h-8 w-8 rounded-lg">
              <AvatarImage
                src={avatarSrc}
                alt={user?.name ?? ""}
                onLoadingStatusChange={handleAvatarStatus}
              />
              <AvatarFallback className="rounded-lg">{initials}</AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{user?.name}</span>
              <span className="truncate text-xs">{user?.email}</span>
            </div>
            <ChevronsUpDown className="ml-auto size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--anchor-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage
                      src={avatarSrc}
                      alt={user?.name ?? ""}
                      onLoadingStatusChange={handleAvatarStatus}
                    />
                    <AvatarFallback className="rounded-lg">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{user?.name}</span>
                    <span className="truncate text-xs">{user?.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {children}
              <DropdownMenuItem>
                <a
                  href={accountUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center gap-2"
                >
                  <UserCog className="size-4" />
                  <span className="flex-1">{t("myFgvAccount")}</span>
                  <ExternalLink className="ml-auto size-3 opacity-50" />
                </a>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="flex items-center gap-2"
              onClick={logout}
            >
              <LogOut className="h-4 w-4" />
              <span className="whitespace-nowrap">{t("logout")}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
