type Program = {
  country: string;
  minimumInvestment: string;
  pathways: string;
  visaFreeHighlights: string[];
  processingTime: string;
  notes: string;
};

const programs: Program[] = [
  {
    country: "Antigua and Barbuda",
    minimumInvestment: "US$100,000",
    pathways: "National Development Fund donation, approved real estate, or business investment.",
    visaFreeHighlights: ["Schengen Area", "United Kingdom", "Hong Kong"],
    processingTime: "4-6 months",
    notes:
      "Requires 5 days of residence over the first 5 years. Passport offers access to 150+ destinations.",
  },
  {
    country: "Dominica",
    minimumInvestment: "US$100,000",
    pathways: "Economic Diversification Fund donation or government-approved real estate.",
    visaFreeHighlights: ["Schengen Area", "United Kingdom", "Singapore"],
    processingTime: "3-6 months",
    notes:
      "Family-friendly pricing. Mandatory interview introduced in 2023. 140+ visa-free/visa-on-arrival destinations.",
  },
  {
    country: "Grenada",
    minimumInvestment: "US$150,000",
    pathways: "National Transformation Fund donation or real estate from US$220k.",
    visaFreeHighlights: ["Schengen Area", "United Kingdom", "China"],
    processingTime: "4-6 months",
    notes:
      "Only Caribbean CIP with visa-free access to China. E-2 treaty with United States enables optional resident visa route.",
  },
  {
    country: "St. Kitts and Nevis",
    minimumInvestment: "US$250,000",
    pathways:
      "Sustainable Island State Contribution donation, real estate from US$400k, or public benefit project.",
    visaFreeHighlights: ["Schengen Area", "United Kingdom", "Singapore"],
    processingTime: "4-5 months",
    notes:
      "Launched in 1984, the longest-running CIP. Due diligence recently tightened with multi-stage vetting.",
  },
  {
    country: "St. Lucia",
    minimumInvestment: "US$100,000",
    pathways: "National Economic Fund donation, real estate, enterprise projects, or government bonds.",
    visaFreeHighlights: ["Schengen Area", "United Kingdom", "Hong Kong"],
    processingTime: "4-5 months",
    notes:
      "Most flexible Caribbean CIP with temporary bond option (US$300k, 5-year hold). Passport covers 145+ destinations.",
  },
  {
    country: "Türkiye",
    minimumInvestment: "US$400,000",
    pathways: "Freehold real estate purchase, bank deposits, government bonds, or job creation.",
    visaFreeHighlights: ["Japan", "Singapore", "South Korea"],
    processingTime: "6-8 months",
    notes:
      "Asset must be held for 3 years. Provides eligibility for U.S. E-2 investor visa via treaty.",
  },
  {
    country: "Malta",
    minimumInvestment: "€600,000",
    pathways:
      "Exceptional Investor Naturalisation: contribution, property (purchase €700k or rent), and €10k donation.",
    visaFreeHighlights: ["Schengen Area", "United Kingdom", "United Arab Emirates"],
    processingTime: "14-38 months",
    notes:
      "EU citizenship with 180+ visa-free destinations. Strict source-of-funds requirements and physical residence staging.",
  },
  {
    country: "Jordan",
    minimumInvestment: "US$750,000",
    pathways:
      "Bank deposits, treasury bonds, business shares, or job creation in local enterprises.",
    visaFreeHighlights: ["Hong Kong", "Malaysia", "Türkiye"],
    processingTime: "6-9 months",
    notes:
      "Citizenship granted to 500 investors annually. Passport covers 60+ visa-free or visa-on-arrival destinations.",
  },
  {
    country: "Egypt",
    minimumInvestment: "US$250,000",
    pathways:
      "Non-refundable Treasury support payment, bank deposit conversion after 5 years, real estate, or project investment.",
    visaFreeHighlights: ["Jordan", "Malaysia", "Sri Lanka"],
    processingTime: "6-12 months",
    notes:
      "CIP relaunched in 2023 with updated regulations. Passport grants visa-free or visa-on-arrival access to 70+ destinations.",
  },
  {
    country: "North Macedonia",
    minimumInvestment: "€200,000",
    pathways:
      "Contribution to economic development fund plus administrative fees; limited to 1,000 main applicants.",
    visaFreeHighlights: ["Schengen Area", "Japan", "Singapore"],
    processingTime: "5-8 months",
    notes:
      "EU candidate country. Passport provides visa-free access to 125+ destinations, including all Schengen states.",
  },
];

export default function Page() {
  return (
    <main className="page">
      <header className="header">
        <h1 className="title">Citizenship by Investment: Visa-Free Powerhouses</h1>
        <p className="intro">
          A curated snapshot of 10 active citizenship by investment (CBI) or
          exceptional investor naturalisation programs that deliver meaningful
          visa-free travel. Figures reflect publicly announced thresholds as of
          Q2&nbsp;2024; always confirm with licensed advisors before committing
          capital.
        </p>
      </header>

      <section className="table-container" aria-label="Citizenship by investment programs">
        <table>
          <thead>
            <tr>
              <th>Country</th>
              <th>Minimum Investment</th>
              <th>Primary Pathways</th>
              <th>Notable Visa-Free Access</th>
              <th>Typical Processing</th>
              <th>Program Notes</th>
            </tr>
          </thead>
          <tbody>
            {programs.map((program) => (
              <tr key={program.country}>
                <td className="country">{program.country}</td>
                <td>{program.minimumInvestment}</td>
                <td>{program.pathways}</td>
                <td>
                  {program.visaFreeHighlights.map((destination) => (
                    <span className="tag" key={destination}>
                      {destination}
                    </span>
                  ))}
                </td>
                <td>{program.processingTime}</td>
                <td>{program.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <p className="disclaimer">
        Data is aggregated from official program updates and industry briefings.
        Visa policies evolve quickly—double check entry privileges with the
        destination&apos;s consular authorities before traveling.
      </p>
    </main>
  );
}
