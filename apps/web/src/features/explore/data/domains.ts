import type { DomainSummary } from '../types/domain'

export const CORE_DOMAINS: readonly DomainSummary[] = [
  {
    id: 'foundations',
    order: 1,
    title: 'Computer Science Foundations',
    shortSummary: 'Discrete math, data structures, algorithms, and complexity.',
    status: 'planned',
  },
  {
    id: 'programming',
    order: 2,
    title: 'Programming & Problem Solving',
    shortSummary: 'Program design, debugging, abstraction, and reasoning about code.',
    status: 'planned',
  },
  {
    id: 'software-engineering',
    order: 3,
    title: 'Software Engineering & Architecture',
    shortSummary: 'Modularity, testing, boundaries, maintainability, and trade-offs.',
    status: 'planned',
  },
  {
    id: 'computer-architecture-os',
    order: 4,
    title: 'Computer Architecture & Operating Systems',
    shortSummary: 'CPUs, memory hierarchy, processes, threads, filesystems, and I/O.',
    status: 'planned',
  },
  {
    id: 'networking',
    order: 5,
    title: 'Networking & Internet Infrastructure',
    shortSummary: 'DNS, TCP/IP, HTTP, TLS, latency, routing, and proxies.',
    status: 'planned',
  },
  {
    id: 'databases-data-engineering',
    order: 6,
    title: 'Databases & Data Engineering',
    shortSummary: 'Storage engines, indexing, query plans, transactions, and data modeling.',
    status: 'active-slice',
  },
  {
    id: 'distributed-systems',
    order: 7,
    title: 'System Design & Distributed Systems',
    shortSummary: 'Replication, partitioning, consistency, queues, and fault tolerance.',
    status: 'planned',
  },
  {
    id: 'production-infrastructure',
    order: 8,
    title: 'Production Engineering & Infrastructure',
    shortSummary: 'Observability, deployment, containers, automation, and incident response.',
    status: 'planned',
  },
  {
    id: 'security-reliability',
    order: 9,
    title: 'Security & Software Reliability',
    shortSummary: 'Auth, sessions, threat modeling, cryptography, and graceful failure.',
    status: 'planned',
  },
  {
    id: 'ai-ml-systems',
    order: 10,
    title: 'AI & Machine Learning Systems',
    shortSummary: 'ML foundations, evaluation, inference pipelines, and operating AI systems.',
    status: 'planned',
  },
]