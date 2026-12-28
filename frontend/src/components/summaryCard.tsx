import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface SummaryCardProps {
  title: string
  value: string
  icon: React.ElementType
  iconColor?: string
  variant?: "default" | "secondary"
  valueColor?: string
}

export function SummaryCard({ title, value, icon: Icon, iconColor, variant = "default", valueColor }: SummaryCardProps) {
  if (variant === "secondary") {
    return (
      <Card className="flex flex-row items-start gap-4 rounded-xl p-6">
        <div className="flex h-8 w-8 items-center justify-center">
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>

        <div className="flex flex-col justify-center gap-2">
          <p className="text-[28px] font-bold leading-8 text-gray-800">
            {title}
          </p>

          <p className="text-xs font-medium uppercase tracking-[0.6px] text-gray-500">
            {value}
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="h-29.5 rounded-xl gap-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <Icon className={`h-5 w-5 ${iconColor}`} />
            {title.toUpperCase()}
        </CardTitle>
        </CardHeader>
        <CardContent>
            <p className={`text-[28px] font-bold text-gray-800 ${valueColor}`}>{value}</p>
        </CardContent>
      </Card>
  )
}