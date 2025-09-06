
import { ReportIncidentForm } from './components/report-incident-form';
import { MyReports } from './components/my-reports';
import Chatbot from './components/chatbot';

export default function DashboardPage() {
  return (
    <div className="container mx-auto grid flex-1 auto-rows-max gap-4 md:gap-8">
      <div className="grid gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Report a new incident or view the status of your past reports.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <ReportIncidentForm />
        </div>
        <div className="lg:col-span-3">
          <MyReports />
        </div>
      </div>
      <div className="fixed bottom-4 right-4">
        <Chatbot />
      </div>
    </div>
  );
}
