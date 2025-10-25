import React, { useState } from 'react';

import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { Calendar } from 'react-native-calendars';

import Ionicons from '@expo/vector-icons/Ionicons';
import Modal from 'react-native-modal';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

//リスト詳細
const MEMO = [
  { id: '1', day: '10/14', title: 'example run1' },
  { id: '2', day: '10/15', title: 'example run2' },
  { id: '3', day: '10/16', title: 'example run3' },
  { id: '4', day: '10/17', title: 'example run4' },
  { id: '1', day: '10/14', title: 'example run1' },
  { id: '2', day: '10/15', title: 'example run2' },
  { id: '3', day: '10/16', title: 'example run3' },
  { id: '4', day: '10/17', title: 'example run4' },
  { id: '1', day: '10/14', title: 'example run1' },
  { id: '2', day: '10/15', title: 'example run2' },
  { id: '3', day: '10/16', title: 'example run3' },
  { id: '4', day: '10/17', title: 'example run4' },
];

//コンポーネント本体
export default function List() {
  //リストのレンダリング
  const renderItem = ({ item }) => {
    return (
      <View>
        <TouchableOpacity
          style={styles.item}
          onPress={() => {
            memoDetail(item.id);
          }}
        >
          <Text style={styles.day}>{item.day}</Text>
          <Text style={styles.memoTitle}>{item.title}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  //表示フラグ
  const [isVisible, setIsVisible] = useState(false);
  const [isListView, setIsListView] = useState(true);

  //ソート順
  const [sortOrder, setSortOrder] = useState('asc');

  //ソート順切替ボタン押下時
  const toggleSort = () => {
    console.log('ソート順切替ボタンが押されました。');
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    // 実際のソート処理呼び出しはここで行う
    // onSortChange && onSortChange(newOrder);
  };

  //searchボタン押下時
  const search = () => {
    console.log('searchボタンが押されました。');
  };

  //新規作成ボタン押下時
  const newMemo = () => {
    console.log('新規作成ボタンが押されました。');
  };

  //logoutボタン押下時
  const logout = () => {
    console.log('logoutボタンが押されました。');
  };

  //memoDetailボタン押下時
  const memoDetail = (id) => {
    console.log(id + '番のmemoDetailボタンが押されました。');
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerArea}>
        <Text style={styles.headerTitle}>記録一覧</Text>

        <TouchableOpacity onPress={toggleSort} style={styles.sortButton}>
          <MaterialCommunityIcons
            name={
              sortOrder === 'asc' ? 'sort-clock-ascending-outline' : 'sort-clock-descending-outline'
            }
            size={24}
            color='black'
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setIsVisible(true)} style={styles.menuButton}>
          <SimpleLineIcons name='menu' size={24} color='black' />
        </TouchableOpacity>

        <Modal
          isVisible={isVisible}
          onBackdropPress={() => setIsVisible(false)}
          onBackButtonPress={() => setIsVisible(false)}
          style={styles.menu}
        >
          <View style={styles.menuContent}>
            <View style={styles.searchArea}>
              <TextInput style={styles.textInput} placeholder='search' />
              <Ionicons
                style={styles.searchButton}
                onPress={search}
                name='search-sharp'
                size={24}
                color='#bbb'
              />
            </View>
            <TouchableOpacity
              style={styles.button}
              onPress={() => [
                setIsListView(isListView === true ? false : true),
                setIsVisible(false),
              ]}
            ></TouchableOpacity>

            <TouchableOpacity onPress={() => [setIsVisible(false), /* 新規作成画面へ */ newMemo()]}>
              <Text style={styles.menuText}>新規作成</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                (setIsVisible(false) /* ログアウト処理 */, logout());
              }}
            >
              <Text style={styles.menuText}>ログアウト</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </View>
      {isListView === true ? (
        <FlatList
          style={styles.memoListArea}
          data={MEMO}
          renderItem={renderItem}
          keyExtractor={(item, index) => {
            return index.toString();
          }}
        />
      ) : (
        <Calendar
          firstDay={0} // 0: 日曜始まり, 1: 月曜始まり
          markedDates={{
            '2025-10-22': { marked: true, dotColor: 'green' },
          }}
          onDayPress={(day) => console.log(day.dateString)}
        />
      )}

      <View style={styles.totalArea}>
        <Text style={styles.title}>TOTAL</Text>
        <View style={styles.totalDetail}>
          <Text>・Days:</Text>
          <Text>---</Text>
          <Text>日</Text>
        </View>
        <View style={styles.totalDetail}>
          <Text>・Run:</Text>
          <Text>---</Text>
          <Text>km</Text>
        </View>
        <View style={styles.totalDetail}>
          <Text>・Fuel:</Text>
          <Text>---</Text>
          <Text>L</Text>
        </View>
        <View style={styles.totalDetail}>
          <Text>・燃費:</Text>
          <Text>---</Text>
          <Text>km/L</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c3e0abff',
    alignItems: 'center',
    justifyContent: 'center',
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
  inputArea: {
    margin: 20, // 要素の外側の余白
  },
  searchArea: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: '#eee',
    borderRadius: 50, // 要素の境界の外側の角を丸める。
  },
  searchButton: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    width: 50,
  },
  sortButton: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 15, // 要素が起点の下からどれだけ離れているかを示します
    right: 70, // 要素が起点の右からどれだけ離れているかを示します
    height: 50,
    width: 50,
  },
  menuButton: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 15, // 要素が起点の下からどれだけ離れているかを示します
    right: 20, // 要素が起点の右からどれだけ離れているかを示します
    height: 50,
    width: 50,
  },
  menu: { justifyContent: 'flex-start', alignItems: 'flex-end', margin: 0 },
  menuContent: {
    marginTop: 56,
    marginRight: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    width: 160,
    elevation: 6,
  },
  menuText: { fontSize: 18, paddingVertical: 8 },
  memoListArea: { flex: 1, width: '100%' },
  item: {
    margin: 10,
    padding: 0,
    backgroundColor: '#ffffffff',
    display: 'flex',
    flexDirection: 'row',
  },
  day: { margin: 0, padding: 10, backgroundColor: '#eadda0ff', fontSize: 18, marginRight: 10 },
  memoTitle: { margin: 0, padding: 10, fontSize: 18 },
  totalArea: { padding: 10, width: '100%', backgroundColor: '#eadda0ff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  totalDetail: { flexDirection: 'row' },
  newButton: {
    position: 'absolute', // これを設定することで、他のコンポーネントに邪魔されず固定することができます。
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5dacbd',
    bottom: 40, // 要素が起点の下からどれだけ離れているかを示します
    right: 80, // 要素が起点の右からどれだけ離れているかを示します
    height: 50,
    width: 50,
    borderRadius: 50, // 要素の境界の外側の角を丸める。
  },
  logoutButton: {
    position: 'absolute', // これを設定することで、他のコンポーネントに邪魔されず固定することができます。
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5dacbd',
    bottom: 40, // 要素が起点の下からどれだけ離れているかを示します
    right: 20, // 要素が起点の右からどれだけ離れているかを示します
    height: 50,
    width: 50,
    borderRadius: 50, // 要素の境界の外側の角を丸める。
  },
  textInput: {
    margin: 7,
    paddingHorizontal: 10, // 要素の内側の余白（左右）
    height: 43, // 高さ
    width: 100, // 幅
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
