import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
    message?: string
};

export default function ErrorBanner( { message }: Props) {
    if (!message || message.length == 0) return null;

    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                {message}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f8d7da",
    padding: 10,
    margin: 10,
    borderRadius: 8,
  },
  text: {
    color: "#721c24",
    fontWeight: "500",
  }
});