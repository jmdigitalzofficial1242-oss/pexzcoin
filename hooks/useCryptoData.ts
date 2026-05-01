import { useEffect, useState } from "react";

export interface CoinData {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  image: string;
}

export const useCryptoData = () => {
  const [coins, setCoins] = useState<CoinData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMarkets = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h"
      );
      
      if (!response.ok) {
        throw new Error("Failed to fetch market data");
      }

      const data = await response.json();
      setCoins(data);
      setError(null);
    } catch (err: any) {
      setError(err.message);
      // Use fallback data if API fails
      setCoins([
        { id: "bitcoin", symbol: "btc", name: "Bitcoin", current_price: 67234.5, price_change_percentage_24h: 2.45, image: "" },
        { id: "ethereum", symbol: "eth", name: "Ethereum", current_price: 3542.2, price_change_percentage_24h: 3.12, image: "" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMarkets();
  }, []);

  return { coins, loading, error, refresh: fetchMarkets };
};
