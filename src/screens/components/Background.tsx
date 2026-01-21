import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function Background({ children }: { children: React.ReactNode }) {
  return <View style={styles.container}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8F7FEE',
  },
});
