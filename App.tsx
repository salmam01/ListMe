import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './src/navigation/tab/TabNavigator';
import { useEffect, useState } from 'react';
import { initDb } from './src/database/Database';

export default function App() {
  const[isDbReady, setIsDbReady] = useState(false)

  useEffect(() => {
    (async () => {
      try {
        await initDb();
        setIsDbReady(true);
      } catch(error) {
        console.error('Failed to init DB.', error);
      }
    })();
  }, [])

  if (!isDbReady) {
    // TODO: handle 
  }

  return (
      <NavigationContainer>
        <TabNavigator/>
      </NavigationContainer>
  );
}