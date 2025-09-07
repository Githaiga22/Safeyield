import { useState } from "react";
import { LandingPage } from "@/components/LandingPage";
import { Header } from "@/components/Header";
import { Navigation } from "@/components/Navigation";
import { Dashboard } from "@/components/Dashboard";
import { History } from "@/components/History";
import { AIAssistant } from "@/components/AIAssistant";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [showApp, setShowApp] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string>();
  const [darkMode, setDarkMode] = useState(true);
  const { toast } = useToast();

  const handleGetStarted = () => {
    setShowApp(true);
  };

  const handleWalletConnect = async () => {
    // Mock wallet connection
    try {
      // In a real app, this would use Web3 providers like MetaMask
      const mockAddress = "0x742f3b9e99A8A6F2A7B6C8F5D4E7A2B9C8F5E6D7";
      setWalletAddress(mockAddress);
      setWalletConnected(true);
      
      toast({
        title: "Wallet Connected",
        description: "Your wallet has been successfully connected to SafeYield.",
      });
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Failed to connect wallet. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleWalletDisconnect = () => {
    setWalletConnected(false);
    setWalletAddress(undefined);
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected.",
    });
  };

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
    // In a real app, this would persist the preference
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard walletConnected={walletConnected} />;
      case "history":
        return <History walletConnected={walletConnected} />;
      default:
        return <Dashboard walletConnected={walletConnected} />;
    }
  };

  // Show landing page by default, app after "Get Started"
  if (!showApp) {
    return (
      <div className={`min-h-screen bg-background ${darkMode ? "dark" : ""}`}>
        <LandingPage
          onGetStarted={handleGetStarted}
          walletConnected={walletConnected}
          walletAddress={walletAddress}
          onWalletConnect={handleWalletConnect}
          onWalletDisconnect={handleWalletDisconnect}
          darkMode={darkMode}
          onToggleDarkMode={handleToggleDarkMode}
        />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-background ${darkMode ? "dark" : ""}`}>
      <Header
        walletConnected={walletConnected}
        walletAddress={walletAddress}
        onWalletConnect={handleWalletConnect}
        onWalletDisconnect={handleWalletDisconnect}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
      />
      
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main>{renderContent()}</main>
      
      <AIAssistant />
    </div>
  );
};

export default Index;
