import React from 'react';
import { motion } from 'framer-motion';
import heroImg from './images/HeroImg.jpg';

const experience = [
  {
    company: 'Tiger Analytics · Client: PepsiCo', logos: [['Tiger Analytics','/logos/tiger.png'],['PepsiCo','/logos/pepsico.png']], role: 'GenAI Engineer — Project PepGenX 2.0 | AI Observability', date: 'Oct 2026 — Present', place: 'Dallas, TX',
    points: [
      'End-to-end GenAI platform for creating agents, tools, and MCP servers and deploying them dev-to-QA-to-prod. Repo cloner cloned a template to GitHub for local build, with cloud and evaluation metrics preconfigured by agent/tool/MCP type; branch pushes triggered QA/prod pipelines with Apigee proxy URLs, evaluations, and red-teaming.',
      'Created 4 LLM-as-a-judge orchestrator metrics in EaaS (Evaluation as a service) using FastAPI and Azure OpenAI',
      'Instrumented a Temporal worker (LangGraph, A2A, MCP) with OpenTelemetry across 3 agents, streaming spans through producer and consumer OTel collectors via Kafka into Arize on Kubernetes',
      'Established 11 RAG, safety and tool-calling evaluators on golden datasets, building a custom tool-output judge that caught 100% of injected tool errors',
      'Implemented automated red-team CI gates with Promptfoo and GitHub Actions, fixing a system-prompt leak to reach 13/13 passing adversarial tests',
      'Deployed 5 containerized AI agents to Azure Kubernetes Service with Helm, Argo CD, GitOps and Claude Code',
    ],
  },
  {
    company: 'Tiger Analytics · Client: McKesson', logos: [['Tiger Analytics','/logos/tiger.png'],['McKesson','/logos/mckesson.png']], role: 'Forward Deployed Engineer — Project WAC AI | Onshore US Team Lead', date: 'May 2026 — Oct 2026', place: 'Dallas, TX',
    points: [
      'Built a 4-agent GPT-4o pipeline on Azure AI Foundry, automating end-to-end WAC pricing classification across 100+ weekly Salesforce cases',
      'Architected Azure Logic App workflows with 6-path deduplication & dynamic SOQL queries, routing payloads to Azure Function Apps for durable orchestration',
      'Engineered 10+ LLM classification prompts with Azure Document Intelligence OCR, achieving 90%+ confidence across 5+ pharmaceutical pricing document formats',
      'Designed Azure SQL pipelines with NDC/UPC validation across 4 agents, enabling automated MuleSoft API submission of pricing metadata',
    ],
  },
  {
    company: 'BalanX-Bio', logos: [['BalanX-Bio',null]], role: 'AI Engineer — Multimodal Agentic Systems & Cloud Deployment', date: 'Jan 2026 — Apr 2026', place: 'East Lansing, MI',
    points: [
      'Developed patent-pending multimodal LLM agents fusing biosensor/genomic embeddings across a 12-layer architecture; hallucinations reduced to <2%',
      'Constructed RAG pipelines with LangChain, FAISS & AWS (S3/EC2) integrating structured/unstructured inputs for multi-agent responses; reduced latency by 32%',
      'Launched 3+ real-time inference systems on AWS & Vertex AI via Docker, cutting deployment time by 60% across agentic workflows',
    ],
  },
  {
    company: 'BrownTape Technologies', logos: [['BrownTape',null]], role: 'AI & Data Engineer — B2B eCommerce Automation', date: 'Aug 2022 — Mar 2023', place: 'Goa, India',
    points: [
      'Reduced stockouts by 27% and improved SLA compliance by 16–20% using ARIMA, Prophet, LSTM & Vertex AI with LLM-assisted demand planning over 8.3M+ orders',
      'Enhanced efficiency by 24% via LangChain recommendation agents with FAISS across 8M+ orders; deployed Flask APIs on AWS with agent-assisted monitoring',
      'Increased productivity by 14% via Dockerized ML pipelines & PostgreSQL/Snowflake ETL with SQL-validated reporting across large-scale financial datasets',
    ],
  },
];
const projects = [
  ['RentLore', 'Lead Engineer (GenAI & Agentic Systems)', 'LangChain + FastAPI RAG chatbot using OpenAI LLMs, embedding ~300 landlord reviews into FAISS/MongoDB; boosted grounding by ~25% and cut entity hallucinations by ~60% via Fuzzy Levenshtein disambiguation.'],
  ['Scoutify', 'Syracuse University', 'Processed 3.6K+ YouTube API data points across 5M+ artists; forecasting models with Cursor, Gemini 1.5 Pro & LangChain, improving content decisions by 80% with automated PDF reports.'],
];
const skills = [
  ['Programming', 'Python · SQL · SOQL · R · C++ · C · Bash'],
  ['GenAI & Agents', 'GPT-4o · Azure OpenAI · Claude · LangChain · LangGraph · MCP · A2A · RAG · Prompt Engineering'],
  ['Evaluation & Observability', 'LLM-as-a-judge · Promptfoo · Red-teaming · OpenTelemetry · Kafka · Arize · MLflow'],
  ['Cloud & DevOps', 'Azure AKS · AWS · GCP Vertex AI · Docker · Kubernetes · Helm · Argo CD · GitHub Actions'],
  ['Data', 'PostgreSQL · MongoDB · Snowflake · Azure SQL · FAISS · Databricks · Palantir Foundry'],
  ['ML', 'TensorFlow · PyTorch · Scikit-learn · Keras · HuggingFace · ARIMA · Prophet · LSTM'],
];
const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: .55 } };

