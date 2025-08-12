import React, { useState } from "react";
import { Button, StyleSheet, View } from "react-native";

import { HelloWave } from "@/components/HelloWave";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";


export default function HomeScreen() {
  // ✅ 상태는 return 바깥, 함수 상단에서 선언
  const [number, setNumber] = useState<number>(0);

  const PressButton = () => {
    const onButtonPress =() => {
      setNumber(number+1);
    }

    return (
      <View style={styles.stepContainer}>
        <Button
          title="누르지마라 ㅋ"
          onPress = {onButtonPress}
        />
        <HelloWave />
      </View>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.titleContainer}>
        {/* ✅ 첫 문구 */}
        <ThemedText type="title" style={{ fontSize: 20 }} > 버튼을 누르면 1이 증가합니다</ThemedText>
        <ThemedText style={{fontSize:20}}> {number} </ThemedText>
      </ThemedView>

      <PressButton />

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:"center",
    alignItems:"center",
  },
  titleContainer: {
    flexDirection: "column",
    alignItems: "center",
    gap: 5,
    marginBottom:10,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
    alignItems:"center",
  },
});
