export const profile = {
 name: 'Devdeep Goyal',
 email: 'devdeepgoyal@gmail.com',
 github: 'https://github.com/Devdeep0109',
 linkedin: 'https://linkedin.com/in/devdeep-goyal-357b5124b',
 leetcode: 'https://leetcode.com/u/Devdeep_Goyal/',
 resume: '/Devdeep_Goyal_Resume.pdf',
 summary: 'Associate Software Engineer with over one year of experience building backend applications with Java, Spring Boot and PostgreSQL. I work on secure APIs, microservices, production reliability and AI-powered applications using retrieval-augmented generation.',
}
export const experiences = [
 { company:'Vrize', initials:'VR', role:'Associate Software Engineer', dates:'Sep 2025 – Present', type:'Full-time', current:true,
   summary:'Building secure backend applications, reusable engineering components and AI-enabled workflows, while supporting the reliability of enterprise production systems.',
   skills:['Java 21','Spring Boot','Spring Security','REST APIs','PostgreSQL','Hibernate','Keycloak','AWS EC2','Redis','Kafka','JUnit 5','Mockito','Jira Rovo','IBM Sterling OMS','New Relic'],
   contributions:[
    {title:'Backend engineering',text:'Developed REST APIs for field-staff management, assignments and work orders, enabling secure and reliable business workflows.'},
    {title:'Authentication & security',text:'Owned centralized Keycloak authentication and AWS EC2 deployment; added role-based access and centralized exception handling to improve security and maintainability.'},
    {title:'Performance optimization',text:'Replaced nested-loop data processing with HashMap lookups, reducing API complexity from O(N²) to O(N).'},
    {title:'Reliability & testing',text:'Strengthened a multi-tenant loyalty platform’s identity and account-security flows, while improving automated test coverage from 63% to 85%.'},
    {title:'Reusable components',text:'Developed reusable caching components with in-memory LRU and Redis support, and integrated Kafka-based audit events for reusable backend workflows.'},
    {title:'AI automation',text:'Built a custom agent on top of Jira Rovo to enable natural-language search and analytics across dashboard information.'},
    {title:'Production engineering',text:'Resolved order-management and integration failures, including return-invoicing and refund issues, through cross-system debugging and root cause analysis.'}
   ]
 },
 { company:'The Entrepreneurship Network',initials:'TEN',role:'MERN Intern',dates:'Jul 2024 – Oct 2024',type:'Remote · Internship',current:false,
   summary:'Contributed to frontend development for an HR workflow automation project, integrating REST APIs and building responsive interfaces.',
   skills:['React.js','REST APIs','CSS','JavaScript','Node.js','Express.js','MongoDB','MySQL','GitHub'],
   contributions:[
    {title:'Frontend development',text:'Developed responsive, cross-platform components for an HR workflow automation application.'},
    {title:'API integration & collaboration',text:'Collaborated with backend developers to integrate APIs, delivered assigned tasks on schedule and communicated progress with the team.'}
   ]
 }
]
export const skills = [
 {title:'Backend Engineering',icon:'server',accent:'blue',items:['Core Java','Spring Boot','Spring Data JPA','Hibernate','REST APIs','Microservices','FastAPI']},
 {title:'Generative AI & Agents',icon:'brain',accent:'purple',items:['LangChain','RAG','LLMs','Prompt Engineering','Embeddings','Vector Search','BM25','Hybrid Retrieval','Reranking','LLM Tool Calling','AI Agents']},
 {title:'Programming Languages',icon:'code',items:['Core Java','Python','SQL']},
 {title:'Computer Science Fundamentals',icon:'network',items:['Data Structures & Algorithms','Object-Oriented Programming','DBMS','Computer Networks']},
 {title:'Security & Authentication',icon:'shield',items:['Spring Security','JWT','OAuth 2.0','OIDC','Keycloak']},
 {title:'Databases & Caching',icon:'database',items:['PostgreSQL','MongoDB (NoSQL)','Redis','ChromaDB']},
 {title:'Testing & Quality Assurance',icon:'test',items:['JUnit 5','Mockito','MockMvc']},
 {title:'Cloud, Messaging & Tools',icon:'cloud',items:['Docker','AWS EC2','Kafka','Git','GitHub','Jira','New Relic']}
]
export const projects = [
 {id:'learnova',title:'Learnova',subtitle:'AI-Powered Assessment Platform',category:'Generative AI · Full stack',accent:'purple',image:'/images/learnova-architecture.webp',imageAlt:'Learnova AI service data flow diagram',description:'An end-to-end platform that turns uploaded study material into AI-generated assessments, with secure publishing, evaluation, analytics and automated faculty reporting.',highlights:['15+ REST APIs','4 user roles','AI microservice'],stack:['Java 21','Spring Boot','Python','FastAPI','React','RAG','ChromaDB','PostgreSQL'],repos:[{label:'Backend',url:'https://github.com/Devdeep0109/Learnova'},{label:'Frontend',url:'https://github.com/Devdeep0109/Learnova_Frontend'},{label:'AI Service',url:'https://github.com/Devdeep0109/Learnova_AI_Service'}]},
 {id:'revalue',title:'ReValue (DobaraDeals)',subtitle:'Trust-Driven Resale Marketplace',category:'Backend engineering',accent:'blue',image:'/images/revalue-architecture.webp',imageAlt:'ReValue Spring Boot backend system architecture',description:'A resale marketplace backend designed to strengthen buyer-seller trust through condition-based seller credibility, purchase-verified reviews and efficient incremental rating updates.',highlights:['O(1) rating update','Verified reviews','JWT security'],stack:['Java 21','Spring Boot','Spring Security','JWT','JPA/Hibernate','PostgreSQL','Maven'],repos:[{label:'Backend repository',url:'https://github.com/Devdeep0109/ReValue'}]}
]
export const certificates = [
 {name:'Java Spring Framework 6 with Spring Boot 3',issuer:'Udemy',detail:'42 hours',image:'/certificates/spring.webp'},
 {name:'Fundamentals of Network Engineering',issuer:'Udemy',detail:'18.5 hours',image:'/certificates/networking.webp'},
 {name:'Core Java Programming Fundamentals',issuer:'Vrize',detail:'Training certificate',image:'/certificates/java.webp'},
 {name:'Best Oracle NetSuite Course',issuer:'Udemy',detail:'26.5 hours',image:'/certificates/netsuite.webp'},
 {name:'SAP Commerce Cloud Bootcamp 2025',issuer:'Udemy',detail:'3.5 hours',image:'/certificates/sap.webp'}
]
export const aiStages = [
 {title:'PDF upload',description:'A user uploads study material and provides assessment requirements such as question count, difficulty and topic preferences.'},
 {title:'Text extraction & chunking',description:'The FastAPI service extracts PDF content and splits the document into chunks for retrieval and topic analysis.'},
 {title:'Embeddings & storage',description:'Embeddings represent document content for semantic retrieval, with chunks and vectors stored in ChromaDB.'},
 {title:'Topic extraction & aggregation',description:'Relevant topics are identified and related topics are consolidated to reduce semantic duplication.'},
 {title:'Blueprint generation',description:'The service creates a question distribution plan based on topics and assessment constraints.'},
 {title:'MCQ generation & validation',description:'The LLM generates PDF-grounded questions. Duplicate detection, count validation and topic-specific retries help satisfy the blueprint.'},
 {title:'Question storage',description:'Generated questions return to the Spring Boot backend, where they are persisted and managed as part of the assessment.'}
]
