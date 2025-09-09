'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Code,
  Database,
  Cloud,
  Shield,
  GitBranch,
  Wrench,
  ChevronRight
} from 'lucide-react'

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('experience')
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const skillLevels = {
    'Java 8': 95,
    'Spring Boot': 90,
    'Spring Security': 85,
    'OAuth2/OIDC': 80,
    'Kafka': 75,
    'Oracle/MySQL': 85,
    'CI/CD': 80,
    'Azure': 70
  }

  const skills = {
    languages: ['Java 8', 'J2EE', 'JavaScript', 'SQL'],
    frameworks: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Hibernate JPA', 'GraphQL'],
    security: ['SSO', 'MFA', 'OIDC', 'OAuth 2.0', 'API Gateway', 'PingFederate'],
    messaging: ['RESTful APIs', 'Kafka', 'MQ (enterprise messaging)'],
    devops: ['Maven', 'Gradle', 'Jenkins', 'Git', 'Nexus', 'SonarQube', 'Docker'],
    databases: ['Oracle 19c', 'MySQL'],
    cloud: ['Microsoft Azure', 'Azure OpenAI', 'AWS (basic)'],
    frontend: ['React', 'Redux (basic)']
  }

  const experiences = [
    {
      company: 'Tata Consultancy Services Ltd',
      position: 'Software Developer',
      period: 'July 2023 – Present',
      location: 'Bangalore/Chennai',
      achievements: [
        'Designed and developed secure microservices using Java 8, Spring Boot, Spring MVC, and Spring Security',
        'Implemented SSO/MFA authentication workflows and integrated with identity providers',
        'Built RESTful APIs and event-driven integrations with Kafka/MQ',
        'Tuned Oracle/MySQL queries and indexes, reducing P95 latency for critical endpoints',
        'Established CI/CD pipelines with Maven/Gradle, Jenkins, Git, Nexus, and SonarQube',
        'Performed L3 production support including on-call rotations with 4-hour EST overlap',
        'Coordinated digital certificate renewals and vulnerability remediation',
        'Leveraged Azure OpenAI to standardize scaffolding and test generation'
      ]
    },
    {
      company: 'Mindfire Solutions Pvt. Ltd',
      position: 'Software Developer',
      period: 'July 2021 – May 2023',
      location: 'Bhubaneswar',
      achievements: [
        'Led backend service design with Java 8, Spring Boot, clean modular architecture',
        'Delivered secure GraphQL and REST endpoints with gateway integration',
        'Improved application performance via SQL tuning and caching strategies',
        'Built CI/CD workflows using Jenkins, Maven/Gradle, Git, and Nexus',
        'Collaborated with product and SRE teams for L3 issue triage and hotfix deployments',
        'Used Azure OpenAI-driven automations to boost developer productivity'
      ]
    },
    {
      company: 'Epusmlabs Pvt. Ltd',
      position: 'Software Trainee',
      period: 'Jan 2021 – July 2021',
      location: 'Bhubaneswar',
      achievements: [
        'Assisted in core Java web application development and unit testing',
        'Participated in defect triage in distributed team settings'
      ]
    }
  ]

  const projects = [
    {
      name: 'Optum RxBuilder (United Health Group)',
      description: 'Healthcare/pharma data management system',
      technologies: ['Java 8', 'Spring Boot', 'OAuth2/OIDC', 'Kafka', 'Oracle', 'Azure OpenAI'],
      achievements: [
        'Developed microservices exposing secure REST APIs with OAuth2/OIDC',
        'Implemented Kafka-based processing for prescription and pricing events',
        'Migrated legacy modules toward microservices with OpenAPI standards',
        'Optimized Oracle queries and reduced API response times'
      ]
    },
    {
      name: 'CoreSphere (Johnson & Johnson)',
      description: 'Internal product management system',
      technologies: ['Spring Boot', 'GraphQL', 'Oracle', 'React', 'Redux'],
      achievements: [
        'Built microservices using Spring Boot, GraphQL, and Oracle',
        'Improved throughput via DB query and cache optimizations',
        'Contributed React+Redux components for admin workflows',
        'Strengthened CI/CD with Jenkins, Maven, Git, Nexus, and SonarQube'
      ]
    }
  ]

  const education = [
    {
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'Centurion University',
      period: '2017 – 2021'
    }
  ]

  const certifications = [
    {
      name: 'Microsoft Certified: Azure AI-900',
      issuer: 'Microsoft',
      status: 'Completed'
    },
    {
      name: 'Microsoft Certified: Azure Developer Associate',
      issuer: 'Microsoft',
      status: 'In Progress'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Skip to main content for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md"
      >
        Skip to main content
      </a>

      {/* Hero Section */}
      <section id="main-content" className="relative overflow-hidden bg-white dark:bg-slate-900" aria-label="Professional introduction">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-6 transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <div className="flex items-center space-x-4">
                <Avatar className="w-24 h-24 border-4 border-primary/20" aria-label="Ashish Kumar Dash">
                  <AvatarImage src="/api/placeholder/150/150" alt="Professional headshot of Ashish Kumar Dash" />
                  <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                    AKD
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                    Ashish Kumar Dash
                  </h1>
                  <p className="text-xl text-primary font-medium">
                    Senior Software Engineer
                  </p>
                  <p className="text-gray-600 dark:text-gray-300">
                    Java 8, Spring Security, Kafka, SSO/OIDC, CI/CD
                  </p>
                </div>
              </div>
              
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                Software Engineer with 4+ years of hands-on backend development in Java 8/J2EE, 
                Spring Boot/MVC/Security, and microservices, delivering secure, scalable APIs on 
                cloud environments. Experienced in SSO/MFA integrations using OIDC/OAuth and API 
                gateways with practical exposure to PingFederate.
              </p>

              <div className="flex flex-wrap gap-4" role="list">
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300" role="listitem">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>ashishdash016@gmail.com</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300" role="listitem">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>+91-9937037300</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300" role="listitem">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Bhubaneswar, Odisha</span>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="Download resume"
                >
                  Download Resume
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="Contact Ashish Kumar Dash"
                >
                  Contact Me
                </Button>
              </div>
            </div>

            <div className={`relative transform transition-all duration-700 delay-200 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`} aria-label="Key statistics">
              <div className="grid grid-cols-2 gap-4">
                <Card className="text-center focus-within:ring-2 focus-within:ring-primary">
                  <CardContent className="pt-6">
                    <div className="text-3xl font-bold text-primary" aria-label="4 plus years experience">4+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Years Experience</div>
                  </CardContent>
                </Card>
                <Card className="text-center focus-within:ring-2 focus-within:ring-primary">
                  <CardContent className="pt-6">
                    <div className="text-3xl font-bold text-primary" aria-label="15 plus projects">15+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Projects</div>
                  </CardContent>
                </Card>
                <Card className="text-center focus-within:ring-2 focus-within:ring-primary">
                  <CardContent className="pt-6">
                    <div className="text-3xl font-bold text-primary" aria-label="2 certifications">2</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Certifications</div>
                  </CardContent>
                </Card>
                <Card className="text-center focus-within:ring-2 focus-within:ring-primary">
                  <CardContent className="pt-6">
                    <div className="text-3xl font-bold text-primary" aria-label="3 companies">3</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Companies</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800" aria-labelledby="skills-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="skills-heading" className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Technical Skills
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Comprehensive expertise in modern backend technologies and enterprise systems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Code className="w-5 h-5 text-primary" />
                  <span>Languages & Frameworks</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[...skills.languages, ...skills.frameworks].map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <span>Security & Identity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.security.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <GitBranch className="w-5 h-5 text-primary" />
                  <span>Messaging & APIs</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.messaging.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Wrench className="w-5 h-5 text-primary" />
                  <span>DevOps & CI/CD</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.devops.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="w-5 h-5 text-primary" />
                  <span>Databases</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.databases.map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Cloud className="w-5 h-5 text-primary" />
                  <span>Cloud & Frontend</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[...skills.cloud, ...skills.frontend].map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="secondary" 
                      className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Skill Progress Visualization */}
          {hoveredSkill && skillLevels[hoveredSkill as keyof typeof skillLevels] && (
            <Card className="mt-8 border-primary/20 bg-primary/5 animate-in slide-in-from-bottom-4 duration-500">
              <CardHeader>
                <CardTitle className="text-lg">Skill Proficiency</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{hoveredSkill}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {skillLevels[hoveredSkill as keyof typeof skillLevels]}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: `${skillLevels[hoveredSkill as keyof typeof skillLevels]}%` 
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Experience & Projects Section */}
      <section className="py-20 bg-white dark:bg-slate-900" aria-labelledby="experience-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="experience-heading" className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Professional Experience
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Proven track record in enterprise software development and system architecture
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8" role="tablist">
              <TabsTrigger 
                value="experience" 
                className="flex items-center space-x-2"
                role="tab"
                aria-selected={activeTab === 'experience'}
                aria-controls="experience-panel"
              >
                <Briefcase className="w-4 h-4" aria-hidden="true" />
                <span>Work Experience</span>
              </TabsTrigger>
              <TabsTrigger 
                value="projects" 
                className="flex items-center space-x-2"
                role="tab"
                aria-selected={activeTab === 'projects'}
                aria-controls="projects-panel"
              >
                <Code className="w-4 h-4" aria-hidden="true" />
                <span>Key Projects</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="experience" className="space-y-8" id="experience-panel" role="tabpanel">
              {experiences.map((exp, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <CardTitle className="text-xl">{exp.position}</CardTitle>
                        <CardDescription className="text-lg font-medium text-primary">
                          {exp.company}
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300 mt-2 sm:mt-0">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <span>{exp.period}</span>
                        <MapPin className="w-4 h-4 ml-2" aria-hidden="true" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2" role="list">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start space-x-2" role="listitem">
                          <ChevronRight className="w-4 h-4 text-primary mt-1 flex-shrink-0" aria-hidden="true" />
                          <span className="text-gray-700 dark:text-gray-300">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="projects" className="space-y-8" id="projects-panel" role="tabpanel">
              {projects.map((project, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-xl">{project.name}</CardTitle>
                    <CardDescription className="text-base">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2" role="list">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs" role="listitem">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Key Achievements:</h4>
                      <ul className="space-y-1" role="list">
                        {project.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start space-x-2" role="listitem">
                            <ChevronRight className="w-4 h-4 text-primary mt-1 flex-shrink-0" aria-hidden="true" />
                            <span className="text-gray-700 dark:text-gray-300 text-sm">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Education & Certifications Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Education & Certifications
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Continuous learning and professional development
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  <span>Education</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {education.map((edu, index) => (
                  <div key={index} className="space-y-2">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-primary font-medium">{edu.institution}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-primary" />
                  <span>Certifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {certifications.map((cert, index) => (
                  <div key={index} className="space-y-2">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                      {cert.name}
                    </h3>
                    <p className="text-primary font-medium">{cert.issuer}</p>
                    <Badge 
                      variant={cert.status === 'Completed' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {cert.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Let's Connect
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Available for opportunities in Bangalore/Chennai with EST overlap
            </p>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center">Get In Touch</CardTitle>
              <CardDescription className="text-center">
                I'm interested in full-time opportunities that align with my skills and experience
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Email</p>
                      <p className="text-gray-600 dark:text-gray-300">ashishdash016@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Phone</p>
                      <p className="text-gray-600 dark:text-gray-300">+91-9937037300</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Location</p>
                      <p className="text-gray-600 dark:text-gray-300">Bhubaneswar, Odisha</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Briefcase className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Availability</p>
                      <p className="text-gray-600 dark:text-gray-300">Ready to relocate</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 text-center">
                <Button 
                  size="lg" 
                  className="w-full md:w-auto bg-primary hover:bg-primary/90 focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="Send message to Ashish Kumar Dash"
                >
                  Send Message
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2024 Ashish Kumar Dash. All rights reserved.
            </p>
            <p className="text-gray-400 mt-2">
              Senior Software Engineer | Java 8, Spring Security, Kafka, SSO/OIDC, CI/CD
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}