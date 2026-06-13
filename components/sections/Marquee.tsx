const items = [
  'DISTRIBUTED SYSTEMS',
  '·',
  'CLOUD-NATIVE ARCHITECTURE',
  '·',
  'AZURE AKS',
  '·',
  '.NET CORE',
  '·',
  'DOCKER & KUBERNETES',
  '·',
  'AI / RAG ARCHITECTURE',
  '·',
  'MICROSERVICES',
  '·',
  'SOLID PRINCIPLES',
  '·',
  'CI/CD PIPELINES',
  '·',
  'REACT & NODE.JS',
  '·',
  'C# & C++',
  '·',
  'ZERO-DOWNTIME DEPLOYMENTS',
  '·',
];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-[var(--border)] py-4 bg-surface">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`mr-6 text-xs font-mono uppercase tracking-[0.15em] ${
              item === '·' ? 'text-accent' : 'text-muted'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
