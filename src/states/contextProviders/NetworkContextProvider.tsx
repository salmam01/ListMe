import { useEffect, useState } from "react";
import { NetworkContext } from "../contexts/NetworkContext";
import * as Network from 'expo-network';

export function NetworkContextProvider({ children }: { children: React.ReactNode }) {
    const [isOffline, setIsOffline] = useState(false);

    const checkConnection = async() => {
        try {
            const connection = await Network.getNetworkStateAsync();
            setIsOffline(!connection.isConnected || !connection.isInternetReachable);

        } catch (err) {
            console.warn("User is offline.");
            setIsOffline(true);
        }
    };

    useEffect(() => {
        checkConnection();

        //  Check connection every 5 seconds
        const interval = setInterval(checkConnection, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <NetworkContext.Provider value={{
            isOffline
        }}>
            {children}
        </NetworkContext.Provider>
    );
}