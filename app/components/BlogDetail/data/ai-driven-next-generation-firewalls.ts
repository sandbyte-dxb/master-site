import type { BlogPostContent } from "../types";

// Blog 26: visible content, converted from the handoff page 26-ai-driven-next-generation-firewalls.html. The SEO is in ../seo/ai-driven-next-generation-firewalls.seo.ts
export const aiDrivenNextGenerationFirewalls: BlogPostContent = {
  "slug": "ai-driven-next-generation-firewalls",
  "category": "Cybersecurity",
  "title": [
    "How to Choose a",
    "Next-Generation Firewall"
  ],
  "hero": {
    "src": "/assets/images/blog/ai-driven-next-generation-firewalls/hero.jpg",
    "alt": "Network switches and firewall with cables in a rack",
    "width": 1856,
    "height": 654,
    "position": "55% 50%"
  },
  "card": {
    "src": "/assets/images/blog/ai-driven-next-generation-firewalls/card.jpg",
    "width": 1016,
    "height": 636
  },
  "listing": {
    "src": "/assets/images/blog/ai-driven-next-generation-firewalls/listing.jpg",
    "width": 493,
    "height": 326,
    "alt": "Close-up of network cables plugged into a rack-mounted switch"
  },
  "dek": "Size for real inspection performance, understand what the subscriptions cover and ask for evidence behind AI claims.",
  "date": "2026-12-11",
  "readTime": "3 min",
  "author": "GS IT",
  "answer": {
    "heading": "The Short Answer",
    "html": "<p>Choose a next-generation firewall (NGFW) based on four factors: where it will be deployed, its real speed with your security features turned on, what its subscriptions cover over the contract and who supports it. Speeds quoted in product datasheets are often measured with security inspection turned off, so real-world performance is usually lower. Ask for threat protection and Transport Layer Security (TLS) inspection throughput, and ask vendors to show evidence for any AI claims, such as independent test results.</p>"
  },
  "takeaways": {
    "heading": "Key Takeaways",
    "items": [
      "Size the firewall based on threat protection and TLS inspection throughput.",
      "Subscriptions decide which protections are active; budget for the full term.",
      "Plan for high availability, management and logging from the start.",
      "Treat AI claims as marketing until a vendor shows independent evidence."
    ]
  },
  "body": "<h2 id=\"1-deployment-model\">1. Deployment Model</h2>\n<div aria-label=\"Table\" class=\"tbl\" role=\"region\" tabindex=\"0\"><table class=\"c3\">\n<tr><th scope=\"col\">Model</th><th scope=\"col\">Location</th><th scope=\"col\">Suits</th></tr>\n<tr><td>Hardware appliance</td><td>Office or data center edge</td><td>Sites with local servers or heavy internet use</td></tr>\n<tr><td>Virtual firewall</td><td>Private cloud or Azure</td><td>Protecting cloud workloads</td></tr>\n<tr><td>Cloud-delivered (SASE/SSE)</td><td>Provider's cloud</td><td>Remote users and many small branches</td></tr>\n<tr><td>Branch with software-defined wide area network (SD-WAN)</td><td>Each branch</td><td>Multi-site businesses needing secure links</td></tr>\n</table></div>\n<h2 id=\"2-size-for-real-performance\">2. Size for Real Performance</h2>\n<p>Product datasheets often lead with firewall throughput, which vendors typically measure with inspection turned off. Once you turn on intrusion prevention, malware protection, application control and TLS inspection, throughput can fall considerably. Size the firewall based on:</p>\n<ul class=\"pt\">\n<li><strong>Threat protection throughput</strong>, with all the features you plan to use enabled.</li>\n<li><strong>TLS inspection throughput</strong>, since most web traffic is now encrypted.</li>\n<li><strong>Virtual private network (VPN) throughput and concurrent users</strong> for remote access.</li>\n<li><strong>Growth headroom</strong> for the life of the device, often around five years.</li>\n</ul>\n<p>Base the numbers on current bandwidth and peak usage, with room for growth.</p>\n<h2 id=\"3-subscriptions\">3. Subscriptions</h2>\n<ul class=\"pt\">\n<li>Know what each bundle includes: intrusion prevention system (IPS), antimalware, web filtering, sandboxing, application control.</li>\n<li>Budget subscriptions for the full term.</li>\n<li>Check what happens if a subscription lapses, since many features stop working.</li>\n</ul>\n<h2 id=\"4-support-and-lifecycle\">4. Support &amp; Lifecycle</h2>\n<ul class=\"pt\">\n<li>Vendor hardware replacement terms and local partner support.</li>\n<li>End-of-sale and end-of-support dates for the model.</li>\n<li>Firmware update cadence and how critical fixes are delivered.</li>\n<li>High availability: a second unit for sites that cannot go offline.</li>\n<li>Central management and logging for multi-site estates.</li>\n</ul>\n<h2 id=\"5-replacing-legacy-hardware\">5. Replacing Legacy Hardware</h2>\n<ul class=\"pt\">\n<li>Export and review existing rules. Remove unused and overly broad rules before migration.</li>\n<li>Document VPNs, network address translation (NAT), routing and integrations.</li>\n<li>Plan a cutover window and rollback.</li>\n<li>Test critical applications and remote access after cutover.</li>\n</ul>\n<h2 id=\"6-ask-for-evidence-behind-ai-claims\">6. Ask for Evidence Behind AI Claims</h2>\n<p>Many vendors describe AI-driven detection. Some features help, such as cloud-based analysis of unknown files, while others are existing features under a new name. Ask vendors these questions:</p>\n<ul class=\"pt\">\n<li>What does the AI do, and which threats does it catch that signatures miss?</li>\n<li>Is there independent test evidence?</li>\n<li>Is the feature included or a paid add-on?</li>\n<li>Does it send data to the cloud, and where is it processed?</li>\n</ul>\n<p>GS IT designs and manages <a href=\"/next-generation-firewall\">next-generation firewalls</a> across vendors, including Fortinet, Sophos, Palo Alto Networks and Cisco, so we can match each site to the brand that suits it.</p>",
  "faq": {
    "tag": "FAQs",
    "heading": "Frequently Asked Questions",
    "id": "faq",
    "items": [
      {
        "question": "Why is real firewall throughput lower than the datasheet?",
        "answer": "Headline figures are often measured with inspection off, and security features such as IPS and TLS inspection reduce throughput."
      },
      {
        "question": "Do we need TLS inspection?",
        "answer": "Most web traffic is now encrypted, so without it the firewall cannot inspect much content. Plan exceptions for banking, health and services that break under inspection."
      },
      {
        "question": "How long does a firewall last?",
        "answer": "Most firewalls last around five years, depending on growth and the vendor's support dates."
      },
      {
        "question": "Do we need two firewalls?",
        "answer": "If the site cannot tolerate an outage, a high-availability pair avoids a single point of failure."
      }
    ]
  },
  "sources": {
    "heading": "Sources Checked",
    "items": [
      "<a href=\"https://transparencyreport.google.com/https/overview\" rel=\"nofollow noopener\">Google Transparency Report: HTTPS encryption on the web</a>"
    ]
  },
  "toc": [
    {
      "id": "1-deployment-model",
      "label": "Deployment Model"
    },
    {
      "id": "2-size-for-real-performance",
      "label": "Size for Real Performance"
    },
    {
      "id": "3-subscriptions",
      "label": "Subscriptions"
    },
    {
      "id": "4-support-and-lifecycle",
      "label": "Support & Lifecycle"
    },
    {
      "id": "5-replacing-legacy-hardware",
      "label": "Replacing Legacy Hardware"
    },
    {
      "id": "6-ask-for-evidence-behind-ai-claims",
      "label": "Ask for Evidence Behind AI Claims"
    },
    {
      "id": "faq",
      "label": "Frequently Asked Questions"
    }
  ],
  "service": {
    "kicker": "Service",
    "heading": "Next-Generation Firewalls",
    "text": "Vendor-neutral NGFW design, deployment and management across major brands.",
    "cta": {
      "text": "See NGFW",
      "href": "/next-generation-firewall"
    }
  },
  "cta": {
    "heading": "Firewall due for replacement?\nSize it on real traffic.",
    "text": "We will review your current firewall load and requirements and compare options across vendors.",
    "buttons": [
      {
        "text": "Get a firewall sizing",
        "href": "/contact-it-services-dubai",
        "variant": "white"
      },
      {
        "text": "See NGFW",
        "href": "/next-generation-firewall",
        "variant": "line"
      }
    ]
  },
  "keepReading": [
    "azure-firewall-for-windows-virtual-desktop-protection",
    "ransomware-in-uae-prepare-for-ai-powered-cyberattacks",
    "voip-security-why-office-calls-are-cyber-targets"
  ]
};
