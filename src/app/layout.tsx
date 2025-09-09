import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ashish Kumar Dash — Java | Spring Boot | Microservices Engineer",
  description:
    "Backend Software Developer with 4+ years building Java/Spring Boot microservices for enterprise healthcare platforms at UnitedHealth Group (Optum) and Johnson & Johnson. Experience with Oracle, JPA/Hibernate, Docker, Jenkins, GitHub, SonarQube, REST/GraphQL, and React. Exploring Kafka, AWS, and Azure OpenAI to accelerate delivery.",
  keywords: [
    "Java",
    "Spring Boot",
    "Microservices",
    "REST API",
    "GraphQL",
    "Hibernate JPA",
    "Oracle 19c",
    "Docker",
    "Jenkins",
    "GitHub",
    "SonarQube",
    "JBoss",
    "Maven",
    "JUnit",
    "Healthcare platforms",
    "UnitedHealth Group",
    "Optum",
    "Johnson & Johnson",
    "React",
    "Redux",
    "CoreUI",
    "Azure OpenAI",
    "AI-assisted development",
    "Kafka",
    "AWS",
    "Agile SDLC",
    "Performance tuning",
    "Code refactoring",
    "India Java developer",
    "Bhubaneswar"
  ],
  authors: [{ name: "Ashish Kumar Dash", url: "mailto:ashishdash016@gmail.com" }],
  openGraph: {
    title: "Ashish Kumar Dash — Backend Java/Spring Boot Engineer",
    description:
      "Enterprise-grade microservices in Java/Spring Boot for healthcare: Optum RxBuilder and J&J CoreSphere. Oracle, JPA, Docker, Jenkins, GitHub, SonarQube, REST/GraphQL, React. Learning Kafka, AWS, Azure OpenAI.",
    url: "https://your-portfolio-domain", // replace with the actual domain
    siteName: "Ashish Kumar Dash — Portfolio",
    type: "website",
    locale: "en_IN"
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashish Kumar Dash — Java | Spring Boot | Microservices",
    description:
      "4+ yrs backend development: Java, Spring Boot, Microservices, Oracle, Docker, Jenkins, REST/GraphQL. Healthtech projects at Optum & J&J. Exploring Kafka, AWS, Azure OpenAI."
  }

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
