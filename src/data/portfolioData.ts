export type EngagementCategory =
  | 'All'
  | 'Data Platforms'
  | 'Audit Analytics'
  | 'Applied AI'
  | 'Scale Systems';

export interface Engagement {
  id: string;
  index: string;
  title: string;
  organization: string;
  domain: string;
  category: Exclude<EngagementCategory, 'All'>;
  period: string;
  summary: string;
  description: string;
  technologies: string[];
}

export interface ExperienceRole {
  id: string;
  company: string;
  location: string;
  progression: string;
  period: string;
  highlights: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  location: string;
  credential: string;
  period: string;
}

export interface CredentialEntry {
  id: string;
  title: string;
  issuer: string;
  type: 'Certification' | 'Recognition';
}

export interface CapabilityGroup {
  id: string;
  label: string;
  items: string[];
}

export const RESUME_PDF_PATH = '/assets/aistudio/HrishikeshTonge2026_b58ccb6e.pdf';
export const RESUME_DOWNLOAD_NAME = 'Hrishikesh_Tonge_Resume_2026.pdf';

export const PROFILE = {
  name: 'Hrishikesh Tonge',
  role: 'Consultant · Analytics, Data and AI',
  location: 'Mumbai, Maharashtra, India',
  email: 'hrishikeshtonge@gmail.com',
  phone: '+91 9004597959',
  linkedinUrl: 'https://www.linkedin.com/in/hrishikesh-tonge-b086b2171',
  linkedinLabel: 'linkedin.com/in/hrishikesh-tonge-b086b2171',
  hackerrankUrl: 'https://www.hackerrank.com/hrishikeshtonge',
  hackerrankLabel: 'hackerrank.com/hrishikeshtonge',
  headline: 'Engineering data systems that scale, and AI you can trust.',
  summary:
    'Consultant with 4+ years in data engineering and audit analytics. Builds PySpark/Databricks and Snowflake/dbt pipelines on SAP/Oracle ERP data, and applies GenAI (RAG, Azure OpenAI) on top of governed, deterministic outputs.',
};

export const CATEGORIES: EngagementCategory[] = [
  'All',
  'Data Platforms',
  'Audit Analytics',
  'Applied AI',
  'Scale Systems',
];

