const usps = [
  {
    title: 'Shipping within 24h',
    subtitle: 'Ordered before 20:00 on weekdays',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM20 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10h10zM13 16h3l4 0M16 8h4l3 5v3" />
    ),
  },
  {
    title: '30 days money back guarantee',
    subtitle: 'Not satisfied? Free returns',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M4 4v5h5M4 9a8 8 0 113 6.5" />
    ),
  },
  {
    title: 'Purchase comfortable on account',
    subtitle: 'Safe payment afterwards',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 10h18M3 7a1 1 0 011-1h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7zM7 15h4" />
    ),
  },
  {
    title: 'Service hotline',
    subtitle: '+31 (0)30 2484009 · Mon-Fri, 9 am - 5 pm',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 5a2 2 0 012-2h2.3a1 1 0 01.95.68l1 3a1 1 0 01-.25 1L7.6 9.4a12 12 0 005 5l1.72-1.4a1 1 0 011-.25l3 1a1 1 0 01.68.95V17a2 2 0 01-2 2A14 14 0 013 5z" />
    ),
  },
];

export default function TrustBar() {
  return (
    <div className="bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {usps.map((usp) => (
          <div key={usp.title} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {usp.icon}
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-ink">{usp.title}</p>
              <p className="text-xs text-gray-500">{usp.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
