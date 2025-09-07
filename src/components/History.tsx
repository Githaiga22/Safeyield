import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  DollarSign,
  Calendar
} from "lucide-react";

interface Transaction {
  id: string;
  type: "deposit" | "withdraw" | "reward";
  amount: number;
  token: string;
  timestamp: Date;
  txHash: string;
  status: "completed" | "pending" | "failed";
}

interface HistoryProps {
  walletConnected: boolean;
}

// Mock transaction data
const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "deposit",
    amount: 1000,
    token: "USDC",
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
    txHash: "0x1234...5678",
    status: "completed",
  },
  {
    id: "2",
    type: "reward",
    amount: 0.82,
    token: "USDC",
    timestamp: new Date(Date.now() - 43200000), // 12 hours ago
    txHash: "0x2345...6789",
    status: "completed",
  },
  {
    id: "3",
    type: "deposit",
    amount: 500,
    token: "USDT",
    timestamp: new Date(Date.now() - 21600000), // 6 hours ago
    txHash: "0x3456...7890",
    status: "completed",
  },
];

export function History({ walletConnected }: HistoryProps) {
  if (!walletConnected) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <Calendar className="h-16 w-16 mx-auto mb-6 text-muted-foreground" />
          <h2 className="text-2xl font-bold mb-4">Transaction History</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Connect your wallet to view your transaction history and track your DeFi yield earnings.
          </p>
        </div>
      </div>
    );
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return <ArrowUpRight className="h-4 w-4 text-green-500" />;
      case "withdraw":
        return <ArrowDownLeft className="h-4 w-4 text-orange-500" />;
      case "reward":
        return <DollarSign className="h-4 w-4 text-purple-500" />;
      default:
        return <DollarSign className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="secondary" className="bg-green-500/10 text-green-500 border-green-500/20">Completed</Badge>;
      case "pending":
        return <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Pending</Badge>;
      case "failed":
        return <Badge variant="secondary" className="bg-red-500/10 text-red-500 border-red-500/20">Failed</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const formatTxHash = (hash: string) => {
    return `${hash.slice(0, 8)}...${hash.slice(-6)}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Transaction History</h1>
          <p className="text-muted-foreground">
            Track all your deposits, withdrawals, and reward claims in one place.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            {mockTransactions.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No transactions yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Start by making your first deposit to begin earning yield
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {mockTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between p-4 rounded-lg border bg-card/50 hover:bg-card/80 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        {getTransactionIcon(tx.type)}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium capitalize">{tx.type}</span>
                          {getStatusBadge(tx.status)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(tx.timestamp)} • {formatTxHash(tx.txHash)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold">
                        {tx.type === "withdraw" ? "-" : "+"}${tx.amount.toLocaleString(undefined, { 
                          minimumFractionDigits: 2, 
                          maximumFractionDigits: 6 
                        })}
                      </div>
                      <div className="text-sm text-muted-foreground">{tx.token}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-lg bg-muted/30">
                <div className="text-2xl font-bold text-green-500 mb-1">
                  ${mockTransactions
                    .filter(tx => tx.type === "deposit")
                    .reduce((sum, tx) => sum + tx.amount, 0)
                    .toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Total Deposited</div>
              </div>
              
              <div className="text-center p-4 rounded-lg bg-muted/30">
                <div className="text-2xl font-bold text-purple-500 mb-1">
                  ${mockTransactions
                    .filter(tx => tx.type === "reward")
                    .reduce((sum, tx) => sum + tx.amount, 0)
                    .toFixed(2)}
                </div>
                <div className="text-sm text-muted-foreground">Total Rewards</div>
              </div>
              
              <div className="text-center p-4 rounded-lg bg-muted/30">
                <div className="text-2xl font-bold text-orange-500 mb-1">
                  ${mockTransactions
                    .filter(tx => tx.type === "withdraw")
                    .reduce((sum, tx) => sum + tx.amount, 0)
                    .toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Total Withdrawn</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}