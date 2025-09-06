'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { FileUp, Send } from 'lucide-react';
// import { classifyIncidentType } from '@/ai/flows/classify-incident-type';

const formSchema = z.object({
  description: z.string().min(10, {
    message: 'Description must be at least 10 characters.',
  }),
  image: z.any().optional(),
  video: z.any().optional(),
});

export function ReportIncidentForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real application, you would handle file uploads to Firebase Storage
    // and then call the AI flow with the report text and media URLs.
    console.log(values);

    // Example of how you might call the Genkit AI flow
    /*
    try {
      const classification = await classifyIncidentType({
        textReport: values.description,
        // imageUrl: uploadedImageUrl,
        // videoUrl: uploadedVideoUrl,
      });
      console.log('AI Classification:', classification);
    } catch (error) {
      console.error('Error classifying incident:', error);
    }
    */

    toast({
      title: 'Report Submitted!',
      description: 'Thank you for your report. It is now being reviewed by the command center.',
    });
    form.reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Report a New Incident</CardTitle>
        <CardDescription>
          Provide details about the incident. Attach a photo or video if possible.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description of Incident</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I saw a small fire near the east exit."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Upload Image</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <FileUp className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input type="file" accept="image/*" className="pl-10" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="video"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Upload Video</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <FileUp className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input type="file" accept="video/*" className="pl-10" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" className="w-full">
              <Send className="mr-2 h-4 w-4" />
              Submit Report
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
