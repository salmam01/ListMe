import { NavigationContainer } from "@react-navigation/native";
import TabNavigator from "./src/navigation/tab/TabNavigator";
import { useEffect, useState } from "react";
import { initDb } from "./src/database/Database";
import { View, ActivityIndicator } from "react-native";
import { NetworkContextProvider } from "./src/states/contextProviders/NetworkContextProvider";

export default function App() {
  const [isDbReady, setIsDbReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        await initDb();
        setIsDbReady(true);
      } catch (error) {
        console.error("Failed to init DB.", error);
      }
    })();
  }, []);

  if (!isDbReady) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NetworkContextProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </NetworkContextProvider>
  );
}
