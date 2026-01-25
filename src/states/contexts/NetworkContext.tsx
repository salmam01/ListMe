import { createContext, useContext } from "react";

type NetworkContextState = {
    isOffline: boolean;
};

export const NetworkContext =
  createContext<NetworkContextState | undefined>(undefined);

export function useNetworkContext() {
    const networkContextState = useContext(NetworkContext);

    if (networkContextState === undefined) {
        throw new Error("useNetworkContextState must be used with a NetworkContextState.");
    }

    return networkContextState;
}