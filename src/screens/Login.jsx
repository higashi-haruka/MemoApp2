import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Keyboard,
  Animated,
  ScrollView,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import { auth } from '../../firebase';

// ログインと新規登録に使用するコンポーネント
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

//コンポーネント本体
export default function Login({ navigation }) {
  // 状態管理
  const [count, setCount] = useState(0);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [isIdFocused, setIsIdFocused] = useState(false);
  const [isPassFocused, setIsPassFocused] = useState(false);

  // ログインを行う関数
  const login = async () => {
    try {
      // 登録処理の実行
      await signInWithEmailAndPassword(auth, id, password);
      console.log('ユーザー登録成功');
      navigation.navigate('List', { userId: 'test@mail.com' });
    } catch (err) {
      // エラー時の処理
      console.error('エラー:', err.code);
      Alert.alert('エラー', '新規登録に失敗しました');
    }
  };

  // ユーザの新規登録を行う関数
  const createUser = async () => {
    try {
      // 登録処理の実行
      await createUserWithEmailAndPassword(auth, id, password);
      console.log('ユーザー登録成功');
      navigation.navigate('List', { userId: 'test@mail.com' });
    } catch (err) {
      // エラー時の処理
      console.error('エラー:', err.code);
      Alert.alert('エラー', '新規登録に失敗しました');
    }
  };

  // キーボードの表示・非表示を監視する
  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true));
    const hideSub = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const logoSize = useRef(new Animated.Value(350)).current; // 初期サイズ
  const logoMargin = useRef(new Animated.Value(100)).current; // 初期位置

  // キーボードの表示・非表示に応じてアニメーションを実行
  useEffect(() => {
    Animated.timing(logoSize, {
      toValue: keyboardVisible ? 80 : 150, // キーボード出たら縮む
      duration: 300,
      useNativeDriver: false,
    }).start();

    Animated.timing(logoMargin, {
      toValue: keyboardVisible ? 40 : 100, // 上に寄せる
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [keyboardVisible]);

  return (
    <ImageBackground
      source={require('../../assets/dot-ribbon.png')} // 背景画像
      style={styles.background}
      imageStyle={styles.image} // 画像自体のスタイル（オプション）
    >
      <KeyboardAvoidingView style={{ flex: 1 }} behavior='padding'>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          keyboardShouldPersistTaps='handled'
        >
          <Animated.Image
            source={require('../../assets/ridelog-logo-clear-removebg-preview.png')}
            style={{
              width: logoSize,
              height: logoSize,
              marginTop: logoMargin,
              alignSelf: 'center',
            }}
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
          <TouchableOpacity style={styles.button} onPress={createUser}>
            <Text style={styles.createUserText}>New User？</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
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
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: 43,
    width: 300,
    backgroundColor: '#f7f7f7cf',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ccc',

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  loginButton: {
    backgroundColor: '#686868ff',
    marginBottom: 10,
    borderColor: '#68686881',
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
