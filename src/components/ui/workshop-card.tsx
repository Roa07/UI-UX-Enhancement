import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { Badge } from "./badge";
import { Button } from "./button";
import { Calendar, MapPin, User, Clock } from "lucide-react";

export type WorkshopStatus = "pending" | "confirmed" | "rejected" | "completed";

interface WorkshopCardProps {
  id: string;
  title: string;
  instructor: string;
  coordinator: string;
  date: string;
  time: string;
  location: string;
  status: WorkshopStatus;
  description?: string;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
  onPostpone?: (id: string) => void;
  userRole?: "instructor" | "coordinator";
}

const statusColors: Record<WorkshopStatus, string> = {
  pending: "bg-workshop-pending text-white",
  confirmed: "bg-workshop-confirmed text-white", 
  rejected: "bg-workshop-rejected text-white",
  completed: "bg-muted text-muted-foreground"
};

export const WorkshopCard = ({
  id,
  title,
  instructor,
  coordinator,
  date,
  time,
  location,
  status,
  description,
  onAccept,
  onReject,
  onPostpone,
  userRole = "instructor"
}: WorkshopCardProps) => {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{title}</CardTitle>
          <Badge className={statusColors[status]}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center text-sm text-muted-foreground">
            <User className="w-4 h-4 mr-2" />
            <span>Instructor: {instructor}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <User className="w-4 h-4 mr-2" />
            <span>Coordinator: {coordinator}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 mr-2" />
            <span>{date}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="w-4 h-4 mr-2" />
            <span>{time}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2" />
            <span>{location}</span>
          </div>
          {description && (
            <p className="text-sm text-muted-foreground mt-3">{description}</p>
          )}
        </div>

        {userRole === "instructor" && status === "pending" && (
          <div className="flex gap-2 mt-4">
            {onAccept && (
              <Button 
                variant="default" 
                size="sm"
                onClick={() => onAccept(id)}
              >
                Accept
              </Button>
            )}
            {onReject && (
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => onReject(id)}
              >
                Reject
              </Button>
            )}
            {onPostpone && (
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onPostpone(id)}
              >
                Postpone
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};