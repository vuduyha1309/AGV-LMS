"use client"

import { DashboardLoading } from "@/app/components/shared/loading/DashboardLoading"
import { Button } from "@/app/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/app/components/ui/form"
import { Input } from "@/app/components/ui/input"
import { useSecuritySettings } from "@/app/hooks/settings"
import { SETTINGS_LABELS } from "@/lib/constants"
import { Shield } from "lucide-react"

// eslint-disable-next-line max-lines-per-function
export function SecurityTab() {
  const { form, isSubmitting, onSubmit } = useSecuritySettings()
  if (isSubmitting) {
    return <DashboardLoading />
  }

  return (
    <Form {...form}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
      >
        <Card className="flex flex-col rounded-2xl py-6 gap-6">
          {/* Header */}
          <CardHeader className="gap-2 px-6">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Shield className="h-5 w-5 text-completed" />
              {SETTINGS_LABELS.SECURITY.TITLE}
            </CardTitle>
            <CardDescription>{SETTINGS_LABELS.SECURITY.DESCRIPTION}</CardDescription>
          </CardHeader>

          {/* Content */}
          <CardContent className="space-y-6 px-6">
            {/* Current password */}
            <FormField
              control={form.control}
              name="currentPassword"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase text-muted-foreground tracking-wider">
                    {SETTINGS_LABELS.SECURITY.CURRENT_PASSWORD}
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      placeholder={SETTINGS_LABELS.SECURITY.PASSWORD_PLACEHOLDER}
                      className={`h-11 ${fieldState.error ? "border-destructive" : ""}`}
                    />
                  </FormControl>
                  {fieldState.error && (
                    <p className="text-sm text-destructive">{fieldState.error.message}</p>
                  )}
                </FormItem>
              )}
            />

            {/* New password fields */}
            <div className="grid gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="newPassword"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-bold uppercase text-muted-foreground tracking-wider">
                      {SETTINGS_LABELS.SECURITY.NEW_PASSWORD}
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="password"
                        placeholder={SETTINGS_LABELS.SECURITY.PASSWORD_PLACEHOLDER}
                        className={`h-11 ${fieldState.error ? "border-destructive" : ""}`}
                      />
                    </FormControl>
                    {fieldState.error && (
                      <p className="text-sm text-destructive">{fieldState.error.message}</p>
                    )}
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field, fieldState }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-bold uppercase text-muted-foreground tracking-wider">
                      {SETTINGS_LABELS.SECURITY.CONFIRM_PASSWORD}
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="password"
                        placeholder={SETTINGS_LABELS.SECURITY.PASSWORD_PLACEHOLDER}
                        className={`h-11 ${fieldState.error ? "border-destructive" : ""}`}
                      />
                    </FormControl>
                    {fieldState.error && (
                      <p className="text-sm text-destructive">{fieldState.error.message}</p>
                    )}
                  </FormItem>
                )}
              />
            </div>

            {/* 2FA Banner */}
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between p-4 bg-warning/10 rounded-xl border border-warning/20">
                <div className="flex gap-3">
                  <Shield className="h-5 w-5 text-warning shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-warning">
                      {SETTINGS_LABELS.SECURITY.TWO_FACTOR.TITLE}
                    </p>
                    <p className="text-xs text-warning/80">
                      {SETTINGS_LABELS.SECURITY.TWO_FACTOR.DESCRIPTION}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="bg-background border-warning/30 text-warning hover:bg-warning/10"
                >
                  {SETTINGS_LABELS.SECURITY.TWO_FACTOR.ENABLE}
                </Button>
              </div>
            </div>
          </CardContent>

          {/* Footer */}
          <CardFooter className="flex justify-end p-6 border-t bg-muted/30">
            <Button type="submit" disabled={isSubmitting} className="font-bold">
              {isSubmitting
                ? SETTINGS_LABELS.SECURITY.SAVING
                : SETTINGS_LABELS.SECURITY.SAVE_BUTTON}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  )
}
