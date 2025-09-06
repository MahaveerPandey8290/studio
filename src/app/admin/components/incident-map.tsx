import Image from 'next/image';
import type { Incident } from '@/lib/types';
import { cn } from '@/lib/utils';
import { MapPin } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";


type IncidentMapProps = {
  incidents: Incident[];
  selectedIncident: Incident | null;
};

// These are mock positions for the map. In a real app, you'd use lat/lon.
const positionMap: { [key: string]: { top: string; left: string } } = {
  'inc-001': { top: '55%', left: '30%' },
  'inc-002': { top: '30%', left: '60%' },
  'inc-003': { top: '45%', left: '80%' },
  'inc-004': { top: '75%', left: '45%' },
};

const typeColors: { [key in Incident['type']]: string } = {
  medical: 'text-blue-500',
  fire: 'text-red-500',
  police: 'text-yellow-500',
  other: 'text-gray-500',
};

export default function IncidentMap({ incidents, selectedIncident }: IncidentMapProps) {
  return (
    <div className="relative w-full h-full bg-background overflow-hidden">
      <Image
        src="https://picsum.photos/1600/1200"
        alt="Event Map"
        fill
        className="object-cover opacity-50"
        data-ai-hint="event map"
      />
      <TooltipProvider>
        {incidents.map((incident) => (
          <Tooltip key={incident.id}>
            <TooltipTrigger asChild>
              <div
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={positionMap[incident.id]}
              >
                <MapPin
                  className={cn(
                    'w-8 h-8 transition-all duration-300',
                    typeColors[incident.type],
                    selectedIncident?.id === incident.id
                      ? 'scale-150 drop-shadow-lg'
                      : 'scale-100'
                  )}
                  strokeWidth={2}
                />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-semibold capitalize">{incident.type} Incident</p>
              <p className="text-sm text-muted-foreground">{incident.location.address}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
    </div>
  );
}
