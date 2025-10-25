import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Button,
  Platform,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import { Checkbox } from 'react-native-paper';
import Ionicons from '@expo/vector-icons/Ionicons';
import DateTimePicker from '@react-native-community/datetimepicker';
import 'react-native-get-random-values';
import * as ImagePicker from 'expo-image-picker';
import { v4 as uuidv4 } from 'uuid';

export default function Egit() {
  //表示フラグ
  const [isVisible, setIsVisible] = useState(false);

  //モードフラグ
  const [isnew, setIsNew] = useState(false);

  //backボタン押下時
  const back = () => {
    console.log('backボタンが押されました。');
  };

  //confirmボタン押下時
  const confirm = () => {
    console.log('confirmボタンが押されました。');
  };

  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);

  const onChange = (event, selectedDate) => {
    setShow(Platform.OS === 'ios'); // iOS はピッカーを残すことができる
    if (selectedDate) setDate(selectedDate);
  };

  const [highway, setHighway] = useState(false);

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

  const [selectedTags, setSelectedTags] = useState(new Set());

  // タグのトグル関数
  const toggleTag = (tag) => {
    setSelectedTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });
  };

  //画像リスト
  const [items, setItems] = useState([]); // {id, uri, comment}

  //画像選択ボタン押下時
  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('権限が必要');
      return;
    }

    // 画像選択
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaType.Images,
      quality: 0.8,
    });
    if (!res.canceled) {
      const asset = res.assets?.[0];
      setItems((prev) => [...prev, { id: uuidv4(), uri: asset.uri, comment: '' }]);
    }
  };

  //画像リストのレンダリング
  const renderItem = ({ item }) => (
    <View style={{ flexDirection: 'row', padding: 8 }}>
      <Image source={{ uri: item.uri }} style={{ width: 100, height: 100 }} />
      <View style={{ flex: 1, marginLeft: 8 }}>
        <Text>{item.id}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerArea}>
        <Text style={styles.headerTitle}>{isnew ? '新規登録' : '記録詳細'}</Text>

        <TouchableOpacity onPress={back} style={styles.backButton}>
          <Ionicons name='arrow-back-circle-outline' size={24} color='black' />
        </TouchableOpacity>
        <TouchableOpacity onPress={confirm} style={styles.comfirmButton}>
          <Ionicons name='checkbox-outline' size={24} color='black' />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView behavior='padding' style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          {/* TITLE */}
          <View style={styles.row}>
            <Text style={styles.label}>TITLE</Text>
            <TextInput style={styles.input} placeholder='題' />
          </View>
          {/* 日付 */}
          <View style={styles.row}>
            <Text style={styles.label}>DATE</Text>

            <Text>{date.toLocaleDateString()}</Text>
            <Button title='日付選択' onPress={() => setShow(true)} />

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
            <TextInput style={styles.input} placeholder='出発地' />
          </View>

          {/* TO */}
          <View style={styles.row}>
            <Text style={styles.label}>TO</Text>
            <TextInput style={styles.input} placeholder='到着地' />
          </View>

          {/* RUN + 単位 */}
          <View style={styles.row}>
            <Text style={styles.label}>RUN</Text>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                keyboardType='numeric'
                placeholder='距離'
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
            <Text style={styles.label}>PICTURE</Text>
            <FlatList
              data={items}
              keyExtractor={(i) => i.id}
              renderItem={renderItem}
              scrollEnabled={false}
            />

            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={pickImage}>
                <Text>画像を追加</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c3e0abff',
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
    backgroundColor: '#c57b5bff', // 選択時の色
    borderColor: '#c57b5bff',
    elevation: 2,
  },

  tagText: {
    fontSize: 13,
    color: '#333',
  },

  tagTextActive: {
    color: '#fff',
    fontWeight: '600',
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
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 43,
    width: 300,
    backgroundColor: '#d3c893ff',
    borderRadius: 10,
  },
  loginButton: {
    backgroundColor: '#c57b5bff',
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
