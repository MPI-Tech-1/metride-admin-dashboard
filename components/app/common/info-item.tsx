interface InfoItemProps {
  label: string
  value: React.ReactNode
  icon?: React.ReactNode
}

/** A labelled value, such as a phone number on a profile. */
export function InfoItem({ label, value, icon }: InfoItemProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="text-sm font-medium break-words">{value}</div>
    </div>
  )
}
