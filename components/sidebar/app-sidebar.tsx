"use client";

import * as React from "react";
import Link from "next/link";
import { Network } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NavMain } from "@/components/sidebar/nav-main";
import { NavUser } from "@/components/sidebar/nav-user";
import { sidebarItems } from "@/navigation/sidebar-items";
import { APP_CONFIG } from "@/config/app-config";
import { Logo } from "@/components/logo";

export function AppSidebar({
  user,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  user?: {
    name: string;
    email: string;
    avatar?: string;
  };
}) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <Link 
          href="/dashboard" 
          className="flex items-center gap-3 px-2 py-1 transition-opacity hover:opacity-80"
        >
          <Logo
            width={32}
            height={32}
            className="size-8"
          />
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">{APP_CONFIG.name}</span>
            <span className="truncate text-xs">{APP_CONFIG.description}</span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={sidebarItems} />
      </SidebarContent>
      <SidebarFooter>
        {user && <NavUser user={user} />}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
