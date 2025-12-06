import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Image,
  Alert,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import Modal from 'react-native-modal';
import { db } from '../../firebase';
import { doc, deleteDoc } from 'firebase/firestore';
import Svg, { Path } from 'react-native-svg';

export default function Detail({ navigation, route }) {
  const userId = route.params.userId;
  const memo = route.params.memo;

  // 日本の都道府県データ
  const prefectures = [
    { name: '北海道', x: 43.06431, y: 141.346879 },
    { name: '青森県', x: 40.824589, y: 140.740548 },
    { name: '岩手県', x: 39.703526, y: 141.152696 },
    { name: '宮城県', x: 38.268579, y: 140.872072 },
    { name: '秋田県', x: 39.718626, y: 140.102381 },
    { name: '山形県', x: 38.240434, y: 140.36369 },
    { name: '福島県', x: 37.750029, y: 140.467771 },
    { name: '茨城県', x: 36.341737, y: 140.446824 },
    { name: '栃木県', x: 36.565912, y: 139.883592 },
    { name: '群馬県', x: 36.390688, y: 139.060453 },
    { name: '埼玉県', x: 35.857033, y: 139.649012 },
    { name: '千葉県', x: 35.60456, y: 140.123154 },
    { name: '東京都', x: 35.689501, y: 139.691722 },
    { name: '神奈川県', x: 35.447734, y: 139.642537 },
    { name: '新潟県', x: 37.902451, y: 139.023245 },
    { name: '富山県', x: 36.695265, y: 137.211305 },
    { name: '石川県', x: 36.594606, y: 136.625669 },
    { name: '福井県', x: 36.065209, y: 136.22172 },
    { name: '山梨県', x: 35.664108, y: 138.568455 },
    { name: '長野県', x: 36.651306, y: 138.180904 },
    { name: '岐阜県', x: 35.391174, y: 136.723657 },
    { name: '静岡県', x: 34.976944, y: 138.383056 },
    { name: '愛知県', x: 35.180209, y: 136.906582 },
    { name: '三重県', x: 34.730278, y: 136.508611 },
    { name: '滋賀県', x: 35.004513, y: 135.868568 },
    { name: '京都府', x: 35.021242, y: 135.755613 },
    { name: '大阪府', x: 34.686344, y: 135.520037 },
    { name: '兵庫県', x: 34.691257, y: 135.183078 },
    { name: '奈良県', x: 34.685274, y: 135.832861 },
    { name: '和歌山県', x: 34.226111, y: 135.1675 },
    { name: '鳥取県', x: 35.503449, y: 134.238261 },
    { name: '島根県', x: 35.472293, y: 133.05052 },
    { name: '岡山県', x: 34.661739, y: 133.935032 },
    { name: '広島県', x: 34.396558, y: 132.459646 },
    { name: '山口県', x: 34.186041, y: 131.470654 },
    { name: '徳島県', x: 34.065761, y: 134.559286 },
    { name: '香川県', x: 34.340112, y: 134.043291 },
    { name: '愛媛県', x: 33.841642, y: 132.765682 },
    { name: '高知県', x: 33.559722, y: 133.531111 },
    { name: '福岡県', x: 33.606389, y: 130.417968 },
    { name: '佐賀県', x: 33.249351, y: 130.298792 },
    { name: '長崎県', x: 32.75004, y: 129.867251 },
    { name: '熊本県', x: 32.7898, y: 130.741584 },
    { name: '大分県', x: 33.23813, y: 131.612645 },
    { name: '宮崎県', x: 31.911034, y: 131.423887 },
    { name: '鹿児島県', x: 31.560171, y: 130.558025 },
    { name: '沖縄県', x: 26.212445, y: 127.680922 },
  ];

  const points = prefectures.map((p) => latLonToPixel(p.name, p.x, p.y, 340, 750));
  const inputRoute = [memo.from, ...Object.values(memo.viaMap), memo.to];
  const routePoints = inputRoute.map((name) => points.find((p) => p.name === name));
  //.map((p) => rotatePoint(p.x, p.y, -30, 410 / 2, 1170 / 2));

  // 緯度経度を画像上のピクセル座標に変換する関数
  function latLonToPixel(name, lat, lon, imgWidth, imgHeight) {
    const minLat = 27.0,
      maxLat = 52.0;
    const minLon = 128.0,
      maxLon = 143.0;

    const x = ((lon - minLon) / (maxLon - minLon)) * imgWidth;
    const y = (1 - (lat - minLat) / (maxLat - minLat)) * imgHeight;
    return { name, x, y };
  }

  function rotatePoint(x, y, angleDeg, centerX, centerY) {
    const angleRad = (Math.PI / 180) * angleDeg;
    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);

    // 中心を基準に回転
    const dx = x - centerX;
    const dy = y - centerY;

    const rx = dx * cos - dy * sin;
    const ry = dx * sin + dy * cos;

    return { x: rx + centerX, y: ry + centerY };
  }

  // スムーズな曲線を描画する関数
  function buildPath(points) {
    if (points.length < 2) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const cx = (prev.x + curr.x) / 2;
      const cy = (prev.y + curr.y) / 2;
      d += ` Q ${cx} ${cy}, ${curr.x} ${curr.y}`;
    }
    return d;
  }

  // 星を描画するコンポーネント
  function SoftStar({ x, y, size = 12, color = '#fde68a' }) {
    const r = size;
    const spikes = 5;
    const step = Math.PI / spikes;
    let d = '';

    for (let i = 0; i < 2 * spikes; i++) {
      const radius = i % 2 === 0 ? r : r / 2;
      const angle = i * step - Math.PI / 2;
      const px = x + Math.cos(angle) * radius;
      const py = y + Math.sin(angle) * radius;
      d += `${i === 0 ? 'M' : 'Q'} ${px} ${py} ${px} ${py} `;
    }
    d += 'Z';

    return <Path d={d} fill={color} />;
  }

  //表示フラグ
  const [isVisible, setIsVisible] = useState(false);

  // ヘッダーの設定
  useEffect(() => {
    navigation?.setOptions({
      headerRight: () => {
        return (
          <View style={{ flexDirection: 'row', gap: 15 }}>
            <TouchableOpacity onPress={back}>
              <Ionicons name='arrow-back-circle-outline' size={24} color='black' />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsVisible(true)}>
              <SimpleLineIcons name='menu' size={24} color='black' />
            </TouchableOpacity>
          </View>
        );
      },
    });
  }, [navigation]);

  //backボタン押下時
  const back = () => {
    console.log('backボタンが押されました。');
    navigation.navigate('List', { userId: 'test@mail.com' });
  };

  //編集ボタン押下時
  const editMemo = () => {
    console.log('編集ボタンが押されました。');
    navigation.navigate('Edit', { userId: userId, memo: memo });
  };

  //削除ボタン押下時
  const deleteMemo = () => {
    Alert.alert(
      '確認', // タイトル
      'DELETEしますか？', // メッセージ
      [
        {
          text: 'キャンセル',
          onPress: () => {
            console.log('キャンセルされました');
          },
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => {
            onDelete(memo.docId);
            navigation.navigate('List', { userId: userId });
          },
        },
      ],
      { cancelable: false }, // Androidでバックキーを無効化
    );
  };

  // メモ削除関数
  const onDelete = async (docId) => {
    try {
      // Firestore内の指定ドキュメントを参照
      const docRef = doc(db, 'users', userId, 'memos', docId);
      // ドキュメントを削除
      await deleteDoc(docRef);
      console.log('ドキュメントの削除に成功しました!');
    } catch (error) {
      console.error('ドキュメントの削除に失敗しました: ', error);
    }
  };

  //logoutボタン押下時
  const logout = () => {
    Alert.alert(
      '確認', // タイトル
      'ログアウトしますか？', // メッセージ
      [
        {
          text: 'キャンセル',
          onPress: () => {
            console.log('キャンセルされました');
          },
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => {
            console.log('OKが押されました');
            navigation.navigate('Login');
          },
        },
      ],
      { cancelable: false }, // Androidでバックキーを無効化
    );
  };

  const { width: SCREEN_W } = Dimensions.get('window');

  const photos = [
    {
      type: 'headerCell',
      title: memo.title,
      date: memo.year + '-' + memo.month + '-' + memo.day,
      tags: memo.tagArray,
      from: memo.from,
      to: memo.to,
      run: memo.run,
      fuel: memo.fuel,
      highway: memo.highway,
    },
    // imageData を map して追加
    ...memo.imageData.map((img, index) => {
      const uriProp =
        typeof img.uri === 'string' && (img.uri.startsWith('file://') || img.uri.startsWith('http'))
          ? { uri: img.uri }
          : img.uri;

      return {
        id: String(index + 1),
        uri: uriProp,
        text: img.comment || `Photo ${index + 1}`,
      };
    }),
  ];

  const NUM_COLUMNS = 2;
  const ITEM_W = Math.floor(SCREEN_W * 0.44); // 列幅（マージン含む）
  const ITEM_H = 200;

  // シード付きで決定的なランダムを返す（再レンダリングで値が変わらない）
  const seededRandom = (seed) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  //Header詳細拡大用
  const [headerModalVisible, setHeaderModalVisible] = useState(false);
  const [headerData, setHeaderData] = useState(null);

  //Cell写真拡大用
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // ランダムなリスト表示用スタイル生成関数
  const renderItem = ({ item, index }) => {
    const jitterX = Math.floor(seededRandom(index + 1) * 20) - 10; // -10..+9
    const jitterY = Math.floor(seededRandom(index + 11) * 16) - 8; // -8..+7
    const rotate = (seededRandom(index + 21) * 24 - 12).toFixed(2); // -12deg..+12deg

    // テープ角度（中央と角用で別角度を生成）
    const tapeRotate = `${(seededRandom(index + 31) * 10 - 5).toFixed(2)}deg`;

    /* ヘッダーセル */
    if (item.type === 'headerCell') {
      return (
        <View style={[styles.itemContainer, { width: '50%' }]}>
          <TouchableOpacity
            activeOpacity={0.95}
            style={[styles.headerCellWrapper]}
            onPress={() => {
              setHeaderData(item);
              setTimeout(() => setHeaderModalVisible(true), 0);
            }}
          >
            <View style={styles.headerCellInner}>
              <Text style={[styles.headerCellText, { fontSize: 20 }]}>{item.title}</Text>
              <Text style={styles.headerCellText}>{item.date}</Text>
            </View>

            {/* タグ群（折返しで表示するパターン） */}

            <View style={styles.tagsWrap}>
              {item.tags.map((t, i) => (
                <View key={`${item.id}-tag-${i}`} style={styles.tagPill}>
                  <Text style={styles.tagText}>{t}</Text>
                </View>
              ))}
            </View>
          </TouchableOpacity>
        </View>
      );
    }

    //写真セル
    return (
      <View style={styles.itemContainer}>
        <TouchableOpacity
          activeOpacity={0.95}
          style={[
            styles.polaroidWrapper,
            {
              width: ITEM_W,
              height: ITEM_H + 36,
              marginHorizontal: 8,
              marginVertical: 12,
              transform: [
                { translateX: jitterX },
                { translateY: jitterY },
                { rotate: `${rotate}deg` },
              ],
            },
          ]}
          onPress={() => {
            setSelectedImage(item.uri);
            setModalVisible(true);
          }}
        >
          <View style={styles.polaroid}>
            <Image source={item.uri} style={styles.polaroidImage} />
            <Text numberOfLines={1} style={styles.caption}>
              {item.text}
            </Text>
          </View>

          <View
            pointerEvents='none'
            style={[
              styles.tape,
              {
                // translateXは中央揃え：leftは50%にせず width に応じて調整
                left: ITEM_W * 0.5 - (ITEM_W * 0.6) / 2, // wrapper内の相対位置
                width: ITEM_W * 0.6,
                transform: [{ rotate: tapeRotate }],
              },
            ]}
          />
        </TouchableOpacity>
      </View>
    );
  };

  // メインコンポーネント
  return (
    <View style={styles.container}>
      <Modal
        isVisible={isVisible}
        onBackdropPress={() => setIsVisible(false)}
        onBackButtonPress={() => setIsVisible(false)}
        style={styles.menu}
      >
        <View style={styles.menuContent}>
          <TouchableOpacity onPress={() => [setIsVisible(false), /* 編集画面へ */ editMemo()]}>
            <Text style={styles.menuText}>編集</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              (setIsVisible(false) /* 削除処理 */, deleteMemo());
            }}
          >
            <Text style={styles.menuText}>DELETE</Text>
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

      <View style={styles.screen}>
        <ImageBackground
          source={require('../../assets/jp-map.png')}
          style={styles.bg}
          resizeMode='cover'
        >
          {/* 半透明のオーバーレイ */}
          <View
            style={{
              ...StyleSheet.absoluteFillObject, // 画面全体に広げる
              backgroundColor: 'rgba(255, 255, 255, 0.55)',
            }}
          />
          <Svg style={StyleSheet.absoluteFill} height='100%' width='100%'>
            {/* 曲線 */}
            <Path d={buildPath(routePoints)} stroke='#2626265b' strokeWidth='3' fill='none' />
            {routePoints.map((p, i) => (
              <SoftStar
                key={i}
                x={p.x}
                y={p.y}
                size={i === 0 || i === routePoints.length - 1 ? 12 : 8}
                color={
                  i === 0 ? '#a7f3d0' : i === routePoints.length - 1 ? '#fffd95ff' : '#20202086'
                }
              />
            ))}
          </Svg>

          <FlatList
            data={photos}
            renderItem={renderItem}
            keyExtractor={(it) => it.id}
            numColumns={NUM_COLUMNS}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            contentContainerStyle={{ paddingBottom: 60, paddingHorizontal: 6 }}
            showsVerticalScrollIndicator
            ListFooterComponent={() => <View style={{ height: 600 }} />} // ← 最後に背景が見える余白を確保
          />

          <Modal
            isVisible={headerModalVisible}
            onBackdropPress={() => setHeaderModalVisible(false)}
          >
            <View style={styles.modalContent}>
              {headerData ? (
                <View style={{ marginTop: 12 }}>
                  <Text>FROM: {headerData.from ?? '---'}</Text>
                  <Text>TO: {headerData.to ?? '---'}</Text>
                  <Text>RUN: {headerData.run ?? '---km'}</Text>
                  <Text>FUEL: {headerData.fuel ?? '---L'}</Text>
                  <Text>【HIGHWAY: {headerData.highway ? 'Yes' : 'No'}】</Text>
                </View>
              ) : (
                <View style={{ marginTop: 12 }}>
                  <Text>データがありません</Text>
                </View>
              )}

              <TouchableOpacity
                onPress={() => setHeaderModalVisible(false)}
                style={{ marginTop: 8 }}
              >
                <Text style={{ color: '#c57b5bff', fontWeight: '700' }}>閉じる</Text>
              </TouchableOpacity>
            </View>
          </Modal>

          <Modal isVisible={modalVisible} onBackdropPress={() => setModalVisible(false)}>
            <View style={styles.modalContent}>
              {selectedImage && <Image source={selectedImage} style={styles.modalImage} />}
              <TouchableOpacity onPress={() => setModalVisible(false)} style={{ marginTop: 8 }}>
                <Text style={{ color: '#c57b5bff', fontWeight: '700' }}>閉じる</Text>
              </TouchableOpacity>
            </View>
          </Modal>
        </ImageBackground>
      </View>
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
  inputArea: {
    margin: 20, // 要素の外側の余白
  },
  backButton: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 15, // 要素が起点の下からどれだけ離れているかを示します
    right: 70, // 要素が起点の右からどれだけ離れているかを示します
    height: 50,
    width: 50,
  },
  headerCellWrapper: {
    width: '92%', // セル内の横余白をつくる
    paddingVertical: 8,
    alignItems: 'flex-end',
  },
  headerCellInner: {
    width: '100%',

    padding: 12,
    borderRadius: 8,
    //elevation: 4,
    alignItems: 'flex-end', // テキストを右揃えにする
  },

  headerCellText: {
    textAlign: 'right',
    alignSelf: 'stretch', // 横幅いっぱいにして right が効くようにする
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  /* タグ群（折返し） */
  tagsWrap: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end', // 右揃えにして行ごとに右端に寄せる
    gap: 6, // RN 0.70未満ではサポート無いので下のマージンで代替
  },

  tagPill: {
    backgroundColor: 'rgba(197,123,91,0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    marginLeft: 6, // gap の代替
    marginBottom: 6, // 行間の余白
    maxWidth: '70%', // 非常に長いタグの崩れを抑える
  },

  tagText: {
    fontSize: 12,
    color: '#8b5e4b',
  },

  screen: { flex: 1, backgroundColor: '#c3e0abff' },
  bg: { flex: 1 },
  itemContainer: {
    width: '50%',
    alignItems: 'center',
  },
  polaroidWrapper: {
    // wrapperはtransformで動かすのでここには基本スタイルのみ
  },
  polaroid: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 6,
    padding: 8,
    paddingBottom: 14,
    alignItems: 'center',
    justifyContent: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 8,
    elevation: 4,
  },
  polaroidImage: {
    width: '100%',
    height: 140,
    borderRadius: 4,
    resizeMode: 'cover',
    marginBottom: 8,
  },
  caption: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    width: '100%',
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
  tape: {
    position: 'absolute',
    top: -12, // ポラロイド上端からはみ出す感じ
    height: 28,
    backgroundColor: 'rgba(255,235,180,0.92)', // テープ色（紙テープ風）
    borderRadius: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    zIndex: 20,
  },
});
