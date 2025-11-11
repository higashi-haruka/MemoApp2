import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
} from 'react-native';

//コンポーネント本体
export default function Login({ navigation }) {
  // 状態管理
  const [count, setCount] = useState(0);
  // useStateの宣言
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [isIdFocused, setIsIdFocused] = useState(false);
  const [isPassFocused, setIsPassFocused] = useState(false);

  //loginボタン押下時
  const login = () => {
    navigation.navigate('List');
  };

  // 例１
  useEffect(() => {
    // 画面がレンダリングされた後、一度だけ実行される
    console.log('一度しか実行されないよ！');
  }, []);

  // 例2
  useEffect(() => {
    // 状態管理している「count」が更新されるたびに実行される
    console.log(`count=${count}`);
  }, [count]);

  return (
    <ImageBackground
      source={require('../../assets/dot-ribbon.png')} // 背景画像
      style={styles.background}
      imageStyle={styles.image} // 画像自体のスタイル（オプション）
    >
      {/* <View style={styles.container}> */}
      {/* ボタンを押すたびにカウント+1 */}
      {/* <Button onPress={() => setCount(count + 1)} title={'カウント'} /> */}
      {/* </View> */}

      <Image
        source={require('../../assets/ridelog-logo-clear-removebg-preview.png')}
        style={{ width: 350, height: 350 }}
      />

      <View style={styles.inputArea}>
        <TextInput
          onFocus={() => setIsIdFocused(true)}
          onBlur={() => setIsIdFocused(false)}
          style={[
            styles.textInput,
            {
              borderColor: isIdFocused ? '#60a5fa' : '#d1d5db',
              backgroundColor: isIdFocused ? '#eff6ff' : '#f9fafb',
            },
          ]}
          value={id}
          autoCorrect={false}
          onChangeText={(text) => {
            setId(text);
          }}
          placeholder='ID'
        />
        <TextInput
          onFocus={() => setIsPassFocused(true)}
          onBlur={() => setIsPassFocused(false)}
          style={[
            styles.textInput,
            {
              borderColor: isPassFocused ? '#60a5fa' : '#d1d5db',
              backgroundColor: isPassFocused ? '#eff6ff' : '#f9fafb',
            },
          ]}
          value={password}
          autoCorrect={false}
          onChangeText={(text) => {
            setPassword(text);
          }}
          placeholder='PASSWORD'
        />
      </View>
      <TouchableOpacity style={[styles.button, styles.loginButton]} onPress={login}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.createUserText}>New User？</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    opacity: 0.5,
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputArea: {
    margin: 20, // 要素の外側の余白
  },
  textInput: {
    borderWidth: 1,
    padding: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#2b1f00ff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    margin: 7,
    paddingHorizontal: 10, // 要素の内側の余白（左右）
    height: 43, // 高さ
    width: 320, // 幅
    borderRadius: 6, // 要素の境界の外側の角を丸める
    backgroundColor: '#eee',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 43,
    width: 300,
    backgroundColor: '#d3c893ff',
    borderRadius: 10,
  },
  loginButton: {
    backgroundColor: '#977945ff',
    marginBottom: 10,
  },
  loginText: {
    color: 'white', // 文字の色
    fontWeight: 'bold', // 文字の太さ
    fontSize: 16,
  },
  createUserText: {
    color: '#555',
  },
});
