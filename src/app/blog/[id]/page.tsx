import Link from 'next/link'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'

interface Params {
  params: { id: string }
}

const ARTICLES = [
  {
    id: '1',
    title: 'Complete India Sourcing Guide 2026',
    date: 'Feb 15, 2026',
    content: (
      <>
        <p>
          Sourcing from India presents huge opportunities, from competitive unit costs to a vast
          manufacturing ecosystem. But success requires planning: understanding tariffs, navigating
          certifications, validating factories, and structuring negotiations so you get the price and
          lead time you need.
        </p>

        <h2>Start with Product & Supplier Fit</h2>
        <p>
          Not every product is a great fit for every supplier. Break your product into components and
          tolerances, then map those to supplier capabilities. Request samples early and verify raw
          material specs against lab reports when quality is mission-critical.
        </p>

        <h2>Tariffs, HS Codes & Logistics</h2>
        <p>
          Classifying your product with the correct HS code is the single biggest lever for lowering
          landed cost. Combine HS research with route planning — sea vs air vs multimodal — and run
          landed-cost scenarios that include duties, trade agreements, and insurance.
        </p>

        <h2>Verification & Audit</h2>
        <p>
          Use a combination of document checks, sample inspections, and on-site audits (or trusted
          third-party partners) to confirm capabilities. Ask for photos of production lines, and
          validate past shipments and references.
        </p>

        <h2>Negotiation & Terms</h2>
        <p>
          Negotiate around clear anchors: target FOB price, minimum order quantity, lead time,
          payment terms, and defect rates. Consider staged payments tied to milestones to reduce
          risk for both parties.
        </p>
      </>
    ),
  },

  {
    id: '2',
    title: 'Understanding HS Codes for Better Sourcing',
    date: 'Feb 10, 2026',
    content: (
      <>
        <p>
          Harmonized System (HS) codes determine tariffs and regulatory treatment for traded goods.
          Getting the code right reduces surprises at customs and can unlock preferential duty
          treatment under trade agreements.
        </p>

        <h2>How to Find the Right HS Code</h2>
        <p>
          Start with the product description and component breakdown. Cross-check with national
          tariff schedules and use precedent rulings or customs databases when available. When in
          doubt, consult a customs broker.
        </p>

        <h2>Common Pitfalls</h2>
        <ul>
          <li>Mistaking finished goods codes for component codes</li>
          <li>Ignoring value-added processing that changes classification</li>
          <li>Using outdated tariff tables</li>
        </ul>
      </>
    ),
  },

  {
    id: '3',
    title: 'Tariff Analysis: US-India Trade Routes',
    date: 'Feb 5, 2026',
    content: (
      <>
        <p>
          Tariffs vary by product and origin. For US-bound shipments from India, duties depend on HS
          classification, country-of-origin rules, and any bilateral agreements. Modeling landed cost
          across multiple ports and transport modes often uncovers savings opportunities.
        </p>

        <h2>Practical Steps</h2>
        <ol>
          <li>Identify the HS code and base duty rate.</li>
          <li>Check for free trade agreements, exemptions, or quota rules.</li>
          <li>Compare port handling and inland transport costs for multiple routings.</li>
        </ol>
      </>
    ),
  },

  {
    id: '4',
    title: 'Factory Verification: What to Look For',
    date: 'Jan 28, 2026',
    content: (
      <>
        <p>
          Verifying a factory reduces supply risk. Verification looks beyond marketing materials — it
          examines capacity, quality systems, workforce practices, and prior performance on similar
          orders.
        </p>

        <h2>Checklist</h2>
        <ul>
          <li>Business registration and GST/Tax ID documents</li>
          <li>Factory photos and production line evidence</li>
          <li>Sample test reports and quality control processes</li>
          <li>References from prior buyers and recent shipment records</li>
        </ul>

        <p>
          Where possible, combine remote checks with in-person audits or a trusted inspection
          partner. Keep verification results attached to supplier profiles to speed future sourcing.
        </p>
      </>
    ),
  },
]

export default async function ArticlePage({ params }: Params) {
  // In this runtime params may be a Promise — await to ensure properties are available
  // (Next.js app-router can provide async params in some environments)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const resolvedParams: any = await params
  const id = resolvedParams.id
  const article = ARTICLES.find((a) => a.id === id)

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">Article not found</h1>
          <p className="text-sm text-gray-500 mt-2">We couldn't find that article.</p>
          <Link href="/blog" className="mt-4 inline-block text-[#0F3D39] font-semibold">
            Back to articles
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full bg-gradient-to-br from-[#FDFCF8] via-[#F5E6D3] to-[#E6D4B8]">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <article className="bg-white border border-[#E6E4D9] rounded-lg p-8">
          <h1 className="text-3xl font-playfair font-bold text-[#1A1A1A] mb-2">{article.title}</h1>
          <p className="text-sm text-[#4B5563] mb-6">{article.date}</p>
          <div className="prose prose-sm text-[#4B5563]">{article.content}</div>
          <div className="mt-6">
            <Link href="/blog" className="text-[#0F3D39] font-semibold">
              ← Back to articles
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
