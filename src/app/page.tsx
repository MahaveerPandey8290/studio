import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Bot, ShieldCheck, Video } from 'lucide-react';
import Logo from '@/components/logo';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between z-10">
        <Logo />
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">User Portal</Link>
          </Button>
          <Button asChild>
            <Link href="/login">Admin Login</Link>
          </Button>
        </div>
      </header>
      <main className="flex-grow">
        <section className="relative py-20 md:py-32 overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-background z-[-1] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,white,transparent)]">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
              <div className="absolute h-full w-full bg-[radial-gradient(#4a4a4a_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]"></div>
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
            <div className="bg-accent/20 text-accent-foreground inline-flex items-center rounded-full px-4 py-1 text-sm font-medium mb-6">
              <Bot className="w-4 h-4 mr-2" />
              AI-Powered Incident Response
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-foreground mb-6 font-headline">
              Drishti Command
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-10">
              A unified platform for real-time incident reporting, situational awareness, and AI-driven emergency response management.
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/dashboard">
                  Report an Incident <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/admin">Go to Command Center</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative">
              <div className="absolute inset-0 h-1/2" />
              <div className="relative mx-auto max-w-7xl">
                <div className="aspect-video overflow-hidden rounded-2xl shadow-2xl">
                  <Image
                    src="https://picsum.photos/seed/drishti/1280/720"
                    alt="Drishti Command Dashboard"
                    width={1280}
                    height={720}
                    className="object-cover"
                    data-ai-hint="command center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-secondary/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-headline">
                Core Features
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Empowering attendees and command staff with cutting-edge technology.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="reveal">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Video className="w-8 h-8 text-primary" />
                    <span>Real-Time Reporting</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Attendees can instantly report incidents with text, images, and videos, providing immediate on-the-ground intelligence.
                  </p>
                </CardContent>
              </Card>
              <Card className="reveal" style={{ animationDelay: '200ms' }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Bot className="w-8 h-8 text-primary" />
                    <span>AI-Powered Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Leverage Gemini AI to automatically classify incidents, detect anomalies in media, and summarize complex situations for quick decision-making.
                  </p>
                </CardContent>
              </Card>
              <Card className="reveal" style={{ animationDelay: '400ms' }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <ShieldCheck className="w-8 h-8 text-primary" />
                    <span>Automated Dispatch</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Admins can dispatch the nearest emergency services with a single click, ensuring a rapid and coordinated response.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-background border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Drishti Command. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
