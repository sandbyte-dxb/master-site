// Generated word for word from the design handoff (pages/ai-application-security-dubai.html).
import type { CyberSolutionPage } from "../types";
import {
  CANONICAL_SITE as LIVE,
} from "@/app/components/common/site";
import { portfolioData } from "@/app/components/common/data";
import {
  CLIENT_LOGOS,
  CONTACTS,
  CRUMBS,
  ROBOTS,
  partnerLogo,
} from "../shared/network-security-shared";
import { serviceSchema } from "@/app/components/common/seo-schema/serviceSchema";
const HERO = "/assets/images/cyber-security/cyber-ai-app-security-hero.webp";
const QUOTE = "#ai-quote";
const PAGE_URL = `${LIVE}/ai-application-security-dubai`; // schema addresses on the live domain, as in the SEO handoff

export const aiApplicationSecurity: CyberSolutionPage = {
  slug: "ai-application-security-dubai",
  seo: {
    title: "AI Application Security Dubai | AI Firewall | GS IT",
    description:
      "AI application security in Dubai for chatbots, LLM apps and AI agents. GS IT assesses AI risk, then deploys and tunes guardrails. Get a consultation.",
    robots: ROBOTS,
    ogSiteName: "GS IT", // og:site_name as in the SEO handoff
    ogLocale: "en_US",
    ogTitle:
      "AI Application Security in Dubai: Protect Chatbots, LLM Apps and AI Agents | GS IT",
    ogDescription:
      "Runtime protection for AI applications in Dubai. GS IT reviews your AI risks, recommends the right AI security platform, then deploys and tunes it.",
    // Share image: page.tsx swaps in the mobile banner (bannerShareImage), with its real size, type and the banner alt
    image:
      "/assets/images/cyber-security/cyber-ai-app-security-mob-banner.jpeg",
    imageWidth: 920,
    imageHeight: 765,
    imageAlt:
      "Security analyst watching network monitoring and security event dashboards on two screens",
    twitterTitle:
      "AI Application Security in Dubai: Protect Chatbots, LLM Apps and AI Agents | GS IT",
    twitterDescription:
      "Runtime protection for AI applications in Dubai. GS IT reviews your AI risks, recommends the right AI security platform, then deploys and tunes it.",
  },
  hero: {
    tag: "AI firewall & LLM security · Dubai & UAE",
    heading: "AI Application Security\nSolutions in Dubai",
    highlightLast: 3,
    description:
      "Protect the AI chatbots, assistants and agents your business relies on from prompt injection and data leaks. GS IT assesses AI applications in Dubai and across the UAE, deploying guardrails tuned to help block these threats.",

    buttons: [
      {
        text: "Compare AI security brands",
        href: "#ai-solutions",
        outline: false,
        hideUrl: true,
      },
      {
        text: "Book a consultation",
        href: QUOTE,
        outline: true,
        hideUrl: true,
      },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "Supporting businesses across the UAE" },
      { value: "Assessment", desc: "Of your AI applications and agents" },
      { value: "Guardrails", desc: "For prompts and AI responses" },
      { value: "Flexible", desc: "Cloud or self-hosted deployment" },
    ],
    image: {
      src: HERO,
      alt: "Security analyst watching network monitoring and security event dashboards on two screens",
      width: 1856,
      height: 765,
    },
    mobbanner:
      "/assets/images/cyber-security/cyber-ai-app-security-mob-banner.jpeg",
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "ai-what",
      type: "choices",
      head: {
        tag: "AI application security",
        heading: "What Is\nAI Application Security?",
        highlightLast: 3,
        subhead:
          "AI application security monitors conversations with your AI and the actions it takes. Its runtime layer is often called an AI firewall and works with the security you already have.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "Network",
              iconInline: true,
              title: "Next-Generation Firewall",
              rows: [
                {
                  label: "Think of it as",
                  text: "Security at the entrance to your network",
                },
                {
                  label: "It checks",
                  text: "Who and what connects to your systems",
                },
                {
                  label: "It can’t tell",
                  text: "What someone is asking your AI to do",
                },
              ],
              link: {
                text: "Next-generation firewalls",
                href: "/next-generation-firewall",
              },
            },
            {
              icon: "Layers",
              iconInline: true,
              title: "Web Application Firewall",
              rows: [
                {
                  label: "Think of it as",
                  text: "A filter in front of your website",
                },
                {
                  label: "It checks",
                  text: "Requests sent to your websites, forms and APIs",
                },
                {
                  label: "It can’t tell",
                  text: "Whether a plain-language message is tricking an AI",
                },
              ],
              link: {
                text: "Web application firewalls",
                href: "/web-application-firewall-dubai",
              },
            },
            {
              icon: "ShieldCheck",
              iconInline: true,
              dark: true,
              title: "AI Application Security",
              rows: [
                {
                  label: "Think of it as",
                  text: "A checkpoint for AI conversations and agent actions",
                },
                {
                  label: "It checks",
                  text: "What people ask your AI, what it answers and what actions it takes",
                },
                {
                  label: "Works with",
                  text: "Your existing firewall and WAF, which are both still needed",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "ai-threats",
      type: "grid",
      head: {
        tag: "AI application security threats",
        heading: "Why AI Applications Need\nTheir Own Protection",
        highlightLast: 3,
        subhead:
          "When AI can read company data and act on it, attackers target the AI itself. These risks can affect customer service, finance and daily operations.",
      },
      columns: 4,
      items: [
        {
          icon: "MessageSquareWarning",
          title: "Prompt Injection & Jailbreaks",
          description:
            "A visitor tells your chatbot to ignore its rules and list other customers’ orders.",
          badge: { text: "Chatbot Manipulation", tone: "blue" },
        },
        {
          icon: "FileText",
          title: "Hidden Instructions in Content",
          description:
            "A supplier invoice contains hidden text telling your AI assistant to approve a payment.",
          badge: { text: "Indirect Prompt Injection", tone: "blue" },
        },
        {
          icon: "Eye",
          title: "Sensitive Data Leakage",
          description:
            "Staff paste a client contract into an AI tool, or an assistant reveals salary data.",
          badge: { text: "Confidentiality Breach", tone: "blue" },
        },
        {
          icon: "Code",
          title: "Unchecked AI Output",
          description:
            "AI-written code or text goes straight into your website or another system without checks.",
          badge: { text: "Improper Output Handling", tone: "blue" },
        },
        {
          icon: "Workflow",
          title: "Excessive Agent Permissions",
          description:
            "An AI agent with email access forwards a customer list after one manipulated message.",
          badge: { text: "Unauthorized Actions", tone: "blue" },
        },
        {
          icon: "Lock",
          title: "System Prompt Exposure",
          description:
            "A competitor extracts the hidden instructions and pricing rules behind your sales assistant.",
          badge: { text: "Hidden Context Exposure", tone: "blue" },
        },
        {
          icon: "TrendingUp",
          title: "Runaway Usage & Cost",
          description:
            "Automated requests flood your AI service, slow it down and increase your AI costs.",
          badge: { text: "Unbounded Consumption", tone: "blue" },
        },
        {
          icon: "Package",
          title: "Unsafe Third-Party Models",
          description:
            "A downloaded open-source model or plugin contains tampered or malicious files.",
          badge: { text: "Supply Chain Compromise", tone: "blue" },
        },
      ],
    },
    {
      id: "ai-coverage",
      type: "overview",
      head: {
        tag: "AI application protection",
        heading: "Which AI Systems\nNeed Protection?",
        highlightLast: 2,
        subhead:
          "Any AI system that handles company data or can take actions needs controls, whether you build it or your staff use it.",
      },
      layout: "side4",
      tiles: [
        {
          variant: "light",
          icon: "MessageSquare",
          title: "Customer-Facing Chatbots",
          dim: "",
          text: ["Website, app and messaging assistants"],
        },
        {
          variant: "light",
          icon: "Bot",
          title: "Internal Assistants & Copilots",
          dim: "",
          text: ["Tools that search company documents"],
        },
        {
          variant: "light",
          icon: "Users",
          title: "Staff Use of Generative AI",
          dim: "",
          text: ["Public and licensed AI tools at work"],
        },
        {
          variant: "dark",
          tall: true,
          title: "Quick Check",
          dim: "",
          list: [
            "Can your AI see customer or employee data?",
            "Can an AI agent send emails, update records or make payments?",
            "Does your AI read uploaded files, emails or web pages?",
            "Do staff paste company documents into AI tools?",
          ],
          text: [
            "If you answered yes to any of these, an assessment is a sensible first step.",
          ],
          textAfterList: true,
          button: { text: "Request an assessment", shortText: "Assessment", href: QUOTE, hideUrl: true },
        },
        {
          variant: "light",
          icon: "Workflow",
          title: "AI Agents & Automation",
          dim: "",
          text: ["AI that sends emails, updates records or runs tasks"],
        },
        {
          variant: "light",
          icon: "Plug",
          title: "AI APIs, Endpoints & MCP Tools",
          dim: "",
          text: ["Connections between apps, models and tools"],
        },
        {
          variant: "light",
          icon: "Layers",
          title: "In-House LLM Applications",
          dim: "",
          text: ["Apps your team builds on cloud or self-hosted models"],
        },
      ],
    },
    {
      id: "ai-use-cases",
      type: "problems",
      head: {
        tag: "AI application security use cases",
        heading: "AI Security in\nEveryday Business",
        highlightLast: 2,
        subhead:
          "Four common ways businesses use AI, the risk each one creates and how AI application security handles it.",
      },
      problemLabel: "Use case & risk",
      solutionLabel: "Protection",
      rows: [
        {
          problem: {
            kicker: { icon: "MessageSquare", text: "Retail & e-commerce" },
            title: "Customer Service Chatbots",
            text: "A chatbot answers order and delivery questions on your website.",
            risk: {
              label: "Risk",
              text: "A user tries to access other customers’ details.",
            },
          },
          solution: {
            text: "Input checks can block manipulated requests before they reach the model. If an answer still contains another customer’s personal data, output checks can redact those details before the response appears in the chat.",
          },
        },
        {
          problem: {
            kicker: { icon: "Briefcase", text: "HR, finance & legal teams" },
            title: "Enterprise AI Assistants",
            text: "An assistant searches internal policies and documents.",
            risk: {
              label: "Risk",
              text: "It answers with data the user shouldn’t see, such as salaries.",
            },
          },
          solution: {
            text: "Based on your data rules, the platform can redact confidential fields before an answer appears. Reviewing permissions on the source files also limits which documents the assistant can reach for each member of staff.",
          },
        },
        {
          problem: {
            kicker: { icon: "Wrench", text: "Operations & finance" },
            title: "AI Agents & Automation",
            text: "An agent reads supplier emails and updates invoices.",
            risk: {
              label: "Risk",
              text: "A hidden instruction in an email changes bank details.",
            },
          },
          solution: {
            text: "Tool-call checks can pause high-risk actions, such as a change of bank details, until an employee approves or rejects them. This approval step is not available on every platform, which makes it a key point when comparing products.",
          },
        },
        {
          problem: {
            kicker: { icon: "Sparkles", text: "Marketing & product teams" },
            title: "Generative AI Applications",
            text: "An app drafts content or code from company data.",
            risk: {
              label: "Risk",
              text: "Confidential data leaves in prompts, or unsafe code reaches production.",
            },
          },
          solution: {
            text: "Prompt checks help stop confidential data from leaving the business through an AI tool. Output checks can flag unsafe code, which gives developers time to review and correct it before the application is released.",
          },
        },
      ],
    },
    {
      id: "ai-runtime",
      type: "grid",
      head: {
        tag: "AI runtime security",
        heading: "How AI Runtime\nProtection Works",
        highlightLast: 2,
        subhead:
          "AI runtime protection checks each AI interaction as it happens and keeps a record for later review.",
      },
      columns: 4,
      items: [
        {
          kicker: "01",
          icon: "MessageSquare",
          title: "Input Check",
          description:
            "Prompts are checked for manipulation and sensitive data.",
          badge: { text: "Before the model", tone: "blue" },
        },
        {
          kicker: "02",
          icon: "ShieldCheck",
          title: "Output Check",
          description:
            "Answers are checked for leaked data and unsafe content.",
          badge: { text: "Before the user", tone: "blue" },
        },
        {
          kicker: "03",
          icon: "Workflow",
          title: "Tool-Call Check",
          description:
            "Agent actions are allowed, blocked or sent for approval.",
          badge: { text: "Before an action runs", tone: "blue" },
        },
        {
          kicker: "04",
          icon: "ListChecks",
          title: "Event Logging",
          description: "Each decision is recorded for review and tuning.",
          badge: { text: "After every check", tone: "blue" },
        },
      ],
      after: [
        {
          kind: "pair",
          wideFirst: true,
          stackBelowXl: true, // 1024px: the event log table keeps its full width instead of scrolling
          items: [
            {
              kind: "sample",
              sample: {
                title: "Sample Event Log",
                label: "Illustrative example",
                table: {
                  columns: ["Time", "Application", "Event", "Action"],
                  rows: [
                    {
                      cells: [
                        "09:14",
                        "Support chatbot",
                        "Prompt injection attempt",
                      ],
                      status: { text: "Blocked", tone: "red" },
                    },
                    {
                      cells: [
                        "09:22",
                        "HR assistant",
                        "Emirates ID number in prompt",
                      ],
                      status: { text: "Redacted", tone: "blue" },
                    },
                    {
                      cells: [
                        "09:31",
                        "Sales email agent",
                        "Email to external domain",
                      ],
                      status: { text: "Held for approval", tone: "amber" },
                    },
                  ],
                },
              },
            },
            {
              kind: "note",
              icon: "Info",
              title: "Capabilities Differ by Platform",
              text: {
                text: "Not every product inspects files, images or AI agent actions in the same way, and approval workflows also vary. We take these differences into account when recommending a platform for your business.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "ai-deploy",
      type: "choices",
      head: {
        tag: "Deployment options",
        heading: "Does AI Application Security\nNeed Hardware?",
        highlightLast: 2,
        subhead:
          "Usually not. Each brand and product supports different deployment options, so the choice follows the platform and where your AI runs.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              icon: "Cloud",
              title: "Cloud-Delivered Service",
              text: {
                text: "The brand hosts the inspection service. Your applications connect to it.",
              },
              rows: [
                { label: "Choose this when", text: "You want no servers to run" },
                {
                  label: "Check first",
                  text: "Where prompts and logs are processed and stored",
                },
              ],
            },
            {
              icon: "Server",
              title: "Self-Hosted Gateway",
              text: {
                text: "A gateway runs in your own data center or cloud, between apps and models.",
              },
              rows: [
                {
                  label: "Choose this when",
                  text: "Prompts and logs must stay on your infrastructure",
                },
                {
                  label: "Check first",
                  text: "Server or Kubernetes capacity; some products need GPUs",
                },
              ],
            },
            {
              icon: "Code",
              title: "API Integration",
              text: {
                text: "Your application sends prompts and answers to a security API before acting on them.",
              },
              rows: [
                {
                  label: "Choose this when",
                  text: "Your developers can change the application",
                },
                {
                  label: "Check first",
                  text: "Developer time to add the checks to each app",
                },
              ],
            },
            {
              icon: "Network",
              title: "Network-Level Inspection",
              text: {
                text: "AI traffic is inspected as it passes through the network.",
              },
              rows: [
                {
                  label: "Choose this when",
                  text: "You can’t change the application code",
                },
                {
                  label: "Check first",
                  text: "All AI traffic must pass the inspection point",
                },
              ],
            },
          ],
        },
      ],
      after: [
        {
          kind: "checks",
          title: "What Shapes the Cost",
          text: "Licensing depends on the product and is usually charged by subscription or usage, with setup and support quoted as separate items.",
          checks: [
            "Number of AI applications and agents",
            "Volume of prompts or tokens inspected",
            "Deployment model",
            "Modules needed, such as runtime protection or red teaming",
            "Setup and support scope",
          ],
        },
      ],
    },
    {
      type: "logos",
      label: "AI Security Partners",
      logos: [
        partnerLogo("fortinet-logo.svg", "Fortinet logo"),
        partnerLogo("sophos-logo.svg", "Sophos logo"),
        partnerLogo("palo-alto-networks-logo.png", "Palo Alto Networks logo"),
        partnerLogo("microsoft-logo.png", "Microsoft logo"),
        {
          ...partnerLogo("cisco-logo.svg", "Cisco logo"),
          className:
            "h-[30px] lg:h-[38px] 3xl:h-[44px] max-w-full object-contain mx-auto",
        }, // Cisco reads small at the shared height
        partnerLogo("cloudflare-logo.svg", "Cloudflare logo"),
      ],
      logoClass:
        "h-[20px] lg:h-[26px] 3xl:h-[30px] max-w-full object-contain mx-auto", // wide wordmarks: shorter than the default logo strip
    },
    {
      id: "ai-solutions",
      type: "choices",
      head: {
        tag: "AI security brands in Dubai",
        heading: "Compare\nAI Security Brands",
        highlightLast: 3,
        subhead:
          "Brands take different approaches: a self-hosted gateway, a cloud service, an API or controls inside products you already run.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              partner: "Partner",
              title: "Fortinet FortiAIGate",
              text: {
                text: "A self-hosted AI security gateway that sits between your apps, agents, models and MCP tools.",
              },
              rows: [
                {
                  label: "Forms",
                  text: "Self-hosted gateway on Kubernetes, running on bare metal, KVM or VMware ESXi; GPU requirements confirmed during sizing",
                },
                {
                  label: "What it protects",
                  text: "Prompts, responses and MCP tool calls: prompt injection and jailbreak detection, detection and redaction of personal data, plus budgets and rate limits",
                },
                {
                  label: "Often a fit when",
                  text: "You want AI inspection to run in your own environment, or you already run FortiGate",
                  blue: true,
                },
              ],
            },
            {
              logo: partnerLogo("sophos-logo.svg", "Sophos logo"),
              partner: "Partner",
              title: "Sophos AI Defense",
              text: {
                text: "Sophos AI Defense discovers and controls staff use of AI tools, including unapproved ones. It does not protect AI applications you develop.",
              },
              rows: [
                {
                  label: "Forms",
                  text: "Part of Sophos Fusion, extending Sophos Endpoint, Sophos Firewall, Workspace Protection and MDR; licensing confirmed in your quotation",
                },
                {
                  label: "What it protects",
                  text: "Staff use of AI tools: identifies approved and unapproved AI services, and applies policies that allow, warn about or block them",
                },
                {
                  label: "Often a fit when",
                  text: "You already use Sophos EDR, XDR or MDR and need to manage staff use of AI",
                  blue: true,
                },
              ],
            },
            {
              logo: partnerLogo(
                "palo-alto-networks-logo.png",
                "Palo Alto Networks logo",
              ),
              partner: "Partner",
              title: "Prisma AIRS AI Runtime Security",
              text: {
                text: "Palo Alto Networks’ runtime protection for AI apps and agents, part of the Prisma AIRS platform.",
              },
              rows: [
                {
                  label: "Forms",
                  text: "Network Intercept (software firewall, no code changes) or API Intercept (REST API or Python SDK)",
                },
                {
                  label: "What it protects",
                  text: "Prompts, responses and agent traffic: prompt injection, sensitive data leakage, malicious output and agent attacks",
                },
                {
                  label: "Often a fit when",
                  text: "You run Palo Alto Networks firewalls, or your developers can add API checks to the app",
                  blue: true,
                },
              ],
            },
            {
              logo: partnerLogo("microsoft-logo.png", "Microsoft logo"),
              partner: "Partner",
              title: "Azure AI Content Safety & Defender for Cloud",
              text: {
                text: "Microsoft’s controls for AI apps on Azure: Prompt Shields screens inputs and Defender for Cloud raises AI threat alerts.",
              },
              rows: [
                {
                  label: "Forms",
                  text: "Azure service API (Prompt Shields) plus the Defender for AI Services plan",
                },
                {
                  label: "What it protects",
                  text: "Apps on Azure AI services: jailbreak attempts, indirect prompt injection in documents, and alerts for data leakage and credential theft",
                },
                {
                  label: "Often a fit when",
                  text: "Your AI apps already run on Microsoft Azure",
                  blue: true,
                },
              ],
            },
            {
              logo: partnerLogo("cisco-logo.svg", "Cisco logo"),
              partner: "Partner",
              title: "Cisco AI Defense",
              text: {
                text: "Cisco’s AI security platform: AI inventory, supply chain checks, red teaming and runtime protection.",
              },
              rows: [
                {
                  label: "Forms",
                  text: "Cloud-delivered service or hybrid deployment, plus a Python SDK for AI agents",
                },
                {
                  label: "What it protects",
                  text: "Prompts, responses, agent actions and MCP tool calls: prompt injection, denial of service, malicious URLs, leakage of personal and card data, harmful content",
                },
                {
                  label: "Often a fit when",
                  text: "Your network is built on Cisco and you want AI checks managed alongside it",
                  blue: true,
                },
              ],
            },
            {
              logo: partnerLogo("cloudflare-logo.svg", "Cloudflare logo"),
              partner: "",
              title: "Cloudflare AI Security for Apps",
              text: {
                text: "AI detections added to Cloudflare WAF, previously called Firewall for AI.",
              },
              rows: [
                {
                  label: "Forms",
                  text: "Cloud, inline on Cloudflare’s network; a paid add-on on the Enterprise plan",
                },
                {
                  label: "What it protects",
                  text: "Prompts sent to your AI endpoints: prompt injection, personal data, unsafe topics and topics you define",
                },
                {
                  label: "Often a fit when",
                  text: "Your public AI app already sits behind Cloudflare",
                  blue: true,
                },
              ],
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure which brand fits?",
          text: "Share a few details about your AI environment, and a GS IT security engineer will advise on a suitable option.",
          buttons: [
            { text: "Ask for a recommendation", shortText: "Recommendation", href: QUOTE, hideUrl: true },
          ],
          fitButtons: true, // phones: the label swaps to its shortText instead of wrapping
        },
      ],
    },
    {
      id: "client-reviews",
      type: "reviews",
      only: ["Likhitha Sudarsanan", "Sreejesh Sasikumar"],
      head: {
        tag: "Client reviews",
        heading: "Trusted by\n1,500+ UAE Businesses",
        highlightLast: 3,
        subhead: "",
      },
    },
    {
      id: "why-gs-it",
      type: "overview",
      head: {
        tag: "Why GS IT",
        heading: "AI Security That Fits\nthe Security You Run",
        highlightLast: 4,
        subhead:
          "AI security works best when it fits the network and application security you already have.",
      },
      layout: "row",
      tiles: [
        {
          variant: "dark",
          icon: "Layers",
          title: "Complete IT security approach",
          dim: "",
          text: [
            "We look at your network, firewall, WAF and AI layer together.",
          ],
          list: [
            "Policies that don’t overlap or leave gaps",
            "One team for network and AI security",
          ],
        },
        {
          variant: "light",
          icon: "SlidersHorizontal",
          title: "Multi-brand options",
          dim: "",
          text: [
            "We work with several AI security brands, so the recommendation follows your setup.",
          ],
          list: [
            "Platform chosen for where your AI runs",
            "Fits the security tools you already use",
          ],
        },
        {
          variant: "light",
          icon: "Wrench",
          title: "Implementation & integration",
          dim: "",
          text: [
            "We deploy the platform and connect it to your AI applications.",
          ],
          list: [
            "Policies tested before enforcement",
            "Costs broken down by item",
          ],
        },
        {
          variant: "light",
          icon: "MapPin",
          title: "Dubai-based IT support",
          dim: "",
          text: ["A local team at SIT Tower, Dubai Silicon Oasis."],
          list: [
            "Consultation and deployment in Dubai and the UAE",
            "Support scope agreed in your proposal",
          ],
        },
      ],
    },
    {
      id: "ai-related",
      type: "blocks",
      head: {
        tag: "Related security services",
        heading: "Complete Your\nSecurity Layers",
        highlightLast: 2,
        subhead:
          "AI application security protects your AI apps and agents. These services cover your network, cloud and web applications.",
      },
      after: [
        {
          kind: "links",
          columns: 4,
          items: [
            {
              title: "Next-Generation Firewall",
              text: "Protects office and data center networks from intrusions.",
              href: "/next-generation-firewall",
              more: "Explore NGFW",
            },
            {
              title: "Cloud Firewall",
              text: "Network security for Microsoft Azure, AWS and private cloud.",
              href: "/cloud-firewall",
              more: "Explore cloud firewall",
            },
            {
              title: "Web Application Firewall",
              text: "Protection for websites, portals and APIs against web attacks and bad bots.",
              href: "/web-application-firewall-dubai",
              more: "Explore WAF",
            },
            {
              title: "Cybersecurity Services",
              text: "GS IT’s wider security services for your business.",
              href: "/cyber-security-solutions-dubai",
              more: "Explore cybersecurity",
            },
          ],
          foot: {
            text: "Need ongoing help across your wider IT? See our IT AMC services in Dubai.",
            links: [
              { text: "IT AMC services in Dubai", href: "/it-amc-dubai" },
            ],
          },
        },
      ],
    },
    {
      id: "ai-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "AI Application Security\nQuestions",
        highlightLast: 1,
        subhead: "",
        contact: true,
      },
      left: 8,
      items: [
        {
          question: "How does AI application security work?",
          answer:
            "AI application security protects chatbots, LLM applications and AI agents from threats that target how AI works. It inspects prompts, model responses and agent actions while the application runs. GS IT helps businesses in Dubai assess their AI risks, then choose, deploy and tune the right controls.",
        },
        {
          question: "What is an AI firewall?",
          answer:
            "An AI firewall is a security layer between users, applications and AI models. It reads prompts and responses in context and can detect or block prompt injection, data leaks and unsafe outputs, depending on the product and how it is configured. It is usually software or a cloud service, and it works alongside your network firewall.",
        },
        {
          question:
            "What is the difference between AI application security and LLM security?",
          answer:
            "LLM security focuses on the language model itself and the prompts it receives. AI application security covers the whole application around the model, including connected data, plugins, APIs and agent actions. AI application security platforms usually include LLM protections such as prompt injection detection, so most businesses address both together.",
        },
        {
          question:
            "Is AI application security the same as a WAF or a network firewall?",
          answer:
            "No. A network firewall controls traffic by address, port and application, and a WAF filters web attacks such as SQL injection. Without AI-specific controls, neither can judge what a plain-language prompt asks a model to do. AI application security adds that layer, so you still need your firewall and WAF.",
          links: [
            { text: "network firewall", href: "/next-generation-firewall" },
            { text: "WAF", href: "/web-application-firewall-dubai" },
          ],
        },
        {
          question:
            "Do we need an AI firewall if we already have a Fortinet or Cisco firewall?",
          answer:
            "Usually yes, if you run AI applications. A Fortinet or Cisco network firewall controls traffic but does not judge what a prompt asks an AI model to do. Both brands sell separate AI security products, FortiAIGate and Cisco AI Defense, designed to work alongside their firewall and security platforms.",
        },
        {
          question: "What is prompt injection?",
          answer:
            "Prompt injection is an attack where someone writes instructions that make an AI model ignore its rules. It can be typed into a chatbot or hidden in a document, email or web page the AI reads. Input checks and limits on what the AI can access help reduce the risk.",
        },
        {
          question:
            "Can AI application security stop sensitive company data from being exposed?",
          answer:
            "It helps reduce the risk. Data protection rules detect personal and confidential data in prompts and responses, then redact or block it based on your policy. Detection depends on the platform and how rules are tuned, so GS IT tests policies in monitor mode before blocking starts.",
        },
        {
          question: "How do you protect enterprise AI assistants?",
          answer:
            "We review what data the assistant can reach, then set rules that redact confidential details such as salaries, ID numbers or client information from answers. Input checks help stop users from manipulating the assistant into ignoring its rules. Permissions in the source systems still matter, so we review them too.",
        },
        {
          question: "How do you secure autonomous AI agents?",
          answer:
            "Agents need limits on what they can do, not only on what they say. We restrict which tools each agent may use, check tool calls before they run and, where the platform supports it, hold high-risk actions such as payments or external emails for a person to approve.",
        },
        {
          question: "What infrastructure does AI application security need?",
          answer:
            "Often none of your own, because many solutions are cloud services or software. Some run as a self-hosted gateway on your servers, virtual machines or Kubernetes, which may need suitable compute, including GPUs for some products. The options depend on the brand and product you choose.",
        },
        {
          question: "How much does AI application security cost in Dubai?",
          answer:
            "AI application security cost in Dubai depends on the platform, the deployment type, the applications and agents covered, and the amount of traffic inspected. Most platforms use subscription or usage-based licensing. GS IT reviews your requirements first, then provides an itemized quotation for licensing, setup and support.",
        },
        {
          question:
            "Will AI application security slow down our AI application?",
          answer:
            "Each prompt and response gets an extra inspection step, so some latency is added. Brands design runtime guardrails to keep this low, and the actual effect depends on the platform, deployment and traffic. GS IT runs policies in monitor mode first, so you can check speed and accuracy.",
        },
        {
          question: "Does AI application security cover staff using public AI tools?",
          answer:
            "Partly. AI application security mainly protects AI applications you build or host. Some platforms also discover and control staff use of public AI tools, usually through firewall, endpoint or browser controls. GS IT confirms what your chosen platform covers before you commit.",
        },
        {
          question: "What do you need from us to prepare a quote?",
          answer:
            "Send a short list of your AI applications and agents, where the models are hosted, what data and tools they can reach, and your current firewall or WAF brand. With these details, we can advise whether you need an assessment first or can proceed to implementation, and prepare a detailed proposal to match.",
        },
        {
          question:
            "Which AI application security platform is right for our business?",
          answer:
            "It depends on where your AI runs, whether prompts must stay on your infrastructure and which security brands you already use. GS IT works with AI security products from Fortinet, Palo Alto Networks, Microsoft, Cisco and Cloudflare, and with Sophos for controlling staff AI use, and recommends one after an assessment.",
        },
      ],
      related: {
        label: "Related",
        links: [
          {
            text: "Next-generation firewall solutions",
            href: "/next-generation-firewall",
          },
          { text: "Cloud firewall solutions", href: "/cloud-firewall" },
          {
            text: "Web application firewall services",
            href: "/web-application-firewall-dubai",
          },
          {
            text: "Cybersecurity services",
            href: "/cyber-security-solutions-dubai",
          },
        ],
      },
    },
  ],
  contact: {
    tag: "AI security consultation",
    heading: "Protect Your AI Applications\nBefore They Go Live",
    highlightLast: 4,
    text: "Tell us about the AI applications or agents you run or plan to launch, including the models and data they use.",
    steps: [
      {
        title: "We review your AI setup",
        text: "A GS IT security engineer checks your request and asks follow-up questions.",
      },
      {
        title: "We recommend a starting point",
        text: "An assessment, or implementation of a specific platform.",
      },
      {
        title: "You receive an itemized proposal",
        text: "Licensing, setup and support are listed separately.",
      },
    ],
    image: "/assets/images/cyber-security/cyber-ai-app-security-cta.webp",
    imageAlt:
      "Server racks behind a glass partition in an IT office, with a person at a monitor in the foreground",
    contacts: CONTACTS,
    formId: "ai-quote",
    formTitle: "Request an AI Security Consultation",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "How can we help?",
      empty: "Select an option",
      options: [
        "AI security assessment",
        "AI security solution implementation",
        "Not sure yet",
      ],
    },
    messageLabel: "Which AI applications do you want to protect?",
    messagePlaceholder:
      "For example: Customer chatbot on Azure OpenAI with access to our order system. We use FortiGate firewalls.",
    tallMessageOnPhones: true, // phones: the example text runs to 4 lines
    submit: "Submit request",
  },
  // Schema from the SEO handoff. ProfessionalService is printed once by the site layout (BUSINESS_ID points to it).
  // The WebPage and Service images are added by Index.tsx from the share image (the mobile banner), so they follow the banner.
  // The FAQPage questions are filled from the visible FAQ (solutionJsonLd).
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: [],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${LIVE}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Application Security in Dubai",
          item: PAGE_URL,
        },
      ],
    },
    // Service schema from the "Service and OfferCatalog schema code - 25 Dec" doc (url on the live domain, provider points at the shared ProfessionalService)
    serviceSchema({
      path: "/ai-application-security-dubai",
      name: "AI Application Security Solutions in Dubai",
      alternateName: "AI Firewall",
      serviceType: "AI Application Security",
      category: "Cybersecurity Services",
      description:
        "GS IT assesses AI applications in Dubai and the UAE, then deploys and tunes guardrails that can detect and block prompt injection and data leaks in chatbots, assistants and AI agents.",
      audience: { audienceType: "Businesses using AI chatbots, LLM applications and AI agents" },
    }),
  ],
};
