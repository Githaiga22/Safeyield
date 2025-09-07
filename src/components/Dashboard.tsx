import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { 
  TrendingUp, 
  DollarSign, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft,
  Info,
  Sparkles
} from "lucide-react";
import { useState, useEffect } from "react";

interface DashboardProps {
  walletConnected: boolean;
}

interface YieldData {
  totalBalance: number;
  earnedRewards: number;
  apy: number;
  allocations: {
    aave: number;
    curve: number;
    tbills: number;
  };
}

export function Dashboard({ walletConnected }: DashboardProps) {
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [selectedToken, setSelectedToken] = useState("USDC");
  const [showDepositSuccess, setShowDepositSuccess] = useState(false);
  const [yieldData, setYieldData] = useState<YieldData>({
    totalBalance: 0,
    earnedRewards: 0,
    apy: 7.2,
    allocations: {
      aave: 40,
      curve: 35,
      tbills: 25,
    },
  });

  // Simulate yield growth
  useEffect(() => {
    if (yieldData.totalBalance > 0) {
      const interval = setInterval(() => {
        setYieldData(prev => ({
          ...prev,
          earnedRewards: prev.earnedRewards + (prev.totalBalance * prev.apy / 100 / 365 / 24 / 60 / 60),
        }));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [yieldData.totalBalance, yieldData.apy]);

  const handleDeposit = () => {
    if (!depositAmount || !walletConnected) return;
    
    const amount = parseFloat(depositAmount);
    setYieldData(prev => ({
      ...prev,
      totalBalance: prev.totalBalance + amount,
    }));
    
    setDepositAmount("");
    setShowDepositSuccess(true);
    setTimeout(() => setShowDepositSuccess(false), 3000);
  };

  const handleWithdraw = () => {
    if (!withdrawAmount || !walletConnected) return;
    
    const amount = parseFloat(withdrawAmount);
    if (amount <= yieldData.totalBalance) {
      setYieldData(prev => ({
        ...prev,
        totalBalance: prev.totalBalance - amount,
      }));
      setWithdrawAmount("");
    }
  };

  const handleClaimRewards = () => {
    if (yieldData.earnedRewards > 0) {
      setYieldData(prev => ({
        ...prev,
        earnedRewards: 0,
      }));
    }
  };

  if (!walletConnected) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <div className="gradient-primary h-16 w-16 rounded-full mx-auto mb-6 flex items-center justify-center">
            <Wallet className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Connect Your Wallet</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Connect your wallet to start earning yield on your stablecoins with SafeYield's optimized DeFi strategies.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Success Animation */}
      {showDepositSuccess && (
        <Card className={`border-green-500 bg-green-500/10 deposit-success`}>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-3">
              <Sparkles className="h-5 w-5 text-green-500" />
              <span className="text-green-500 font-medium">
                Your Yield is Working! 🎉 Funds successfully deposited and earning rewards.
              </span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Balance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="gradient-secondary border-0 text-white yield-pulse">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-white/80">Total Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-2">
              ${yieldData.totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <p className="text-white/60 text-sm">Principal deposited</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Earned Rewards</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-500 mb-2">
              ${yieldData.earnedRewards.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
            </div>
            <p className="text-muted-foreground text-sm">Auto-compounding</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              Current APY
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-4 w-4 ml-1 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Annual Percentage Yield varies based on market conditions</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary mb-2">
              {yieldData.apy.toFixed(1)}%
            </div>
            <div className="flex items-center text-sm text-green-500">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span>+0.3% this week</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deposit & Withdraw */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <ArrowUpRight className="h-5 w-5 mr-2 text-green-500" />
              Deposit Stablecoins
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Button
                variant={selectedToken === "USDC" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedToken("USDC")}
                className={selectedToken === "USDC" ? "gradient-primary text-white" : ""}
              >
                USDC
              </Button>
              <Button
                variant={selectedToken === "USDT" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedToken("USDT")}
                className={selectedToken === "USDT" ? "gradient-primary text-white" : ""}
              >
                USDT
              </Button>
            </div>
            <div className="flex space-x-2">
              <Input
                type="number"
                placeholder="0.00"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                className="flex-1"
              />
              <Button
                onClick={handleDeposit}
                disabled={!depositAmount}
                className="gradient-primary text-white hover:scale-105 transition-bounce"
              >
                Deposit
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Minimum deposit: $10 {selectedToken}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <ArrowDownLeft className="h-5 w-5 mr-2 text-orange-500" />
              Withdraw & Claim
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                type="number"
                placeholder="0.00"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                className="flex-1"
                max={yieldData.totalBalance}
              />
              <Button
                onClick={handleWithdraw}
                disabled={!withdrawAmount || parseFloat(withdrawAmount) > yieldData.totalBalance}
                variant="outline"
                className="hover:bg-secondary transition-smooth"
              >
                Withdraw
              </Button>
            </div>
            <Button
              onClick={handleClaimRewards}
              disabled={yieldData.earnedRewards < 0.01}
              className="w-full gradient-accent text-white hover:scale-105 transition-bounce"
            >
              <DollarSign className="h-4 w-4 mr-2" />
              Claim Rewards (${yieldData.earnedRewards.toFixed(6)})
            </Button>
            <p className="text-sm text-muted-foreground">
              Available: ${yieldData.totalBalance.toFixed(2)} • No lock-up period
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Allocation Strategy */}
      <Card>
        <CardHeader>
          <CardTitle>Allocation Strategy</CardTitle>
          <p className="text-muted-foreground">
            Your funds are automatically allocated across multiple DeFi protocols for optimal yield and risk management.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                <span className="font-medium">Aave Lending</span>
                <Badge variant="secondary">{yieldData.allocations.aave}%</Badge>
              </div>
              <span className="text-sm text-muted-foreground">
                Stable lending with high liquidity
              </span>
            </div>
            <Progress value={yieldData.allocations.aave} className="h-2" />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
                <span className="font-medium">Curve Stable Pool</span>
                <Badge variant="secondary">{yieldData.allocations.curve}%</Badge>
              </div>
              <span className="text-sm text-muted-foreground">
                Low-risk stablecoin pools
              </span>
            </div>
            <Progress value={yieldData.allocations.curve} className="h-2" />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-3 w-3 rounded-full bg-purple-500"></div>
                <span className="font-medium">Tokenized T-Bills</span>
                <Badge variant="secondary">{yieldData.allocations.tbills}%</Badge>
              </div>
              <span className="text-sm text-muted-foreground">
                US Treasury-backed stability
              </span>
            </div>
            <Progress value={yieldData.allocations.tbills} className="h-2" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}