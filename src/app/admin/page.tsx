'use client';

import { useState } from 'react';
import type { Incident } from '@/lib/types';
import { mockIncidents } from '@/lib/mock-data';
import IncidentList from './components/incident-list';
import IncidentDetails from './components/incident-details';
import IncidentMap from './components/incident-map';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';

export default function AdminPage() {
  const [incidents, setIncidents] = useState<Incident[]>(mockIncidents);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(incidents[0] || null);
  
  const handleDispatch = (incidentId: string) => {
    setIncidents(prevIncidents =>
      prevIncidents.map(inc =>
        inc.id === incidentId ? { ...inc, status: 'dispatched' } : inc
      )
    );
    setSelectedIncident(prev => prev && prev.id === incidentId ? { ...prev, status: 'dispatched' } : prev);
  };

  return (
    <main className="flex-1 flex flex-col h-[calc(100vh-4rem)]">
        <ResizablePanelGroup direction="horizontal" className="flex-1">
          <ResizablePanel defaultSize={65} minSize={40}>
            <div className="flex flex-col h-full">
              <div className="p-4 border-b">
                <h1 className="text-2xl font-bold tracking-tight">Command Center</h1>
                <p className="text-muted-foreground">Live incident monitoring and response dashboard.</p>
              </div>
              <ResizablePanelGroup direction="vertical">
                <ResizablePanel defaultSize={60} minSize={30}>
                    <IncidentMap selectedIncident={selectedIncident} incidents={incidents} />
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={40} minSize={30}>
                    <IncidentList
                      incidents={incidents}
                      selectedIncident={selectedIncident}
                      onSelectIncident={setSelectedIncident}
                    />
                </ResizablePanel>
              </ResizablePanelGroup>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={35} minSize={30}>
              <IncidentDetails incident={selectedIncident} onDispatch={handleDispatch} />
          </ResizablePanel>
        </ResizablePanelGroup>
    </main>
  );
}
