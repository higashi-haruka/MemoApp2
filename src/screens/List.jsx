import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native';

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
      <View style={styles.item}>
        <Text style={styles.day}>{item.day}</Text>
        <Text style={styles.memoTitle}>{item.title}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerArea}>
        <Text style={styles.headerTitle}>記録一覧</Text>
        <View style={styles.searchArea}>
          <TextInput style={styles.textInput} placeholder='search' />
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

      <FlatList
        style={styles.memoListArea}
        data={MEMO}
        renderItem={renderItem}
        keyExtractor={(item, index) => {
          return index.toString();
        }}
      />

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
  },
  searchButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5dacbd',
    height: 50,
    width: 50,
    borderRadius: 50, // 要素の境界の外側の角を丸める。
  },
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
