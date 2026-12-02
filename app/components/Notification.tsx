"use client"

import { useNotification } from "./NotificationContext"

export default function Notification() {
  const { message, type } = useNotification()

  if (!message) return null

  const colorClasses =
    type === "success"
      ? "bg-green-600 text-white"
      : "bg-red-600 text-white"

  return (
    <div
      data-testid="notification"
      className={`max-w-3xl mx-auto mt-4 px-4 py-3 rounded shadow ${colorClasses}`}
    >
      {message}
    </div>
  )
}
