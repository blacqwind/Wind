import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export function FlexboxScreen() {
  const [isRow, setIsRow] = useState(true);

  return (
    <View style={styles.container}>
      <Button title="Toggle Me" onPress={() => setIsRow(!isRow)} />

      <View
        style={[
          styles.boxContainer,
          {
            flexDirection: isRow ? "row" : "column",
            justifyContent: isRow ? "space-between" : "flex-start",
            gap: 15,
          },
        ]}
      >
        <View style={[styles.box, { backgroundColor: "yellow" }]}>
          <Text style={styles.text}>yellow</Text>
        </View>

        <View style={[styles.box, { backgroundColor: "orange" }]}>
          <Text style={styles.text}>orange</Text>
        </View>

        <View style={[styles.box, { backgroundColor: "purple" }]}>
          <Text style={styles.text}>purple</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  boxContainer: {
    flex: 1,
    justifyContent: "space-between",
    marginTop: 20,
  },
  box: {
    width: 100,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "20px",
  },
  text: {
    color: "black",
    fontWeight: "bold",
  },
});