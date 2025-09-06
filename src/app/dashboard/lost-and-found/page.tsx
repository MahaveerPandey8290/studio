
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, FileUp, Loader2, Search, Users, XCircle } from 'lucide-react';
import { findPerson, type FindPersonOutput } from '@/ai/flows/find-person';
import { useState } from 'react';
import Image from 'next/image';
import { format } from 'date-fns';

const formSchema = z.object({
  photo: z.any().refine((files) => files?.length > 0, 'A photo is required.'),
  description: z.string().optional(),
});

export default function LostAndFoundPage() {
  const { toast } = useToast();
  const [result, setResult] = useState<FindPersonOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
    },
  });

  const fileToDataUri = (file: File) => {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    let photoDataUri: string | undefined;
    if (values.photo && values.photo[0]) {
      photoDataUri = await fileToDataUri(values.photo[0]);
    }

    if (!photoDataUri) {
      toast({
        variant: 'destructive',
        title: 'Missing Photo',
        description: 'Please upload a photo to start the search.',
      });
      setIsLoading(false);
      return;
    }

    try {
      const searchResult = await findPerson({
        photoDataUri: photoDataUri,
        description: values.description,
      });
      setResult(searchResult);
    } catch (error) {
      console.error('Error finding person:', error);
      toast({
        variant: 'destructive',
        title: 'Search Failed',
        description: 'There was an error while trying to find the person. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        form.setValue('photo', e.target.files);
        const dataUri = await fileToDataUri(file);
        setPreviewImage(dataUri);
    }
  };


  return (
    <div className="container mx-auto grid flex-1 auto-rows-max gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Users className="h-8 w-8" />
          Lost & Found - Face Matching AI
        </h1>
        <p className="text-muted-foreground mt-2">
          Upload a photo of a missing person to search for them across the event's live camera feeds.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Search for a Missing Person</CardTitle>
            <CardDescription>
              Our AI will scan camera feeds for a match. Provide a clear, recent photo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="photo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Photo of the Person</FormLabel>
                      <FormControl>
                        <Input 
                            type="file" 
                            accept="image/*" 
                            onChange={handlePhotoChange}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {previewImage && (
                    <div className="flex justify-center p-4 border rounded-md">
                        <Image src={previewImage} alt="Preview" width={150} height={150} className="rounded-md object-cover" />
                    </div>
                )}

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Details (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Wearing a blue jacket and a red hat. Last seen near the food court."
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Any extra information like clothing can help improve search accuracy.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      Start Search
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="flex items-center justify-center">
          {isLoading && (
            <div className="text-center">
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">Analyzing camera feeds... this may take a moment.</p>
            </div>
          )}
          {result && (
            <Alert variant={result.found ? 'default' : 'destructive'} className={result.found ? 'border-green-500' : 'border-red-500'}>
              {result.found ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <XCircle className="h-4 w-4 text-red-500" />
              )}
              <AlertTitle className="text-lg">{result.found ? 'Potential Match Found!' : 'No Match Found'}</AlertTitle>
              <AlertDescription className="mt-2 space-y-4">
                <p>{result.message}</p>
                {result.found && result.lastSeenLocation && (
                  <div>
                    <p className="font-semibold">Last Seen:</p>
                    <p>{result.lastSeenLocation}</p>
                    <p className="text-xs text-muted-foreground">
                      {result.timestamp ? format(new Date(result.timestamp), 'MMM d, yyyy, h:mm a') : ''}
                    </p>
                  </div>
                )}
                {result.found && result.matchConfidence && (
                   <div>
                    <p className="font-semibold">Match Confidence:</p>
                    <p>{(result.matchConfidence * 100).toFixed(0)}%</p>
                  </div>
                )}
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>
    </div>
  );
}
