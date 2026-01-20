"use client"

import { ProfileTab } from "@/app/(dashboard)/components/settings/ProfileTab"
import { SecurityTab } from "@/app/(dashboard)/components/settings/SecurityTab"
import { StudentNotificationsTab } from "@/app/(dashboard)/components/settings/StudentNotificationsTab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs"
import { SETTINGS_LABELS } from "@/lib/constants"
import { Bell, Lock, User } from "lucide-react"

export default function StudentSettingsPage() {
  return (
    <div className="space-y-8 px-4 lg:px-6">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{SETTINGS_LABELS.PAGE_TITLE}</h2>
        <p className="text-muted-foreground mt-1">{SETTINGS_LABELS.PAGE_DESCRIPTION}</p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="profile" className="gap-2 flex flex-col space-y-6">
        <TabsList className="h-9 bg-background border p-1 rounded-2xl shadow-sm w-fit">
          <TabsTrigger value="profile" className="rounded-xl px-6 gap-2">
            <User className="h-4 w-4" />
            {SETTINGS_LABELS.TABS.PROFILE}
          </TabsTrigger>
          <TabsTrigger value="security" className="rounded-xl px-6 gap-2">
            <Lock className="h-4 w-4" />
            {SETTINGS_LABELS.TABS.SECURITY}
          </TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-xl px-6 gap-2">
            <Bell className="h-4 w-4" />
            {SETTINGS_LABELS.TABS.NOTIFICATIONS}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="animate-in fade-in duration-300">
          <ProfileTab />
        </TabsContent>

        <TabsContent value="security" className="animate-in fade-in duration-300">
          <SecurityTab />
        </TabsContent>

        <TabsContent value="notifications" className="animate-in fade-in duration-300">
          <StudentNotificationsTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}
