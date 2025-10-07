import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";

export default function List() {
  return (
    <View style={styles.container}>
      <View style={styles.headerArea}>
        <Text style={styles.headerTitle}>記録一覧</Text>
        <View style={styles.searchArea}>
          <TextInput style={styles.textInput} placeholder="search" />
          <TouchableOpacity style={styles.searchButton}>
            <Text>search</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.newButton}>
          <Text>new</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logoutButton}>
          <Text>logout</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.memoListArea}>
        <Text>2025_________</Text>
        <Text>9/27</Text>
        <Text>memoTitle</Text>
      </View>
      <View style={styles.totalArea}>
        <Text>TOTAL</Text>
        <Text>・Days:</Text>
        <Text>---日</Text>
        <Text>・Run:</Text>
        <Text>---km</Text>
        <Text>・Fuel:</Text>
        <Text>---L</Text>
        <Text>・燃費:</Text>
        <Text>---km/L</Text>
      </View>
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
