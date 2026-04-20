import Providers from '@/components/Providers'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import MarketTicker from '@/components/MarketTicker'
import SECSection from '@/components/SECSection'
import PaymentSection from '@/components/PaymentSection'
import FinancialSection from '@/components/FinancialSection'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <Providers>
      <div className="blob blob-1" aria-hidden="true" />
      <div className="blob blob-2" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <MarketTicker />
        <SECSection />
        <PaymentSection />
        <FinancialSection />
        <CTASection />
      </main>

      <Footer />
    </Providers>
  )
}
