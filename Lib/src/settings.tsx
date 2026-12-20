"use client"

import * as React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, IconSettings } from "@NamelessLiberty/hephaestus"
import type { AppSettingsTab } from "@NamelessLiberty/eleuthia-lib/react"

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

export const settingsTabs: AppSettingsTab[] = [
  {
    id: "general",
    label: "General",
    icon: <IconSettings className="size-4" />,
    component: LynxGeneralSettings,
  },
]

export default settingsTabs
