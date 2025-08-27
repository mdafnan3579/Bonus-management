"use client"

import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast
            key={id}
            {...props}
            className="bg-gradient-to-r from-purple-500 via-purple-600 to-violet-500
                       backdrop-blur-xl border border-white shadow-xl
                       rounded-2xl p-5 text-white flex items-start justify-between space-x-3
                       animate-in slide-in-from-top-5 fade-in-50
                       data-[state=closed]:animate-out data-[state=closed]:fade-out-50 data-[state=closed]:slide-out-to-right-5"
          >
            <div className="flex-1">
              {title && (
                <ToastTitle className="font-bold text-white drop-shadow">
                  {title}
                </ToastTitle>
              )}
              {description && (
                <ToastDescription className="text-white/90 font-medium text-sm">
                  {description}
                </ToastDescription>
              )}
            </div>
            {action}
            <ToastClose className="text-white/80 hover:text-white transition font-semibold" />
          </Toast>
        )
      })}
      <ToastViewport className="fixed top-6 right-6 flex flex-col gap-4 w-[340px] z-[9999]" />
    </ToastProvider>
  )
}
