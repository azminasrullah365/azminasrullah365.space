# Portfolio Landing Page Creation Prompt

Copy the prompt below into your preferred AI coding assistant to create or adapt this portfolio.

---

## Prompt

Create a polished, responsive personal portfolio landing page for **Azmi Nasrullah**, an **IT Infrastructure & Operations Manager** based in Indonesia. The audience is hiring managers and senior technology leaders. Present him as an experienced, practical infrastructure leader who takes ownership of secure, reliable operations. Keep every claim grounded in the supplied facts; do not invent credentials, tools, achievements, or expertise.

### Design direction

Build a distinctive, editorial-style portfolio—not a SaaS product or agency website. Use a near-black background, crisp off-white typography, muted slate secondary text, restrained indigo-blue accents, and small lime status details. Use oversized, tightly set headings, fine divider lines, compact monospaced section labels, and generous spacing. The page should feel confident, technical, human, and polished.

At the top, use a minimal pill-shaped identity link and a compact centered navigation. Place the illustrated portrait from `assets/azmi-avatar.webp` in a small circular frame at the top-right; fade and lift it away as the visitor scrolls. On narrow screens, keep the navigation and portrait from crowding or obscuring the content.

### Page structure and content

1. **Hero:** Use the headline “I lead infrastructure. So work keeps moving.” Add the role and location, plus a concise summary: 11+ years of hands-on infrastructure and operations experience across secure, available, multiplatform environments. Create a custom server-rack illustration connected to virtualization, identity, endpoints, network, and an on-premises AI lab. Add a subtle scroll cue.

2. **Approach:** Explain practical ownership across the user, asset, and service lifecycle. Emphasize clear operations, thoughtful security, and sound technology investment.

3. **Operating model:** Create a clear, engaging four-stage infographic titled “From request to restored service.” Give each stage its own visual treatment and concise descriptions:
   - **Plan / Govern:** Statement of Work (SOW), Architecture Review Board (ARB), Change Advisory Board (CAB), Major Change Review (MCR), and validation rings.
   - **People / Assets:** Onboarding, offboarding, user and asset lifecycle, Bring Your Own Device (BYOD), and Corporate-Owned, Business-Only (COBO).
   - **Service / Change:** Service Level Agreement (SLA), change management, Mean Time to Restore (MTTR), and Root Cause Analysis (RCA).
   - **Data / Resilience:** Data retention, backup, and recovery.

   Expand abbreviations on first use. Describe these as operating practices; do not imply participation in formal review boards unless verified. Make the process readable on mobile as well as desktop.

4. **Career:** Present the supplied roles and dates in a clean timeline. Current CV details: IT Infrastructure Manager at Zentara (2025–2026), Senior IT Administrator at Glints (2022–2024), and IT Operations Manager at OnlinePajak (2019–2022). Keep descriptions concise and factual.

5. **Technology environment:** Use icon-led cards with labeled technologies grouped by category: operating systems and endpoints; compute, virtualization, and containers; public cloud; network and security; identity and endpoint management; collaboration and service tools; automation and infrastructure as code; governance and assurance. Include only tools supported by the supplied CV or experience notes. Relevant examples include Windows, Linux, macOS, Hyper-V, Proxmox VE, VMware, Docker, AWS EC2, Google Compute Engine, Azure Virtual Machines, Ubiquiti UniFi, MikroTik, Microsoft Entra, Active Directory, Microsoft Intune, Microsoft Defender, Google Workspace, Microsoft 365, Slack, Jira Service Management, GitHub, GitLab, PowerShell, Bash, Terraform, Ansible, ISO 27001, ISO 27701, ITIL 4, and Microsoft Purview. Adjust the inventory to match the candidate’s confirmed experience; an example list is not a claim of proficiency.

6. **AI learning:** Describe generative AI as an active area of exploration, with developing skills in agentic AI and AI engineering through self-hosted lab projects. State exposure to AI GPU and server infrastructure. Frame on-premises, privacy-conscious AI as a learning focus, not an established enterprise deployment.

7. **Contact:** End with a strong, simple invitation to connect. Add recognizable LinkedIn and GitHub icons to their matching profile links.

### Interaction and implementation

Use subtle scroll-linked movement and fades to create depth without distracting from the content. Respect `prefers-reduced-motion`; keep all copy, navigation, and links accessible to keyboard and screen-reader users. Use semantic HTML, visible focus styles, descriptive image alternatives, and sufficient color contrast.

Implement as a lightweight static site using plain HTML, CSS, and vanilla JavaScript. Avoid frameworks, build steps, external JavaScript libraries, analytics, and unnecessary backend services. Create artwork with inline SVG or CSS where practical. Keep the site fast, responsive, and easy to host on GitHub Pages with a custom domain.

Before delivery, review the page at desktop and mobile widths, proofread every visible label, verify that links point to the intended profiles, and ensure that no unsupported experience claims were introduced.
