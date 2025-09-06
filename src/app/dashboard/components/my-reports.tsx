import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockReports } from '@/lib/mock-data';
import type { Report } from '@/lib/types';

const statusStyles: { [key in Report['status']]: string } = {
  submitted: 'bg-blue-500/20 text-blue-700 dark:text-blue-400',
  reviewed: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400',
  'action-taken': 'bg-green-500/20 text-green-700 dark:text-green-400',
  dismissed: 'bg-gray-500/20 text-gray-700 dark:text-gray-400',
};

export function MyReports() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Submitted Reports</CardTitle>
        <CardDescription>Here is a list of your recent reports and their status.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[380px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <div className="font-medium truncate max-w-[150px]">{report.textReport}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusStyles[report.status]}>
                      {report.status.replace('-', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {report.timestamp.toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