export const ENGAGEMENTS: Engagement[] = [
  {
    id: 'ey-pharma-cmc-dbt',
    index: '01',
    title: 'Pharma CMC Data Models on Snowflake and dbt',
    organization: 'Ernst & Young India',
    domain: 'Life Sciences · Governance',
    category: 'Data Platforms',
    period: '2024 – Present',
    summary:
      'Governed dbt models translating pharma Chemistry, Manufacturing & Controls (CMC) scientist requirements into production.',
    description:
      'Developed and maintained dbt models on Snowflake for pharma Chemistry, Manufacturing & Controls (CMC) data, translating scientist requirements into governed, production-ready changes tracked in Jira.',
    technologies: ['Snowflake', 'dbt', 'SQL', 'Data Quality', 'Jira'],
  },
  {
    id: 'ey-erp-audit-exceptions',
    index: '02',
    title: 'SAP and Oracle ERP Audit Exception-Detection Pipelines',
    organization: 'Ernst & Young India',
    domain: 'Automotive & Agro-Chemical · Internal Audit',
    category: 'Audit Analytics',
    period: '2024 – Present',
    summary:
      'Reusable parameterized PySpark pipelines encoding three-way matching, SoD conflicts, and Benford’s Law anomalies.',
    description:
      'Engineered scalable PySpark exception-detection pipelines on SAP/Oracle ERP data for automotive and agro-chemical clients, with reusable parameterized functions encoding audit algorithms (three-way matching, Segregation of Duties conflicts, Benford’s Law anomalies) and embedded data-quality checks.',
    technologies: ['PySpark', 'SAP', 'Oracle ERP', 'Audit Analytics (P2P, O2C, H2R, R2R)', 'Data Quality'],
  },
  {
    id: 'ey-siam-steel-variance',
    index: '03',
    title: 'SIAM Steel-Rate Procurement Variance Automation',
    organization: 'Ernst & Young India',
    domain: 'Automotive Manufacturing · Procurement',
    category: 'Data Platforms',
    period: '2024 – Present',
    summary:
      'Databricks PySpark/SQL integration of external SIAM steel-rate indices with internal procurement and settlement data.',
    description:
      'Built a PySpark/SQL pipeline on Databricks integrating external SIAM steel-rate indices with internal procurement data, automating price-variance analysis and customer settlement calculations for an automotive manufacturer.',
    technologies: ['Databricks', 'PySpark', 'SQL', 'ETL/ELT'],
  },
  {
    id: 'ey-hr-analytics-databricks',
    index: '04',
    title: 'End-to-End Historical HR Analytics Pipeline',
    organization: 'Ernst & Young India',
    domain: 'Enterprise Workforce · SPLY/YoY Reporting',
    category: 'Data Platforms',
    period: '2024 – Present',
    summary:
      'Replaced a snapshot-only HR data model with historical snapshot accumulation on Databricks and Power BI.',
    description:
      'Designed an end-to-end HR analytics pipeline (headcount, attrition, R&R, L&D, recruitment, manpower cost, compliance) on Databricks using PySpark, REST APIs and Power BI; replaced a snapshot-only data model with historical snapshot accumulation, enabling SPLY/YoY trend reporting.',
    technologies: ['Databricks', 'PySpark', 'REST APIs', 'Power BI', 'Historical Snapshots'],
  },
  {
    id: 'ey-sap-kpi-incremental',
    index: '05',
    title: 'Large-Scale SAP KPI and Incremental Backfill Pipelines',
    organization: 'Ernst & Young India',
    domain: 'Global Manufacturing · Financial KPIs',
    category: 'Audit Analytics',
    period: '2024 – Present',
    summary:
      'Snowflake/dbt incremental models computing inventory ageing, CEBITDA, and revenue without cross-join timeouts.',
    description:
      'Built Snowflake/dbt pipelines computing KPIs (inventory ageing, CEBITDA, revenue) on large-scale SAP data for a global manufacturer; used incremental models and scheduled backfills to eliminate cross-join timeouts.',
    technologies: ['Snowflake', 'dbt', 'Incremental Models', 'SAP', 'SQL'],
  },
  {
    id: 'ey-rag-audit-kri',
    index: '06',
    title: 'RAG Pipeline for PDF Audit Report KRI Extraction',
    organization: 'Ernst & Young India',
    domain: 'Audit Intelligence · Applied GenAI',
    category: 'Applied AI',
    period: '2024 – Present',
    summary:
      'Automated extraction of Key Risk Indicators (KRIs) from PDF audit reports into structured, queryable outputs.',
    description:
      'Built a RAG pipeline (LangChain, FAISS, Azure OpenAI) for PDF-based audit report analysis, automating extraction of Key Risk Indicators (KRIs) into structured, queryable outputs.',
    technologies: ['RAG', 'LangChain', 'FAISS', 'Azure OpenAI', 'Python'],
  },
  {
    id: 'square-yards-scala-widgets',
    index: '07',
    title: 'Real Estate, Mortgage and Consumer Data Widgets in Scala',
    organization: 'Square Yards',
    domain: 'PropTech · Analytical Aggregation',
    category: 'Scale Systems',
    period: 'Oct 2023 – Sep 2024',
    summary:
      'Scalable Scala data widgets aggregating property pricing, bank mortgages, and consumer behavior across India.',
    description:
      'Engineered scalable data widgets in Scala for property pricing, bank mortgages and consumer behavior across major Indian markets, aggregating large-scale datasets to power analytical reporting.',
    technologies: ['Scala', 'Apache Spark', 'Analytical Reporting', 'Large-Scale Aggregation'],
  },
];

