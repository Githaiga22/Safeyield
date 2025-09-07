import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wallet, Moon, Sun } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  walletConnected: boolean;
  walletAddress?: string;
  onWalletConnect: () => void;
  onWalletDisconnect: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function Header({
  walletConnected,
  walletAddress,
  onWalletConnect,
  onWalletDisconnect,
  darkMode,
  onToggleDarkMode,
}: HeaderProps) {
  const [isConnecting, setIsConnecting] = useState(false);

  const handleWalletConnect = async () => {
    setIsConnecting(true);
    await onWalletConnect();
    setIsConnecting(false);
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo + App Name */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <img
                src="/logo.png"
                alt="SafeYield Logo"
                className="h-12 w-12 rounded-lg object-contain"
              />
              <h1 className="text-xl font-bold ">
                SafeYield
              </h1>
            </div>
         
          </div>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleDarkMode}
              className="transition-smooth hover:bg-secondary"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </Button>

            {walletConnected ? (
              <Button
                variant="outline"
                onClick={onWalletDisconnect}
                className="flex items-center space-x-2 border-primary/20 hover:border-primary/40 transition-smooth"
              >
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <span className="text-sm">{formatAddress(walletAddress || "")}</span>
              </Button>
            ) : (
              <Button
                onClick={handleWalletConnect}
                disabled={isConnecting}
                className="gradient-primary hover:scale-105 transition-bounce glow-primary text-white border-0"
              >
                <Wallet size={16} className="mr-2" />
                {isConnecting ? "Connecting..." : "Connect Wallet"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
