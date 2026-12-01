const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg>
);

export const PILLARS = [
  {
    id: "gov",
    title: "1. Governance",
    text: "Policy enforcement, approvals, access control, and audit trails so no agent or model runs unchecked.",
    tab: "Security",
    icon: (
      <Icon>
        <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      </Icon>
    ),
  },
  {
    id: "obs",
    title: "2. Observability",
    text: "Traces, usage, cost, and performance across every AI workload, in one view.",
    tab: "Efficiency",
    icon: (
      <Icon>
        <path d="M3 3v18h18" />
        <path d="M7 15l4-5 3 3 5-7" />
      </Icon>
    ),
  },
  {
    id: "ctx",
    title: "3. Context",
    text: "Connect AI systems to your internal knowledge and existing tools so agents don’t work in isolation.",
    tab: "Compliance",
    icon: (
      <Icon>
        <circle cx="9" cy="15" r="3.2" />
        <circle cx="17" cy="7" r="2.4" />
        <path d="M9 8.5V6M6 11.5H4M14 15h2M17 4.2V3M20 7h1" />
      </Icon>
    ),
  },
  {
    id: "inf",
    title: "4. Inference",
    text: "Run models on hosted infrastructure, or directly inside your own environment.",
    tab: "Efficiency",
    icon: (
      <Icon>
        <circle cx="18" cy="5" r="2.5" />
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="19" r="2.5" />
        <path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6" />
      </Icon>
    ),
  },
];

// Sample numbers: replace with real data from your API.
export const TABS = {
  Security: {
    title: "Dashboard",
    metrics: [
      { name: "Access Control Violations", value: "0", kind: "ok", note: "Last 30 days" },
      { name: "Audit Trail Completeness", value: "100%", note: "Every action recorded" },
      { name: "Actions Blocked by Policy", value: "30", kind: "wide", note: "Stopped before they ran" },
    ],
    bars: [20, 35, 28, 44, 30, 22, 38, 26],
  },
  Compliance: {
    title: "Compliance",
    metrics: [
      { name: "Approvals on Record", value: "100%", note: "With named approver" },
      { name: "Open Findings", value: "0", kind: "ok", note: "Across all agents" },
      { name: "Audit Retention", value: "7 yrs", kind: "wide", note: "Exportable on request" },
    ],
    bars: [40, 40, 42, 41, 44, 45, 45, 46],
  },
  Efficiency: {
    title: "Performance",
    metrics: [
      { name: "p95 Latency", value: "1.4 s", note: "All workloads" },
      { name: "Cost per 1K Requests", value: "$0.42", note: "Down 18% this quarter" },
      { name: "Cache Hit Rate", value: "64%", kind: "wide", note: "Fewer repeat model calls" },
    ],
    bars: [55, 48, 40, 36, 33, 30, 28, 26],
  },
};
