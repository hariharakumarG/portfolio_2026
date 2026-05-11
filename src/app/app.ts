import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type SkillGroup = {
  category: string;
  skills: string[];
};

type Project = {
  title: string;
  client: string;
  description: string;
  stack: string[];
  contributions: string[];
};

type ResumeCard = {
  period: string;
  title: string;
  place: string;
  details: string;
};

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly currentYear = new Date().getFullYear();

  protected readonly navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Resume', href: '#resume' },
    { label: 'Services', href: '#services' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'My Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ];

  protected readonly profile = {
    name: 'Hariharakumar G',
    role: 'Full Stack Developer',
    location: 'Chennai, Tamil Nadu',
    email: 'hariharakumar90@gmail.com',
    phone: '+91 9150189537',
    postalCode: '600100',
    linkedin: 'https://www.linkedin.com/in/hariharakumarg17',
    github: 'https://github.com/hariharakumarg17',
  };

  protected readonly highlights = [
    { value: '2+', label: 'Years Experience' },
    { value: '2', label: 'Enterprise Projects' },
    { value: 'ERP', label: 'Oil & Gas Domain' },
    { value: 'VMS', label: 'Shipping Domain' },
  ];

  protected readonly resumeCards: ResumeCard[] = [
    {
      period: 'Aug 2024 - Present',
      title: 'Full Stack Developer',
      place: 'Paragon Dynamics Info Systems, Chennai',
      details:
        'Designed scalable web applications and REST APIs using Angular, Java, Spring Boot, PostgreSQL, Bootstrap, Angular Material, and HighCharts.',
    },
    {
      period: 'Jun 2019 - May 2023',
      title: 'B.Tech Information Technology',
      place: 'J.J College of Engineering and Technology, Trichy',
      details:
        'Built a strong engineering base in software development, database systems, web technologies, and problem solving.',
    },
    {
      period: 'Certification',
      title: 'Software Development Training',
      place: 'Blue Ball Technologies, Chennai',
      details:
        'Completed training in HTML, CSS, Java, and JavaScript with practical software development exposure.',
    },
  ];

  protected readonly services = [
    'Full-stack web application development',
    'Java and Spring Boot REST API development',
    'Angular dashboards and responsive UI',
    'PostgreSQL schema design and query optimization',
    'Enterprise module development and bug fixing',
    'API testing, deployment support, and production issue handling',
  ];

  protected readonly skillGroups: SkillGroup[] = [
    {
      category: 'Frontend',
      skills: ['Angular', 'JavaScript', 'TypeScript', 'Bootstrap', 'CSS', 'Angular Material', 'HighCharts'],
    },
    {
      category: 'Backend',
      skills: ['Java', 'Spring Boot', 'Microservices Architecture', 'REST APIs', 'Business Logic', 'Bug Fixing'],
    },
    {
      category: 'Database',
      skills: ['PostgreSQL', 'Query Optimization', 'Report Data Handling', 'Operational Data Flows'],
    },
    {
      category: 'Tools',
      skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Eclipse', 'STS', 'PuTTY', 'FileZilla'],
    },
  ];

  protected readonly projects: Project[] = [
    {
      title: 'Brand Encoder - Enterprise ERP for Oil & Gas',
      client: 'Arab-based fuel company',
      description:
        'Enterprise ERP platform supporting oil and gas operations, trip creation, vehicle nomination, truck loading, and delivery note workflows.',
      stack: ['Angular', 'Java', 'Spring Boot', 'PostgreSQL', 'REST APIs'],
      contributions: [
        'Developed and maintained modules for Operations.',
        'Built trip creation and vehicle nomination workflows.',
        'Coordinated truck loading features and delivery note generation.',
        'Created UI components and backend logic for seamless module integration.',
      ],
    },
    {
      title: 'Integro - Vessel Management System',
      client: 'Abu Dhabi-based shipping company',
      description:
        'Vessel management system focused on MGA, crew reports, management workflows, payroll modules, dashboards, and operational reporting.',
      stack: ['Angular', 'Java', 'Spring Boot', 'PostgreSQL', 'HighCharts'],
      contributions: [
        'Optimized report generation for faster decision-making.',
        'Designed crew-based reports for assignments, attendance, and compliance.',
        'Integrated secure REST APIs and user-specific dashboard controls.',
        'Developed and maintained Management and Payroll modules.',
      ],
    },
  ];

  protected readonly contact = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  protected async copyText(value: string): Promise<void> {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(value);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}