export const EXPERIENCE: ExperienceRole[] = [
  {
    id: 'ey-india',
    company: 'Ernst & Young India',
    location: 'Mumbai',
    progression: 'Senior Analyst → Associate Consultant → Consultant',
    period: 'September 2024 – Present',
    highlights: [
      'Developed and maintained dbt models on Snowflake for pharma Chemistry, Manufacturing & Controls (CMC) data, translating scientist requirements into governed, production-ready changes tracked in Jira.',
      'Engineered scalable PySpark exception-detection pipelines on SAP/Oracle ERP data for automotive and agro-chemical clients, with reusable parameterized functions encoding audit algorithms (three-way matching, Segregation of Duties conflicts, Benford’s Law anomalies) and embedded data-quality checks.',
      'Built a PySpark/SQL pipeline on Databricks integrating external SIAM steel-rate indices with internal procurement data, automating price-variance analysis and customer settlement calculations for an automotive manufacturer.',
      'Designed an end-to-end HR analytics pipeline (headcount, attrition, R&R, L&D, recruitment, manpower cost, compliance) on Databricks using PySpark, REST APIs and Power BI; replaced a snapshot-only data model with historical snapshot accumulation, enabling SPLY/YoY trend reporting.',
      'Built Snowflake/dbt pipelines computing KPIs (inventory ageing, CEBITDA, revenue) on large-scale SAP data for a global manufacturer; used incremental models and scheduled backfills to eliminate cross-join timeouts.',
      'Built a RAG pipeline (LangChain, FAISS, Azure OpenAI) for PDF-based audit report analysis, automating extraction of Key Risk Indicators (KRIs) into structured, queryable outputs.',
    ],
  },
  {
    id: 'square-yards',
    company: 'Square Yards',
    location: 'Mumbai',
    progression: 'ML Engineer',
    period: 'October 2023 – September 2024',
    highlights: [
      'Engineered scalable data widgets in Scala for property pricing, bank mortgages and consumer behavior across major Indian markets, aggregating large-scale datasets to power analytical reporting.',
    ],
  },
  {
    id: 'lti',
    company: 'LTI',
    location: 'Mumbai',
    progression: 'Engineer, Cloud and Infrastructure',
    period: 'June 2022 – January 2023',
    highlights: [
      'Cloud and infrastructure engineering supporting enterprise workloads and operational reliability.',
    ],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'cdac-mumbai',
    institution: 'Center for Development of Advanced Computing (CDAC)',
    location: 'Mumbai',
    credential: 'Post Graduate Diploma in Big Data Analytics',
    period: 'March 2023 – September 2023',
  },
  {
    id: 'acpce-mumbai',
    institution: 'A. C. Patil College of Engineering',
    location: 'Mumbai',
    credential: 'B.E. Computer Engineering',
    period: 'August 2018 – May 2022',
  },
];

export const CREDENTIALS: CredentialEntry[] = [
  {
    id: 'databricks-genai',
    title: 'Databricks Certified Generative AI Engineer Associate',
    issuer: 'Databricks',
    type: 'Certification',
  },
  {
    id: 'ey-client-extraordinaire',
    title: 'Client Extraordinaire Award',
    issuer: 'Ernst & Young',
    type: 'Recognition',
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['Python', 'SQL', 'PySpark', 'Scala', 'Snowpark'],
  },
  {
    id: 'data-platforms',
    label: 'Data Platforms',
    items: ['Databricks', 'Snowflake', 'Azure', 'Google BigQuery'],
  },
  {
    id: 'data-engineering',
    label: 'Data Engineering',
    items: ['dbt', 'Apache Spark', 'REST APIs', 'ETL/ELT', 'Data Quality', 'Incremental Models'],
  },
  {
    id: 'genai',
    label: 'GenAI',
    items: ['RAG', 'LangChain', 'FAISS', 'Azure OpenAI'],
  },
  {
    id: 'bi-tools',
    label: 'BI & Tools',
    items: ['Power BI', 'Qlik Sense', 'DBeaver', 'Jira'],
  },
  {
    id: 'erp-domain',
    label: 'ERP / Domain',
    items: ['SAP', 'Oracle', 'Internal Audit Analytics (P2P, O2C, H2R, R2R)'],
  },
  {
    id: 'libs-databases',
    label: 'Libs / Databases',
    items: ['scikit-learn', 'Pandas', 'NumPy', 'MySQL', 'MongoDB', 'MS SQL Server'],
  },
];
