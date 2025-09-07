import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Shield, 
  TrendingUp, 
  Zap, 
  Eye,
  Users,
  BarChart3,
  DollarSign,
  Lock,
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Docs() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to SafeYield
              </Button>
            </Link>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              Documentation
            </Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            SafeYield Documentation
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about SafeYield's transparent, secure DeFi yield strategies
          </p>
        </div>

        {/* Table of Contents */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Table of Contents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <a href="#overview" className="block text-primary hover:underline">1. Platform Overview</a>
                  <a href="#strategies" className="block text-primary hover:underline">2. Yield Strategies</a>
                  <a href="#security" className="block text-primary hover:underline">3. Security & Risk Management</a>
                  <a href="#how-it-works" className="block text-primary hover:underline">4. How It Works</a>
                </div>
                <div className="space-y-2">
                  <a href="#fees" className="block text-primary hover:underline">5. Fees & Pricing</a>
                  <a href="#supported-tokens" className="block text-primary hover:underline">6. Supported Tokens</a>
                  <a href="#api" className="block text-primary hover:underline">7. API Documentation</a>
                  <a href="#support" className="block text-primary hover:underline">8. Support</a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Sections */}
        <div className="max-w-4xl mx-auto space-y-16">
          
          {/* Platform Overview */}
          <section id="overview">
            <h2 className="text-3xl font-bold mb-8 flex items-center">
              <Eye className="h-7 w-7 mr-3 text-primary" />
              Platform Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">What is SafeYield?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    SafeYield is a transparent DeFi yield optimizer that automatically allocates your stablecoins 
                    across battle-tested protocols to generate competitive, risk-adjusted returns.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      <span className="text-sm">5-8% APY on stablecoins</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      <span className="text-sm">No lock-up periods</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      <span className="text-sm">Full transparency</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <TrendingUp className="h-4 w-4 mr-2 mt-1 text-primary" />
                      <div>
                        <div className="font-medium">Optimized Yield</div>
                        <div className="text-sm text-muted-foreground">AI-powered allocation across protocols</div>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Shield className="h-4 w-4 mr-2 mt-1 text-primary" />
                      <div>
                        <div className="font-medium">Risk Management</div>
                        <div className="text-sm text-muted-foreground">Multi-protocol diversification</div>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Zap className="h-4 w-4 mr-2 mt-1 text-primary" />
                      <div>
                        <div className="font-medium">Instant Liquidity</div>
                        <div className="text-sm text-muted-foreground">Withdraw anytime</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Yield Strategies */}
          <section id="strategies">
            <h2 className="text-3xl font-bold mb-8 flex items-center">
              <BarChart3 className="h-7 w-7 mr-3 text-primary" />
              Yield Strategies
            </h2>
            <div className="space-y-6">
              {[
                {
                  name: "Aave Lending",
                  allocation: "40%",
                  apy: "4.2%",
                  risk: "Low",
                  description: "Deposit stablecoins into Aave's lending pools for stable, predictable yields backed by overcollateralized loans."
                },
                {
                  name: "Curve Stable Pools",
                  allocation: "35%",
                  apy: "3.8%",
                  risk: "Low",
                  description: "Provide liquidity to Curve's stable coin pools, earning trading fees with minimal impermanent loss risk."
                },
                {
                  name: "Tokenized T-Bills",
                  allocation: "25%",
                  apy: "5.1%",
                  risk: "Minimal",
                  description: "Invest in tokenized US Treasury bills for government-backed, stable returns in DeFi."
                }
              ].map((strategy, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{strategy.name}</h3>
                        <Badge 
                          variant="secondary" 
                          className={strategy.risk === "Minimal" ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"}
                        >
                          {strategy.risk} Risk
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{strategy.allocation}</div>
                        <div className="text-sm text-muted-foreground">{strategy.apy} APY</div>
                      </div>
                    </div>
                    <p className="text-muted-foreground">{strategy.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Security */}
          <section id="security">
            <h2 className="text-3xl font-bold mb-8 flex items-center">
              <Shield className="h-7 w-7 mr-3 text-primary" />
              Security & Risk Management
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lock className="h-5 w-5 mr-2" />
                    Smart Contract Security
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      <span className="text-sm">Audited smart contracts</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      <span className="text-sm">Multi-signature wallets</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      <span className="text-sm">Time-locked upgrades</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Risk Mitigation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      <span className="text-sm">Protocol diversification</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      <span className="text-sm">Real-time monitoring</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                      <span className="text-sm">Emergency pause function</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* How It Works */}
          <section id="how-it-works">
            <h2 className="text-3xl font-bold mb-8 flex items-center">
              <Zap className="h-7 w-7 mr-3 text-primary" />
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: "1",
                  title: "Deposit",
                  description: "Connect your wallet and deposit USDC, USDT, or DAI"
                },
                {
                  step: "2", 
                  title: "Allocate",
                  description: "Funds are automatically distributed across multiple protocols"
                },
                {
                  step: "3",
                  title: "Earn",
                  description: "Watch your yield compound automatically with real-time tracking"
                }
              ].map((step, index) => (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <div className="h-12 w-12 rounded-full gradient-primary mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white font-bold">{step.step}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Support */}
          <section id="support">
            <h2 className="text-3xl font-bold mb-8 flex items-center">
              <Users className="h-7 w-7 mr-3 text-primary" />
              Support & Community
            </h2>
            <Card className="gradient-secondary border-0 text-white">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
                <p className="text-white/80 mb-6">
                  Join our community or reach out to our support team for assistance
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    Join Discord
                  </Button>
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    Contact Support
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>

        </div>
      </main>
    </div>
  );
}