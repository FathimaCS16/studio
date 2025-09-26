"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Pill, Heart, FileText, Home, PanelLeft, LayoutDashboard } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Button } from "../ui/button"

const menuItems = [
  {
    href: "/dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    href: "/dashboard/pills",
    icon: Pill,
    label: "Pills Reminder",
  },
  {
    href: "/relationship-dairy",
    icon: Heart,
    label: "Relationship Diary",
  },
  {
    href: "/medical-report",
    icon: FileText,
    label: "Medical Report",
  },
]

export function MainSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 p-2">
            <Button variant="ghost" size="icon" className="md:hidden" asChild>
                <SidebarTrigger>
                    <PanelLeft />
                </SidebarTrigger>
            </Button>
          <Pill className="text-primary" size={28} />
          <h1 className="text-xl font-bold font-headline truncate">PillPal</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                  className="justify-start"
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  )
}
