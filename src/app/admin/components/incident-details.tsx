
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Incident } from '@/lib/types';
import { format } from 'date-fns';
import { AlertTriangle, Bot, Calendar, MapPin, Send, Siren, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Timestamp } from 'firebase/firestore';

type IncidentDetailsProps = {
  incident: Incident | null;
  onDispatch: (incidentId: string) => void;
};

export default function IncidentDetails({ incident, onDispatch }: IncidentDetailsProps) {
  const { toast } = useToast();

  if (!incident) {
    return (
      <div className="flex h-full items-center justify-center bg-background">
        <div className="text-center">
          <Siren className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-medium text-foreground">No Incident Selected</h3>
          <p className="mt-1 text-sm text-muted-foreground">Select an incident from the list to view details.</p>
        </div>
      </div>
    );
  }

  const handleDispatch = () => {
    onDispatch(incident.id);
  };
  
  const getTimestamp = () => {
    if (incident.timestamp instanceof Timestamp) {
      return incident.timestamp.toDate();
    }
    return incident.timestamp as Date;
  }

  return (
    <div className="h-full flex flex-col bg-background">
       <CardHeader className="pt-4 pb-2 border-b">
        <CardTitle className="capitalize text-xl">{incident.type} Incident</CardTitle>
        <CardDescription>ID: {incident.id}</CardDescription>
      </CardHeader>
      <ScrollArea className="flex-1">
      <div className="p-4">
        {incident.mediaUrl && (
          <Card>
            <CardContent className="p-2">
              <div className="aspect-video overflow-hidden rounded-md border">
                <Image
                  src={incident.mediaUrl[0]}
                  alt="Incident Media"
                  width={600}
                  height={400}
                  className="object-cover w-full h-full"
                  data-ai-hint="incident scene"
                />
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="text-lg">Incident Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <p>{incident.description}</p>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{incident.location.address}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{format(getTimestamp(), 'MMM d, yyyy, h:mm a')}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="h-4 w-4" />
              <span>Reported by: {incident.reportedBy}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bot className="h-5 w-5 text-primary" />
              <span>AI Analysis</span>
            </CardTitle>
            <CardDescription>Powered by Gemini</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Summary</h4>
              <p className="text-sm text-muted-foreground bg-secondary/50 p-3 rounded-md">
                {incident.aiSummary || 'No AI summary available.'}
              </p>
            </div>
            {incident.aiAnomalies && incident.aiAnomalies.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <span>Detected Anomalies</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {incident.aiAnomalies.map((anomaly, index) => (
                    <Badge key={index} variant="destructive">
                      {anomaly}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        
        <div className="mt-6">
          <Button
            size="lg"
            className="w-full"
            disabled={incident.status === 'dispatched' || incident.status === 'resolved'}
            onClick={handleDispatch}
          >
            <Send className="mr-2 h-5 w-5" />
            Dispatch {incident.type === 'other' ? 'Team' : incident.type.charAt(0).toUpperCase() + incident.type.slice(1)}
          </Button>
        </div>
      </div>
    </ScrollArea>
    </div>
  );
}
