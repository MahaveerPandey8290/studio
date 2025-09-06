
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Header from '@/components/header';
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'What is Drishti Command?',
    answer: 'Drishti Command is an AI-powered incident management platform designed to enhance safety and response times at large-scale events. It allows users to report incidents, and provides a command center for administrators to monitor and manage these incidents effectively.',
  },
  {
    question: 'How do I report an incident?',
    answer: 'From the user dashboard, you can use the "Report a New Incident" form. Provide a description of what you are observing, a precise location, and attach a photo or video if possible. Our AI will automatically classify your report and forward it to the command center.',
  },
  {
    question: 'What types of incidents can I report?',
    answer: 'You can report various types of incidents, primarily classified as "Medical", "Police", "Fire", or "Other". When you submit a report, our AI analyzes the content to help categorize it, ensuring it gets to the right response team quickly.',
  },
  {
    question: 'What happens after I submit a report?',
    answer: 'Your report is instantly analyzed by our AI and sent to the admin command center. Administrators can then view the details, assess the situation on the live map, and dispatch the appropriate emergency services (medical, police, or fire) to your location.',
  },
  {
    question: 'How does the Lost & Found feature work?',
    answer: 'If you are looking for a missing person, go to the "Lost & Found" page. You can upload a recent photo of the person, and our AI will use face-matching technology to scan live camera feeds from across the event to find them.',
  },
  {
    question: 'What is Drone Control?',
    answer: 'Drone Control is a planned future feature that will allow authorized administrators to deploy and manage autonomous drones. These drones will provide live video feeds for situational awareness, especially in areas that are difficult for personnel to access, further enhancing event safety.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Yes, we take data privacy and security very seriously. All data is handled securely. Your personal information is used only for account management, and incident reports are only visible to authorized command center personnel for response purposes.',
  },
];

export default function FaqPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header userRole="User" />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <HelpCircle className="mx-auto h-12 w-12 text-primary" />
          <h1 className="mt-4 text-4xl font-bold tracking-tight">Frequently Asked Questions</h1>
          <p className="mt-2 text-lg text-muted-foreground">Find answers to common questions about Drishti Command.</p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>
    </div>
  );
}
