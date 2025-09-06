
'use client';

import { useEffect, useState } from 'react';
import type { Incident } from '@/lib/types';
import IncidentList from './components/incident-list';
import IncidentDetails from './components/incident-details';
import IncidentMap from './components/incident-map';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { collection, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { mockIncidents } from '@/lib/mock-data';

export default function AdminPage() {
  const [incidents, setIncidents] = useState<Incident[]>(mockIncidents);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // For prototype purposes, we are using mock data.
    // The Firestore listener is commented out but can be re-enabled.
    /*
    const unsubscribe = onSnapshot(collection(db, 'incidents'), (snapshot) => {
      const incidentsData = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          timestamp: data.timestamp.toDate(),
        } as Incident;
      });
      const sortedIncidents = incidentsData.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
      setIncidents(sortedIncidents);

      if (!selectedIncident && sortedIncidents.length > 0) {
        setSelectedIncident(sortedIncidents[0]);
      } else if (selectedIncident) {
        // update selected incident with latest data
        const updatedSelected = sortedIncidents.find(inc => inc.id === selectedIncident.id);
        setSelectedIncident(updatedSelected || null);
      }
    });

    return () => unsubscribe();
    */

    if (!selectedIncident && incidents.length > 0) {
      const sortedIncidents = [...incidents].sort((a, b) => (b.timestamp as Date).getTime() - (a.timestamp as Date).getTime());
      setIncidents(sortedIncidents);
      setSelectedIncident(sortedIncidents[0]);
    }

  }, [selectedIncident, incidents]);

  const handleDispatch = async (incidentId: string) => {
    // This function will now update the state for the prototype
    setIncidents(prevIncidents => 
      prevIncidents.map(inc => 
        inc.id === incidentId ? { ...inc, status: 'dispatched' } : inc
      )
    );
    setSelectedIncident(prev => prev && prev.id === incidentId ? { ...prev, status: 'dispatched' } : prev);
    
    toast({
      title: 'Dispatched!',
      description: `A team has been dispatched to incident ${incidentId}.`,
    });

    // The Firestore update logic is commented out but can be re-enabled
    /*
    const incidentRef = doc(db, 'incidents', incidentId);
    try {
      await updateDoc(incidentRef, {
        status: 'dispatched',
      });
      toast({
        title: 'Dispatched!',
        description: `A team has been dispatched to incident ${incidentId}.`,
      });
    } catch (error) {
      console.error('Error dispatching incident: ', error);
      toast({
        variant: 'destructive',
        title: 'Dispatch Failed',
        description: 'Could not update the incident status.',
      });
    }
    */
  };
  
  const handleSelectIncident = (incident: Incident) => {
    setSelectedIncident(incident);
  };

  return (
    <main className="flex-1 flex flex-col h-[calc(100vh-4rem)]">
      <div className="p-4 border-b bg-background">
        <h1 className="text-2xl font-bold tracking-tight">Command Center</h1>
        <p className="text-muted-foreground">Live incident monitoring and response dashboard.</p>
      </div>
      <ResizablePanelGroup direction="horizontal" className="flex-1 bg-muted/40">
        <ResizablePanel defaultSize={25} minSize={20} maxSize={40}>
          <IncidentList
            incidents={incidents}
            selectedIncident={selectedIncident}
            onSelectIncident={handleSelectIncident}
          />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={45} minSize={30}>
          <IncidentMap selectedIncident={selectedIncident} incidents={incidents} />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={30} minSize={25} maxSize={45}>
            <IncidentDetails incident={selectedIncident} onDispatch={handleDispatch} />
        </ResizablePanel>
      </ResizablePanelGroup>
    </main>
  );
}
