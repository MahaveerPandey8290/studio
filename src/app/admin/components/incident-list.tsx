
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Incident } from '@/lib/types';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { Flame, HeartPulse, Shield, AlertTriangle, Siren } from 'lucide-react';
import { Timestamp } from 'firebase/firestore';

type IncidentListProps = {
  incidents: Incident[];
  selectedIncident: Incident | null;
  onSelectIncident: (incident: Incident) => void;
};

const typeInfo = {
  medical: { icon: HeartPulse, color: 'text-blue-500', bgColor: 'bg-blue-500/10' },
  fire: { icon: Flame, color: 'text-red-500', bgColor: 'bg-red-500/10' },
  police: { icon: Shield, color: 'text-yellow-500', bgColor: 'bg-yellow-500/10' },
  other: { icon: AlertTriangle, color: 'text-gray-500', bgColor: 'bg-gray-500/10' },
};

const statusStyles: { [key in Incident['status']]: string } = {
  new: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
  dispatched: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
  'in-progress': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
  resolved: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
};

export default function IncidentList({ incidents, selectedIncident, onSelectIncident }: IncidentListProps) {
  
  const getTimestamp = (timestamp: Date | Timestamp) => {
    if (timestamp instanceof Timestamp) {
      return timestamp.toDate();
    }
    return timestamp;
  }

  return (
    <div className="h-full flex flex-col bg-background">
      <CardHeader className="pt-4 pb-2 border-b">
        <CardTitle className="text-lg flex items-center gap-2">
            <Siren className="h-5 w-5"/>
            <span>Active Incidents ({incidents.length})</span>
        </CardTitle>
        <CardDescription>Click an incident to view details.</CardDescription>
      </CardHeader>
      <ScrollArea className="flex-1">
          <div className="p-2 space-y-2">
            {incidents.map((incident) => {
              const Icon = typeInfo[incident.type].icon;
              return (
                <button
                  key={incident.id}
                  onClick={() => onSelectIncident(incident)}
                  className={cn(
                    'block w-full text-left p-3 rounded-lg border transition-colors',
                    selectedIncident?.id === incident.id
                      ? 'bg-primary/10 border-primary'
                      : 'bg-card hover:bg-muted/50'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className={cn('p-2 rounded-full', typeInfo[incident.type].bgColor)}>
                      <Icon className={cn('w-5 h-5', typeInfo[incident.type].color)} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <p className="font-semibold capitalize">{incident.type} Incident</p>
                        <p className="text-xs text-muted-foreground">
                          {formatDistanceToNow(getTimestamp(incident.timestamp), { addSuffix: true })}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{incident.description}</p>
                      <div className="mt-2 flex justify-between items-center">
                        <p className="text-xs text-muted-foreground">{incident.location.address}</p>
                         <Badge variant="outline" className={cn('capitalize text-xs font-medium', statusStyles[incident.status])}>
                          {incident.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollArea>
    </div>
  );
}