export default function App() {
  return <div className="site">
    <header className="nav">
      <a className="brand" href="#top">AK<span>.</span></a>
      <nav><a href="#work">Work</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav>
      <a className="navCta" href="mailto:anishkuvelkar88@gmail.com">Hire me</a>
    </header>
    <main id="top">
      <section className="hero">
        <motion.div {...fade} className="heroCopy">
          <p className="eyebrow">GenAI & Agentic AI Engineer · Production Agents · Evaluation · Observability</p>
          <h1>I build production AI agents people can trust.</h1>
          <p className="lead">I’m Anish Kuvelkar. At PepsiCo, I work on PepGenX 2.0 — a platform for creating agents, tools, and MCP servers, then deploying them dev-to-QA-to-prod with evaluation as a service, observability, and red-teaming built in.</p>
          <div className="actions"><a className="primary" href="#work">See impact</a><a className="secondary" href="/Anish_Kuvelkar_Resume.pdf" download>Download resume</a><a className="secondary" href="https://github.com/anishkuvelkar" target="_blank" rel="noreferrer">GitHub</a><a className="secondary" href="https://www.linkedin.com/in/anishkuvelkar" target="_blank" rel="noreferrer">LinkedIn</a></div>
        </motion.div>
        <motion.div {...fade} className="portrait"><img src={heroImg} alt="Anish Kuvelkar" /><div className="badge">PepGenX 2.0<br/><b>Evaluation · Observability · Red-teaming</b></div></motion.div>
      </section>

      <section className="section pepsi">
        <motion.div {...fade}><p className="eyebrow">PepsiCo · PepGenX 2.0</p><h2>What I built at PepsiCo.</h2></motion.div>
        <div className="cards">
          <motion.article {...fade} className="card"><p>Platform</p><h3>Agents, tools & MCP servers</h3><span>PepGenX 2.0 is an end-to-end GenAI platform where PepsiCo teams create agents, tools, and MCP servers and deploy them through development, QA, and production. The repo cloner cloned a template to GitHub, developers pulled it locally, and cloud plus evaluation metrics were preconfigured based on whether an agent, tool, or MCP server was being created.</span></motion.article>
          <motion.article {...fade} className="card"><p>Deployment pipeline</p><h3>Branch → QA → Prod</h3><span>There was no form. We built locally and pushed to different branches, triggering pipelines with Apigee proxy URLs. We tested first in QA using the agent/tool/MCP Apigee URL; when it worked properly, we pushed to production, where another pipeline ran different evaluations and red-teaming and produced another Apigee URL.</span></motion.article>
          <motion.article {...fade} className="card"><p>My role</p><h3>Evaluation as a service</h3><span>I worked on red-teaming and evaluation as a service: setting up LLM judges, creating new metric cards, and building evaluation into the deployment pipeline. I created 4 LLM-as-a-judge orchestrator metrics in EaaS using FastAPI and Azure OpenAI.</span></motion.article>
          <motion.article {...fade} className="card"><p>Observability</p><h3>OpenTelemetry + Kafka</h3><span>I instrumented a Temporal worker using LangGraph, A2A, and MCP with OpenTelemetry across 3 agents, streaming spans through producer and consumer OTel collectors via Kafka into Arize on Kubernetes.</span></motion.article>
          <motion.article {...fade} className="card"><p>Quality gates</p><h3>Evaluators & red-teaming</h3><span>I established 11 RAG, safety, and tool-calling evaluators on golden datasets, including a custom tool-output judge. I implemented automated red-team CI gates with Promptfoo and GitHub Actions and fixed a system-prompt leak.</span></motion.article>
          <motion.article {...fade} className="card"><p>Production</p><h3>Azure Kubernetes Service</h3><span>I deployed 5 containerized AI agents to Azure Kubernetes Service with Helm, Argo CD, GitOps, and Claude Code, as part of a fixed 20-week project timeline.</span></motion.article>
        </div>
      </section>
      <section className="logoStrip"><span>Experience with</span><span className="logoChip"><img src="/logos/pepsico.png" alt="PepsiCo logo" />PepsiCo</span><span className="logoChip"><img src="/logos/mckesson.png" alt="McKesson logo" />McKesson</span><span className="logoChip"><img src="/logos/tiger.png" alt="Tiger Analytics logo" />Tiger Analytics</span><span className="logoChip"><b>B</b>BalanX-Bio</span><span className="logoChip"><b>B</b>BrownTape</span><span className="logoChip"><img src="/logos/syracuse.png" alt="Syracuse University logo" />Syracuse</span></section><section className="strip"><span>Python 5 yrs</span><span>SQL 5 yrs</span><span>Docker 3 yrs</span><span>LangGraph</span><span>Azure</span><span>Kubernetes</span><span>MCP</span><span>OpenTelemetry</span></section>

      <section id="work" className="section">
        <motion.div {...fade}><p className="eyebrow">Experience</p><h2>Most recent first. Exact impact.</h2></motion.div>
        <div className="timeline">{experience.map(job => <motion.article {...fade} className="job" key={job.company+job.date}>
          <div className="jobMeta"><span>{job.date}</span><span>{job.place}</span></div>
          <div><h3>{job.role}</h3><p className="company">{job.company}</p><div className="logos">{job.logos.map(([name,src]) => <span className="logoChip" key={name}>{src ? <img src={src} alt={name + " logo"} /> : <b>{name[0]}</b>}{name}</span>)}</div><ul>{job.points.map(p => <li key={p}>{p}</li>)}</ul></div>
        </motion.article>)}</div>
      </section>

      <section id="projects" className="section">
        <motion.div {...fade}><p className="eyebrow">Projects</p><h2>Built, measured, shipped.</h2></motion.div>
        <div className="cards">{projects.map(([name,role,text]) => <motion.article {...fade} className="card" key={name}><p>{role}</p><h3>{name}</h3><span>{text}</span></motion.article>)}</div>
      </section>

      <section id="skills" className="section">
        <motion.div {...fade}><p className="eyebrow">Skills</p><h2>GenAI systems, end to end.</h2></motion.div>
        <div className="skillGrid">{skills.map(([k,v]) => <motion.div {...fade} className="skill" key={k}><h3>{k}</h3><p>{v}</p></motion.div>)}</div>
      </section>

      <section className="section split">
        <motion.div {...fade}><p className="eyebrow">Education</p><h2>Syracuse + Goa.</h2><p className="muted">M.S. Computer Engineering, Syracuse University (2023–2025). B.E. Computer Engineering, Goa College of Engineering (2018–2022).</p></motion.div>
        <motion.div {...fade} className="quote">“Agent demos are easy. Production trust is the product.”</motion.div>
      </section>

      <section id="contact" className="contact">
        <p className="eyebrow">Next role</p><h2>Let’s build reliable agents.</h2>
        <p>Open to GenAI, forward-deployed, AI platform, and ML engineering roles.</p>
        <div className="actions center"><a className="primary" href="/Anish_Kuvelkar_Resume.pdf" download>Download resume</a><a className="secondary" href="mailto:anishkuvelkar88@gmail.com">anishkuvelkar88@gmail.com</a><a className="secondary" href="tel:+16802079450">+1 (680) 207-9450</a></div>
      </section>
    </main>
    <footer>© {new Date().getFullYear()} Anish Kuvelkar · GenAI & Agentic AI Engineer</footer>
  </div>;
}
