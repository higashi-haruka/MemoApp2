import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Checkbox } from "react-native-paper";

export default function MemoDetail() {
  return (
    <View style={styles.container}>
      <View style={styles.headerArea}>
        <Text style={styles.headerTitle}>記録詳細</Text>
        <TouchableOpacity style={styles.button}>
          <Text>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text>Egit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text>Delete</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logoutButton}>
          <Text>logout</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.memoDetailArea}>
        <Text>memoTitle</Text>
        <Text>memo日付</Text>
        <Text>memo写真</Text>
        <View style={styles.memoDetail}>
          <Text>FROM:</Text>
          <Text>---</Text>
          <Text>TO:</Text>
          <Text>---</Text>
          <Text>RUN:</Text>
          <Text>---km</Text>
          <Text>FUEL:</Text>
          <Text>---L</Text>
          <Text>（HIGHWAY:</Text>
          <Checkbox />
          <Text>）</Text>
        </View>
      </View>
      <View style={styles.memoArea}>
        <TextInput style={styles.memo}>memomemo</TextInput>
        <TouchableOpacity style={styles.openButton}>
          <Text>open</Text>
        </TouchableOpacity>
      </View>
      <Text>---------------------------</Text>
      <Text style={styles.tag}>#タグ</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c3e0abff",
    alignItems: "center",
    justifyContent: "center",
  },
  inputArea: {
    margin: 20, // 要素の外側の余白
  },
  textInput: {
    margin: 7,
    paddingHorizontal: 10, // 要素の内側の余白（左右）
    height: 43, // 高さ
    width: 320, // 幅
    borderRadius: 6, // 要素の境界の外側の角を丸める
    backgroundColor: "#eee",
    fontSize: 18, // 文字の大きさ
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    height: 43,
    width: 300,
    backgroundColor: "#d3c893ff",
    borderRadius: 10,
  },
  loginButton: {
    backgroundColor: "#c57b5bff",
    marginBottom: 10,
  },
  loginText: {
    color: "white", // 文字の色
    fontWeight: "bold", // 文字の太さ
    fontSize: 16,
  },
  createUserText: {
    color: "#555",
  },
});
