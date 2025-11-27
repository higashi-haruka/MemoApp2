import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  ImageBackground,
  Platform,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import { Checkbox } from 'react-native-paper';
import moment from 'moment'; // 日付を扱うためのライブラリ

import { db } from '../../firebase';
import { addDoc, collection } from 'firebase/firestore'; // 保存に必要な関数

import Ionicons from '@expo/vector-icons/Ionicons';
import Foundation from '@expo/vector-icons/Foundation';
import DateTimePicker from '@react-native-community/datetimepicker';
import 'react-native-get-random-values';
import * as ImagePicker from 'expo-image-picker';
import Modal from 'react-native-modal';

export default function Egit({ navigation, route }) {
  // パラメータの取得
  const userId = route.params.userId;

  const savedMemo = route.params.memo;

  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [run, setRun] = useState('');
  const [fuel, setFuel] = useState('');
  const [highway, setHighway] = useState(false);
  const [selectedTags, setSelectedTags] = useState(new Set());
  //画像リスト
  const [items, setItems] = useState([]); // {id, uri, comment}

  // 新規作成
  const memoCreate = async () => {
    const createDate = moment().format('YYYY-MM-DD HH:mm:ss'); // 現在の日付を取得
    const tagArray = Array.from(selectedTags); // 配列へ変換
    const imageData = items.map((item) => ({
      uri: item.uri,
      comment: item.comment,
    }));
    try {
      const memosCollectionRef = collection(db, 'users', userId, 'memos'); // 保存先のコレクションを指定
      await addDoc(memosCollectionRef, {
        title,
        createDate,
        date,
        from,
        to,
        run,
        fuel,
        highway,
        tagArray,
        imageData,
      }); // データを Firestore に保存
      navigation.goBack(); // 前の画面に戻る
    } catch (err) {
      console.error('新規メモ作成に失敗しました:', err); // エラーが発生した場合に表示
    }
  };

  // ヘッダーの設定
  useEffect(() => {
    navigation?.setOptions({
      headerRight: () => {
        return (
          <View style={{ flexDirection: 'row', gap: 15 }}>
            <TouchableOpacity onPress={back}>
              <Ionicons name='arrow-back-circle-outline' size={24} color='black' />
            </TouchableOpacity>
            <TouchableOpacity onPressIn={memoCreate}>
              <Ionicons name='checkbox-outline' size={24} color='black' />
            </TouchableOpacity>
          </View>
        );
      },
    });
  }, [navigation, memoCreate]);

  //backボタン押下時
  const back = () => {
    console.log('backボタンが押されました。');
    navigation.navigate('Detail');
  };

  const onChange = (event, selectedDate) => {
    setShow(Platform.OS === 'ios'); // iOS はピッカーを残すことができる
    if (selectedDate) setDate(selectedDate);
  };

  //タグ候補
  const [availableTags] = useState([
    'ツーリング',
    '整備',
    '写真',
    '日記',
    'キャンプ',
    '高速',
    '雨天',
    '備忘録',
  ]);

  // タグのトグル関数
  const toggleTag = (tag) => {
    setSelectedTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });
  };

  //画像選択ボタン押下時
  const pickImage = async () => {
    console.log('== pickImage START ==');

    try {
      console.log('requesting permission...');
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      console.log('permission result:', perm);

      if (!perm || !perm.granted) {
        console.log('permission not granted, returning');
        Alert.alert('権限が必要です', '写真ライブラリへのアクセスを許可してください。');
        return;
      }

      console.log('launching image library...');
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaType
          ? ImagePicker.MediaType.Images
          : ImagePicker.MediaType?.Images,
        quality: 0.8,
      });
      console.log('after launchImageLibraryAsync, result:', res);

      // 古いバージョンや環境差で構造が違うことがあるため保険処理
      if (!res) {
        console.warn('no result returned from picker');
        return;
      }

      // Cancel 判定のログ
      if (typeof res.canceled !== 'undefined') {
        console.log('res.canceled:', res.canceled);
      } else if (typeof res.cancelled !== 'undefined') {
        console.log('res.cancelled (alt):', res.cancelled);
      }

      if (!res.canceled && !(res.cancelled === true)) {
        const asset = res.assets?.[0] ?? res;
        console.log('asset resolved:', asset);
        if (asset?.uri) {
          const id = `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
          setItems((prev) => [...prev, { id, uri: asset.uri, comment: '' }]);
          console.log('item added', asset.uri);
        } else {
          console.warn('asset has no uri', asset);
        }
      } else {
        console.log('user cancelled the picker');
      }
    } catch (err) {
      console.error('pickImage threw:', err);
      Alert.alert('エラー', `画像選択中に例外: ${err?.message ?? String(err)}`);
    } finally {
      console.log('== pickImage END ==');
    }
  };

  //画像リストのレンダリング
  const renderItem = ({ item }) => (
    <View style={{ flexDirection: 'row', padding: 8 }}>
      <TouchableOpacity
        onPress={() => {
          setSelectedImage(item.uri);
          setPreviewUri(true);
        }}
      >
        <Image source={{ uri: item.uri }} style={{ width: 100, height: 100 }} />
      </TouchableOpacity>
      <View style={{ flex: 1, marginLeft: 8 }}>
        <TextInput
          value={item.comment}
          onChangeText={(t) => updateComment(item.id, t)}
          placeholder='コメント'
        />
      </View>
      <TouchableOpacity onPress={() => removeItem(item.id)} style={{ justifyContent: 'center' }}>
        <Foundation name='page-delete' size={24} color='black' />
      </TouchableOpacity>
    </View>
  );

  const [previewUri, setPreviewUri] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const removeItem = (id) => setItems((prev) => prev.filter((it) => it.id !== id));

  // コメント
  const updateComment = (id, text) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, comment: text } : it)));
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView behavior='padding' style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          {/* TITLE */}
          <View style={styles.row}>
            <Text style={styles.label}>TITLE</Text>
            <TextInput
              id='text_title'
              style={styles.input}
              value={title}
              placeholder='題'
              onChangeText={(t) => {
                setTitle(t);
              }}
              autoCorrect={false}
              autoCapitalize='none'
              multiline={true}
            />
          </View>
          {/* 日付 */}
          <View style={styles.row}>
            <Text style={styles.label}>DATE</Text>

            <Text>{date.toLocaleDateString()}</Text>
            <TouchableOpacity onPress={() => setShow(true)} activeOpacity={0.7}>
              {' '}
              <ImageBackground
                source={require('../../assets/dot-button.png')} // ← ドット柄画像
                resizeMode='repeat'
                style={styles.showButton}
              >
                <Text style={{ color: '#333333d8', fontSize: 14, fontWeight: '500' }}>
                  日付選択
                </Text>
              </ImageBackground>
            </TouchableOpacity>

            {show && (
              <DateTimePicker
                value={date}
                mode='date'
                display={Platform.OS === 'ios' ? 'inline' : 'default'}
                onChange={onChange}
                maximumDate={new Date()} // 最大日付などオプション
              />
            )}
          </View>
          {/* FROM */}
          <View style={styles.row}>
            <Text style={styles.label}>FROM</Text>
            <TextInput
              style={styles.input}
              placeholder='出発地'
              id='text_from'
              value={from}
              onChangeText={(t) => {
                setFrom(t);
              }}
              autoCorrect={false}
              autoCapitalize='none'
              multiline={true}
            />
          </View>

          {/* TO */}
          <View style={styles.row}>
            <Text style={styles.label}>TO</Text>
            <TextInput
              style={styles.input}
              placeholder='到着地'
              id='text_from'
              value={to}
              onChangeText={(t) => {
                setTo(t);
              }}
              autoCorrect={false}
              autoCapitalize='none'
              multiline={true}
            />
          </View>

          {/* RUN + 単位 */}
          <View style={styles.row}>
            <Text style={styles.label}>RUN</Text>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                keyboardType='numeric'
                placeholder='距離'
                id='text_run'
                value={run}
                onChangeText={(t) => {
                  setRun(t);
                }}
                autoCorrect={false}
                autoCapitalize='none'
                multiline={true}
              />
              <Text style={styles.unit}>km</Text>
            </View>
          </View>

          {/* FUEL + 単位 */}
          <View style={styles.row}>
            <Text style={styles.label}>FUEL</Text>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                keyboardType='numeric'
                placeholder='消費量'
                id='text_fuel'
                value={fuel}
                onChangeText={(t) => {
                  setFuel(t);
                }}
                autoCorrect={false}
                autoCapitalize='none'
                multiline={true}
              />
              <Text style={styles.unit}>L</Text>
            </View>
          </View>

          {/* HIGHWAY */}
          <View style={styles.row}>
            <Text style={styles.label}>HIGHWAY</Text>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              <Checkbox
                status={highway ? 'checked' : 'unchecked'}
                onPress={() => setHighway((prev) => !prev)}
                color='#333'
              />
            </View>
          </View>

          {/* タグ（フル幅） */}
          <View style={{ marginTop: 12 }}>
            <Text style={{ marginBottom: 6 }}>タグ</Text>
            <View style={styles.tagArea}>
              {availableTags.map((t) => {
                const active = selectedTags.has(t);
                return (
                  <TouchableOpacity
                    key={t}
                    onPress={() => toggleTag(t)}
                    activeOpacity={0.8}
                    style={[styles.tagButton, active && styles.tagButtonActive]}
                  >
                    <Text style={[styles.tagText, active && styles.tagTextActive]}>{t}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
          {/* PICTURE */}
          <View style={styles.row}>
            <Text style={[styles.label, { alignSelf: 'flex-start' }]}>PICTURE</Text>
            <FlatList
              data={items}
              keyExtractor={(i) => i.id}
              renderItem={renderItem}
              scrollEnabled={false}
            />
          </View>
          <View style={{ flex: 1, alignItems: 'center' }}>
            <TouchableOpacity onPress={pickImage}>
              <Text>画像を追加</Text>
            </TouchableOpacity>
          </View>

          <Modal isVisible={previewUri} onBackdropPress={() => setPreviewUri(false)}>
            <View style={styles.modalContent}>
              {selectedImage && <Image source={{ uri: selectedImage }} style={styles.modalImage} />}
              <TouchableOpacity onPress={() => setPreviewUri(false)} style={{ marginTop: 8 }}>
                <Text style={{ color: '#c57b5bff', fontWeight: '700' }}>閉じる</Text>
              </TouchableOpacity>
            </View>
          </Modal>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#edffffff',
  },
  headerArea: {
    flexShrink: 1,
    flexWrap: 'wrap',
    maxWidth: '100%',
    overflow: 'hidden',

    paddingTop: 50,
    padding: 10,
    width: '100%',
    backgroundColor: '#d3c893ff',
    flexDirection: 'row',
  },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, width: '100%' },
  label: { width: 88, fontSize: 16, color: '#333' },
  input: {
    height: 44,
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 10,
    fontSize: 16,
    shadowColor: '#654321', // ブラウン系の影
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  unit: { marginLeft: 8, fontSize: 16, color: '#333' },

  backButton: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 15, // 要素が起点の下からどれだけ離れているかを示します
    right: 70, // 要素が起点の右からどれだけ離れているかを示します
    height: 50,
    width: 50,
  },

  comfirmButton: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 15, // 要素が起点の下からどれだけ離れているかを示します
    right: 20, // 要素が起点の右からどれだけ離れているかを示します
    height: 50,
    width: 50,
  },

  tagArea: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8, // RN のバージョンで未対応なら下の margin を使う
  },

  tagButton: {
    backgroundColor: 'transparent',
    borderColor: 'rgba(0,0,0,0.06)',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8, // gap の代替
    marginBottom: 8,
  },

  tagButtonActive: {
    backgroundColor: '#ffffffcb', // 選択時の色
    borderColor: '#363636ff',
    borderWidth: 2,
    elevation: 2,
  },

  tagText: {
    fontSize: 13,
    color: '#333',
  },

  tagTextActive: {
    color: '#373d3dff',
    fontWeight: '600',
  },

  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  modalImage: {
    width: 320,
    height: 320,
    resizeMode: 'contain',
    borderRadius: 8,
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
    backgroundColor: '#eee',
    fontSize: 18, // 文字の大きさ
  },
  showButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#654321', // ブラウン系の影
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 43,
    width: 300,
    backgroundColor: '#d3c893ff',
    borderRadius: 10,
  },
});
