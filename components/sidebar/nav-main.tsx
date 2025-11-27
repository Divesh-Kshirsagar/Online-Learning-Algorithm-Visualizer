"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronRight, PlusCircleIcon } from "lucide-react";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { LoadingOverlay } from "@/components/ui/loading-overlay";
import { type NavGroup, type NavMainItem } from "@/navigation/sidebar-items";

interface NavMainProps {
  items: NavGroup[];
}

const IsComingSoon = () => (
  <span className="ml-auto rounded-md bg-gray-200 px-2 py-1 text-xs dark:text-gray-800">Soon</span>
);

export function NavMain({ items }: NavMainProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { isMobile } = useSidebar();
  const [isPending, startTransition] = useTransition();
  const [loadingMessage, setLoadingMessage] = useState("");

  const handleNavigation = (url: string, title: string) => {
    if (pathname === url) return; // Already on this page
    
    setLoadingMessage(`Loading ${title}...`);
    startTransition(() => {
      router.push(url);
    });
  };

  return (
    <>
      <LoadingOverlay isLoading={isPending} message={loadingMessage} />
      {items.map((group) => (
        <SidebarGroup key={group.id}>
          {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>
              {group.items.map((item) => {
                const isActive = pathname === item.url || pathname?.startsWith(item.url + "/");

                return (
                  <Collapsible key={item.title} asChild defaultOpen={isActive}>
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton 
                          tooltip={item.title} 
                          isActive={isActive}
                          onClick={(e) => {
                            if (!item.items || item.items.length === 0) {
                              e.preventDefault();
                              handleNavigation(item.url, item.title);
                            }
                          }}
                        >
                          {item.icon && <item.icon />}
                          <span>{item.title}</span>
                          {item.isComingSoon && <IsComingSoon />}
                          {item.items && item.items.length > 0 && (
                            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                          )}
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      {item.items && item.items.length > 0 && (
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.items.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton
                                  asChild={false}
                                  isActive={pathname === subItem.url}
                                  onClick={() => handleNavigation(subItem.url, subItem.title)}
                                >
                                  <span>{subItem.title}</span>
                                  {subItem.isComingSoon && <IsComingSoon />}
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      )}
                    </SidebarMenuItem>
                  </Collapsible>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
}
