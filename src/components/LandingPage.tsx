import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  ArrowRight,
  Shield,
  TrendingUp,
  Zap,
  DollarSign,
  Lock,
  Eye,
  Users,
  BarChart3,
  Wallet,
  CheckCircle,
  ExternalLink,
  ChevronDown
} from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

interface LandingPageProps {
  onGetStarted: () => void;
  walletConnected?: boolean;
  walletAddress?: string;
  onWalletConnect?: () => void;
  onWalletDisconnect?: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export function LandingPage({
  onGetStarted,
  walletConnected = false,
  walletAddress,
  onWalletConnect = () => {},
  onWalletDisconnect = () => {},
  darkMode = true,
  onToggleDarkMode = () => {}
}: LandingPageProps) {
  const [typedText, setTypedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "Your DeFi Yield, Optimized & Secure";

  useEffect(() => {
    // Reset animation on component mount
    setTypedText("");
    setCurrentIndex(0);
  }, []);

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, currentIndex + 1));
        setCurrentIndex(prev => prev + 1);
      }, 100);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const features = [
    {
      icon: TrendingUp,
      title: "Optimized Yield",
      description: "Earn 5-8% APY through diversified DeFi strategies across Aave, Curve, and T-Bills",
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Multi-protocol diversification with battle-tested platforms and treasury backing",
    },
    {
      icon: Zap,
      title: "No Lock-ups",
      description: "Withdraw your funds anytime with flexible staking - longer deposits earn more",
    },
    {
      icon: Eye,
      title: "Full Transparency",
      description: "See exactly where your money goes with real-time allocation breakdowns",
    },
  ];

  const strategies = [
    {
      name: "Aave Lending",
      percentage: 40,
      description: "Stable lending with high liquidity",
      risk: "Low",
      apy: "4.2%",
    },
    {
      name: "Curve Stable Pool",
      percentage: 35,
      description: "Low-risk stablecoin pools",
      risk: "Low",
      apy: "3.8%",
    },
    {
      name: "Tokenized T-Bills",
      percentage: 25,
      description: "US Treasury-backed stability",
      risk: "Minimal",
      apy: "5.1%",
    },
  ];

  const stats = [
    { label: "Total Value Locked", value: "$2.4M", change: "+12%" },
    { label: "Active Users", value: "1,247", change: "+8%" },
    { label: "Average APY", value: "7.2%", change: "+0.3%" },
    { label: "Yield Distributed", value: "$48K", change: "+15%" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header
        walletConnected={walletConnected}
        walletAddress={walletAddress}
        onWalletConnect={onWalletConnect}
        onWalletDisconnect={onWalletDisconnect}
        darkMode={darkMode}
        onToggleDarkMode={onToggleDarkMode}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-background"></div>
        <div className="container mx-auto px-4 py-24 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary border-primary/20">
              🚀 Launching Soon
            </Badge>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              {currentIndex <= 16 ? (
                <>{typedText}<span className="animate-pulse">|</span></>
              ) : (
                <>
                  Your DeFi Yield,
                  <br />
                  <span className="text-foreground">
                    {typedText.slice(17)}<span className="animate-pulse">|</span>
                  </span>
                </>
              )}
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Earn competitive yields on your stablecoins with SafeYield's AI-powered allocation across 
              battle-tested DeFi protocols. Transparent, secure, and beginner-friendly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg" 
                onClick={onGetStarted}
                className="gradient-primary text-white hover:scale-105 transition-bounce glow-primary text-lg px-8 py-4"
              >
                <Wallet className="mr-2 h-5 w-5" />
                Start Earning Yield
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Link to="/docs">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-primary/20 hover:border-primary/40 transition-smooth text-lg px-8 py-4"
                >
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Read Documentation
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mb-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-green-500 flex items-center justify-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {stat.change}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Why Choose SafeYield?
            </h2>
            <p className="text-xl text-muted-foreground">
              Built for both DeFi veterans and newcomers who want secure, transparent yield generation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-primary/10">
                  <CardContent className="p-6 text-center">
                    <div className="h-12 w-12 rounded-full gradient-primary mx-auto mb-4 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Strategy Breakdown */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">
                Transparent Allocation Strategy
              </h2>
              <p className="text-xl text-muted-foreground">
                Your funds are automatically allocated across multiple protocols for optimal risk-adjusted returns
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {strategies.map((strategy, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 border-primary/10">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{strategy.name}</h3>
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${
                            strategy.risk === "Minimal" 
                              ? "bg-green-500/10 text-green-500" 
                              : "bg-blue-500/10 text-blue-500"
                          }`}
                        >
                          {strategy.risk} Risk
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{strategy.percentage}%</div>
                        <div className="text-sm text-muted-foreground">{strategy.apy} APY</div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {strategy.description}
                    </p>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="gradient-primary h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${strategy.percentage}%` }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="gradient-secondary border-0 text-white">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Combined Portfolio APY</h3>
                <div className="text-5xl font-bold mb-2">7.2%</div>
                <p className="text-white/80 mb-6">
                  Weighted average across all strategies with automatic rebalancing
                </p>
                <div className="flex justify-center items-center space-x-6 text-sm">
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Auto-compounding
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    No fees
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    24/7 monitoring
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">
                Simple 3-Step Process
              </h2>
              <p className="text-xl text-muted-foreground">
                Start earning yield in minutes, not hours
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Connect Wallet",
                  description: "Connect your MetaMask or any Web3 wallet to get started",
                  icon: Wallet,
                },
                {
                  step: "02", 
                  title: "Deposit Stablecoins",
                  description: "Deposit USDC, USDT, or DAI with as little as $10",
                  icon: DollarSign,
                },
                {
                  step: "03",
                  title: "Earn Automatically",
                  description: "Watch your yield grow 24/7 with real-time rewards tracking",
                  icon: TrendingUp,
                },
              ].map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="relative mb-6">
                      <div className="h-16 w-16 rounded-full gradient-primary mx-auto flex items-center justify-center">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

 {/* Partners Section */}
<section className="py-24 bg-card/30">
  <div className="container mx-auto px-4">
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-6">
          Trusted Partners & Networks
        </h2>
        <p className="text-xl text-muted-foreground">
          Built on industry-leading blockchain networks
        </p>
      </div>

      <Carousel
        className="w-full max-w-2xl mx-auto"
        opts={{
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 3000,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
          }),
        ]}
        onMouseEnter={() => console.log("Carousel: Mouse entered - should pause")}
        onMouseLeave={() => console.log("Carousel: Mouse left - should resume")}
      >
        <CarouselContent>
          {/* Ethereum Logo */}
          <CarouselItem className="md:basis-1/2 lg:basis-1/2">
            <Card className="hover:shadow-lg transition-all duration-300 border-primary/10">
              <CardContent className="flex flex-col items-center justify-center p-8">
                <img
                  src="/logo1.jpeg"  // Ethereum logo path from public folder
                  alt="Ethereum Logo"
                  className="h-16 w-16 object-contain mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Ethereum</h3>
                <p className="text-muted-foreground text-center text-sm">
                  The world's leading smart contract platform
                </p>
              </CardContent>
            </Card>
          </CarouselItem>

          {/* Lisk Logo */}
          <CarouselItem className="md:basis-1/2 lg:basis-1/2">
            <Card className="hover:shadow-lg transition-all duration-300 border-primary/10">
              <CardContent className="flex flex-col items-center justify-center p-8">
                <img
                  src="/logo4.png"  // Lisk logo path from public folder
                  alt="Lisk Logo"
                  className="h-16 w-16 object-contain mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Lisk</h3>
                <p className="text-muted-foreground text-center text-sm">
                  Developer-friendly blockchain ecosystem
                </p>
              </CardContent>
            </Card>
          </CarouselItem>

          {/* Placeholder for more items */}
          <CarouselItem className="md:basis-1/2 lg:basis-1/2">
            <Card className="hover:shadow-lg transition-all duration-300 border-primary/10">
              <CardContent className="flex flex-col items-center justify-center p-8">
                <img
                  src="/noralogo.jpg"
                  alt="Partner Logo"
                  className="h-16 w-16 object-contain mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Nora</h3>
                <p className="text-muted-foreground text-center text-sm">
                A building and engineering smart contracts Partner.
                </p>
              </CardContent>
            </Card>
          </CarouselItem>

          <CarouselItem className="md:basis-1/2 lg:basis-1/2">
            <Card className="hover:shadow-lg transition-all duration-300 border-primary/10">
              <CardContent className="flex flex-col items-center justify-center p-8">
                <img
                  src="/logo5.png"
                  alt="Partner Logo"
                  className="h-16 w-16 object-contain mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Web3Way Africa</h3>
                <p className="text-muted-foreground text-center text-sm">
                  Another trusted network
                </p>
              </CardContent>
            </Card>
          </CarouselItem>
        </CarouselContent>

        {/* Carousel Controls */}
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  </div>
</section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-muted-foreground">
                Everything you need to know about SafeYield
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border border-primary/10 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  How is this different from yield aggregators like Yearn or Beefy?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Most aggregators blindly chase the highest APY. SafeYield is different: we're risk-aware, meaning we optimize for safety first. Plus, we add an AI advisor layer that explains where funds are in plain English, building user trust — not just numbers on a dashboard.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border border-primary/10 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  Why will people trust you with their money?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Transparency is built-in. Users always know where their stablecoins are, what protocol they're in, what APY they're earning, and what the risk score is. No black boxes. Over time, we'll add third-party audits and insurance pools.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border border-primary/10 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  How do you prevent rug pulls or hacks?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  We only allocate to battle-tested protocols like Aave, Compound, or Curve — not experimental farms. On top, our system scores risk, and we'll introduce optional insurance backed by stakers. It's about safety, not chasing crazy APY.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border border-primary/10 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  What's the business model?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  We earn a small performance fee (0.5–1%) on the yield generated. Since stablecoin volume is huge ($150B+), even a tiny percentage is very scalable.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border border-primary/10 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  What about regulations?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  We're not issuing a new tokenized security; we're simply providing infrastructure for users to earn from existing, compliant stablecoins. As we scale, we'll integrate regulated fiat on/off-ramps so SafeYield feels like a real savings product.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="border border-primary/10 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  Why now?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Stablecoins are growing faster than any other crypto sector, but adoption is limited by lack of yield access for everyday people. The timing is perfect to position SafeYield as the default "savings layer" for stablecoins.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="border border-primary/10 rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  What stops big players like Coinbase or Binance from copying this?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  They already offer yield — but centralized, opaque, and with differential rates. SafeYield is fully transparent, DeFi-native, and AI-driven. We can be the trusted neutral layer that aggregates across protocols, not a closed walled garden.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Optimize Your Yield?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of users already earning with SafeYield's transparent, 
              secure DeFi strategies. No lock-ups, no hidden fees.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={onGetStarted}
                className="gradient-primary text-white hover:scale-105 transition-bounce glow-primary text-lg px-8 py-4"
              >
                <Wallet className="mr-2 h-5 w-5" />
                Launch App
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="mt-8 flex justify-center items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                Audited Smart Contracts
              </div>
              <div className="flex items-center">
                <Lock className="h-4 w-4 mr-2" />
                Non-custodial
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-2" />
                1,200+ Users
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}