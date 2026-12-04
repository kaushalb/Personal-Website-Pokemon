import type { ResumeContent } from "@/types/resume";

/**
 * All Resume content lives here, transcribed from assets/Kaushal_Bommena_Resume_v2.docx.
 * Keep public/resume.pdf in sync with what is shown on the page.
 */
export const RESUME: ResumeContent = {
  pdfSrc: "/resume.pdf",
  experience: [
    {
      organization: "Credera Consulting",
      title: "Senior Technical Consultant",
      dates: "Jul 2022 – Present",
      positions: [
        {
          role: "Backend/Cloud Engineer",
          client: "Major Airline Company",
          highlights: [
            "Delivered two systems from concept to deployment, working directly with airline stakeholders to gather requirements, design distributed architectures, and deploy serverless solutions in AWS.",
            "Designed an automated reserve pilot awarding platform, replacing manual scheduler workflows with a serverless architecture of Python Lambdas for third-party validation, DynamoDB persistence, and ECS task processing.",
            "Built a distributed order reservation system on a serverless AWS stack provisioned through Terraform, introducing event-driven and caching mechanisms that reduced average transaction latency by 60% and improved scalability under high load.",
            "Acted as a technical liaison between engineering and client business operations, running iterative demos, gathering real-time feedback, and rapidly adapting system design to operational needs.",
            "Built an automation platform projected to save the airline $10–20M annually via optimized scheduling and less downtime.",
          ],
        },
        {
          role: "Full Stack Developer",
          client: "Jewelry Manufacturing Company",
          highlights: [
            "Implemented scalable GraphQL APIs in C# .NET 8 for CRUD operations on payment, product, and cart data stored in SQL Server, handling over 100K requests per day.",
            "Built dynamic React/Next.js pages for a client e-commerce platform, using server-side rendering to improve page load speed by approximately 50% and streamline user workflows.",
            "Integrated Datadog agents across EC2 instances and configured log collection for real-time monitoring of APIs and infrastructure health, achieving a 20% reduction in mean time to resolution.",
            "Led a team of offshore developers in feature and platform development, increasing sprint velocity and delivery speed by 30%.",
          ],
        },
        {
          role: "Full Stack Developer",
          client: "HVAC Company",
          highlights: [
            "Developed an interactive sales dashboard using React (Next.js) integrated with Broadleaf Commerce, a Java Spring Boot–based framework, enabling sales teams to perform real-time rate calculations and apply promotions dynamically.",
            "Refactored client rate calculations into an optimized Java-based algorithm deployed via RESTful APIs into the e-commerce platform, resulting in a 15% improvement in revenue margins.",
          ],
        },
      ],
    },
    {
      organization: "Credera Consulting",
      dates: "Jan 2022 – Apr 2022",
      positions: [
        {
          role: "Software Engineer Intern",
          client: "Major Pharmaceutical Company",
          highlights: [
            "Developed client feature pages with React.js and Bootstrap, adding interactive elements that cut user bounce rate by 10%.",
            "Coordinated with a third-party design firm on site designs and used headless CMS ContentStack to improve content delivery.",
            "Led technical demos and presentations for non-technical stakeholders, communicating the functionality and value of new feature pages to drive alignment and adoption.",
          ],
        },
      ],
    },
    {
      organization: "GEMSEC UW Center of Technology",
      dates: "Sep 2019 – Aug 2020",
      positions: [
        {
          role: "Machine Learning Research Assistant",
          highlights: [
            "Developed molecular graph convolution networks (MGCNs) for peptide function prediction and sequence design.",
            "Implemented convolutional neural networks (CNNs), including a 1-Hot CNN, and optimized prediction accuracy to 90% using PyTorch and scikit-learn.",
            "Developed a PyTorch-based linear regression model that trained a single shared encoder on multiple datasets and produced outputs through multiple decoders selected by data point origin.",
          ],
        },
      ],
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["Java", "Python", "C#", "JavaScript", "TypeScript", "C/C++", "HTML5/CSS", "SQL (MySQL, PostgreSQL)"],
    },
    {
      category: "Technologies/Frameworks",
      items: ["Spring Boot", ".NET 8", "React", "Flask", "Node.js", "Next.js", "Git (GitHub, GitLab)", "REST", "GraphQL", "Redis"],
    },
    {
      category: "Cloud/DevOps",
      items: ["AWS (EC2, ECS, Lambda, DynamoDB, SQS, EventBridge)", "Docker", "Kubernetes", "Terraform", "CI/CD Pipelines"],
    },
    {
      category: "AI/Agentic Tools",
      items: ["Claude Code", "Amazon Bedrock AgentCore", "LangGraph", "Model Context Protocol (MCP)", "AI Agents"],
    },
  ],
  education: [
    {
      degree: "Master of Science in Computer Science",
      school: "Georgia Institute of Technology",
      dates: "In progress",
    },
    {
      degree: "Bachelor of Science in Computer Science",
      school: "University of Texas at Dallas",
      dates: "May 2022",
    },
  ],
  certifications: [{ name: "AWS Certified Cloud Practitioner (CLF-C02)", date: "Sep 2024" }],
};
