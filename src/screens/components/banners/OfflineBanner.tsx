import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
    isOffline: boolean
};

export default function OfflineBanner( { isOffline }: Props) {
    if (!isOffline) return null;

    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                You are offline.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#eef1f4",
    padding: 10,
    marginHorizontal: 10,
    marginVertical: 5,
    borderRadius: 8
  },
  text: {
    color: "#666666",
    fontWeight: "500",
  }
});