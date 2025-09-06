'use client';

import { useState } from 'react';
import type { Incident } from '@/lib/types';
import { mockIncidents } from '@/lib/mock-data';
import IncidentList from './components/incident-list';
import IncidentDetails from './components/incident-details';
import IncidentMap from './components/incident-map';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';

export default function AdminPage() {
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(mockIncidents[0]);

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
                    <IncidentMap selectedIncident={selectedIncident} incidents={mockIncidents} />
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={40} minSize={30}>
                    <IncidentList
                      incidents={mockIncidents}
                      selectedIncident={selectedIncident}
                      onSelectIncident={setSelectedIncident}
                    />
                </ResizablePanel>
              </ResizablePanelGroup>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={35} minSize={30}>
              <IncidentDetails incident={selectedIncident} />
          </ResizablePanel>
        </ResizablePanelGroup>
    </main>
  );
}
