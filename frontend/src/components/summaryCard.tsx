import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface SummaryCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  iconColor?: string;
}

export function SummaryCard({ title, value, icon: Icon, iconColor }: SummaryCardProps) {
  return (
    <Card className="h-29.5 rounded-xl gap-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <Icon className={`h-5 w-5 ${iconColor}`} />
            {title.toUpperCase()}
        </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-[28px] font-bold">{value}</p>
        </CardContent>
      </Card>
  )
}