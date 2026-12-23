"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconBell, IconSettings } from "@NamelessLiberty/hephaestus"
import { AppNotificationsSettings, type AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

function LynxGeneralSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lynx Settings</CardTitle>
        <CardDescription>Configure preferences for Lynx.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        No Lynx-specific settings configured yet.
      </CardContent>
    </Card>
  )
}

function LynxNotificationsSettings() {
  return <AppNotificationsSettings appId="lynx" appName="Lynx" />
}

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: LynxGeneralSettings,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: <IconBell className="size-4" />,
    component: LynxNotificationsSettings,
  },
]

export default settingsTabs
