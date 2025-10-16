import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Checkbox } from "react-native-paper";

export default function Egit() {
  return (
    <View style={styles.container}>
      <View style={styles.headerArea}>
        <Text style={styles.headerTitle}>記録編集</Text>
        <TouchableOpacity style={styles.button}>
          <Text>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text>Comfirm</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.memoEditArea}>
        <TextInput style={styles.textInput} placeholder="memoTitle" />
        <TextInput style={styles.textInput} placeholder="-/-" />
        <View style={styles.pictureEditArea}>
          <Text>picture:</Text>
          <TouchableOpacity style={styles.button}>
            <Text>+</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.memoDetail}>
          <Text>FROM:</Text>
          <TextInput style={styles.textInput} placeholder="---" />

          <Text>TO:</Text>
          <TextInput style={styles.textInput} placeholder="---" />

          <Text>RUN:</Text>
          <TextInput style={styles.textInput} placeholder="---" />
          <Text>km</Text>

          <Text>FUEL:</Text>
          <TextInput style={styles.textInput} placeholder="---" />
          <Text>L</Text>

          <Text>（HIGHWAY:</Text>
          <Checkbox />
          <Text>）</Text>

          <Text>WITH:</Text>
          <TextInput style={styles.textInput} placeholder="---" />

          <Text>MEMO:</Text>
          <TextInput style={styles.textInput} placeholder="---" />
        </View>
      </View>
      <View style={styles.tagArea}>
        <TouchableOpacity style={styles.tagButton}>
          <Text>#---</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tagButton}>
          <Text>#---</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tagButton}>
          <Text>#---</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tagButton}>
          <Text>#---</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tagButton}>
          <Text>#---</Text>
        </TouchableOpacity>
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
