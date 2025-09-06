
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
import { FileUp, Loader2, MapPin, Send, Video, Image as ImageIcon } from 'lucide-react';
import { classifyIncidentType } from '@/ai/flows/classify-incident-type';
import { useState } from 'react';
import Image from 'next/image';

const formSchema = z.object({
  description: z.string().min(10, {
    message: 'Description must be at least 10 characters.',
  }),
  location: z.string().min(3, {
    message: 'Please provide a location.',
  }),
  media: z.any().optional(),
});

export function ReportIncidentForm() {
  const { toast } = useToast();
  const [preview, setPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
      location: '',
    },
  });

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue('media', e.target.files);
      const dataUri = await fileToDataUri(file);
      setPreview(dataUri);
    } else {
      setPreview(null);
      form.setValue('media', null);
    }
  };


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    let mediaUrl: string | undefined;
    let mediaType: 'image' | 'video' | undefined;

    if (values.media && values.media[0]) {
      const file = values.media[0] as File;
      mediaUrl = await fileToDataUri(file);
      mediaType = file.type.startsWith('image/') ? 'image' : 'video';
    }

    try {
      const classification = await classifyIncidentType({
        textReport: values.description,
        imageUrl: mediaType === 'image' ? mediaUrl : undefined,
        videoUrl: mediaType === 'video' ? mediaUrl : undefined,
      });

      // Here you would typically save the full report to Firestore
      console.log('Full Report:', {
        ...values,
        mediaUrl,
        mediaType,
        classification,
      });

      toast({
        title: 'Report Submitted!',
        description: `Your report has been classified as a "${classification.incidentType}" incident. The command center is reviewing it.`,
      });

      form.reset();
      setPreview(null);

    } catch (error) {
      console.error('Error classifying incident:', error);
      toast({
        variant: 'destructive',
        title: 'Error Submitting Report',
        description: 'There was an error classifying your incident. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Report a New Incident</CardTitle>
        <CardDescription>
          Your report will be sent to the command center for immediate review.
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
                      placeholder="e.g., A person has fainted near the main stage."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                     <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="e.g., Near the north entrance" {...field} className="pl-10" />
                      </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="media"
              render={({ field }) => (
                <FormItem>
                   <FormLabel>Attach Media (Optional)</FormLabel>
                   <FormControl>
                    <Input id="media-upload" type="file" accept="image/*,video/*" onChange={handleFileChange} className="sr-only" />
                  </FormControl>
                  <label htmlFor="media-upload" className="cursor-pointer border-2 border-dashed border-muted-foreground/50 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors">
                      {preview ? (
                        <div className="relative">
                          {form.getValues('media')?.[0]?.type.startsWith('image/') ? (
                             <Image src={preview} alt="Media preview" width={200} height={150} className="rounded-md object-cover max-h-40" />
                          ) : (
                            <div className="flex flex-col items-center gap-2">
                              <Video className="h-16 w-16 text-primary" />
                              <span className="font-medium text-sm">{form.getValues('media')?.[0]?.name}</span>
                            </div>
                          )}
                           <Button variant="destructive" size="sm" className="absolute -top-2 -right-2 rounded-full h-6 w-6 p-0" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setPreview(null); form.resetField('media'); }}>
                              <span className="sr-only">Remove file</span>
                              &times;
                           </Button>
                        </div>
                      ) : (
                         <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <FileUp className="h-8 w-8" />
                          <span className="font-semibold">Click to upload or drag & drop</span>
                          <span className="text-xs">Image or Video (max 10MB)</span>
                        </div>
                      )}
                  </label>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                 <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Submit Report
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
