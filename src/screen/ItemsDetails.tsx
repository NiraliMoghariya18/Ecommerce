import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { rh, rw } from '../utils/ResponsiveScreen';
import { rf } from '../utils/ResponsiveFont';
import { images } from '../utils/Image';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  StaticScreenProps,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';

type pro = {
  image: string;
};

type product = {
  category?: string;
  description?: string;
  discountPercentage?: number;
  id?: number;
  images?: pro[];
  price?: number;
  star?: number;
  stock?: number;
  title?: string;
};
interface viewableItemsProp {
  index?: number;
  isViewable?: boolean;
  item?: string;
  key?: string;
}

const ItemsDetails = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { items } = route.params as { items: any };
  console.log(items, 'items');
  const [showMoreButton, setShowMoreButton] = useState<boolean>(false);
  const [textShown, setTextShown] = useState<boolean>(false);
  const [numLines, setNumLines] = useState<number>();
  const [currentIndex, setCurrentIndex] = useState(0);

  const discountAmount = items.price * (items.discountPercentage / 100);
  const discountedPrice = items.price - discountAmount;
  const discount = discountedPrice.toFixed(2);

  const stock = items.stock === 0;
  const star = Math.round(items.star);

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  });

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: any[] }) => {
      console.log(viewableItems, 'viewableItems');
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index || 0);
      }
    },
  );

  useEffect(() => {
    setNumLines(textShown ? undefined : 2);
  }, [textShown]);

  const onTextLayout = useCallback(
    (e: any) => {
      console.log(e, 'eeeee');
      if (e.nativeEvent.lines.length > 2 && !textShown) {
        setShowMoreButton(true);
        setNumLines(2);
      }
    },
    [textShown],
  );

  const productDetailStrings = {
    lessText: 'Show less',
    seeText: 'See more..',
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <View style={styles.imageView}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            style={styles.back}
            source={images.back}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.text}>{items.title}</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.scrollViewText}>
          {currentIndex + 1}/{items.images.length}
        </Text>
        <View style={styles.flatListView}>
          <FlatList
            data={items.images}
            renderItem={({ item }) => {
              return (
                <Image
                  source={{ uri: item }}
                  style={styles.image}
                  resizeMode="contain"
                />
              );
            }}
            style={styles.flatList}
            contentContainerStyle={{ gap: 5 }}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            viewabilityConfig={viewabilityConfig.current}
            onViewableItemsChanged={onViewableItemsChanged.current}
          />
          <View style={styles.pagination}>
            {items.images.map((_: number, index: number) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  { opacity: currentIndex === index ? 1 : 0.3 },
                ]}
              />
            ))}
          </View>
        </View>
        <View style={styles.desc}>
          <Text style={styles.description}>Description</Text>
          <View style={styles.descriptionView}>
            <View style={{ flex: 1 }}>
              <Text
                onTextLayout={onTextLayout}
                numberOfLines={numLines}
                style={styles.descriptionText}
                ellipsizeMode="clip"
              >
                {items.description}
              </Text>
              {showMoreButton ? (
                <TouchableOpacity onPress={() => setTextShown(!textShown)}>
                  <Text style={styles.seeMoreButton}>
                    {textShown
                      ? productDetailStrings.lessText
                      : productDetailStrings.seeText}
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>
            <Text style={styles.price}>${items.price}</Text>
          </View>
        </View>

        <View style={styles.line} />
        <View style={styles.stockLView}>
          <View style={styles.stockView}>
            <Text style={styles.stock}>stock</Text>
            <Text style={styles.ratingText}>{items.stock}</Text>
          </View>
          {!stock ? (
            <>
              <View style={styles.button}>
                <Text style={styles.buttonText}>In stock</Text>
              </View>
            </>
          ) : (
            <>
              <View style={[styles.button, { backgroundColor: '#F00D0D' }]}>
                <Text style={styles.buttonText}>Out Of Stock</Text>
              </View>
            </>
          )}
        </View>
        <View style={styles.ratingView}>
          <Text style={styles.rating}>rating</Text>

          <Text style={styles.ratingText}>{items.star}</Text>
        </View>
        <View style={styles.starView}>
          {[1, 2, 3, 4, 5].map((_, index) => {
            const starValue = index + 1;
            const color = starValue <= star ? '#F9C10A' : '#CECED0';

            return (
              <Image
                source={images.star}
                style={[
                  styles.starImage,
                  {
                    tintColor: color,
                  },
                ]}
                resizeMode="contain"
              />
            );
          })}
        </View>

        <View style={styles.discountPercentageView}>
          <View>
            <Text style={styles.discountPercentage}>discount Percentage</Text>
            <Text style={styles.discountNumber}>
              {items.discountPercentage}%
            </Text>
          </View>
          <View style={styles.discountView}>
            <Text style={styles.price}>${discount}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ItemsDetails;

const styles = StyleSheet.create({
  seeMoreButton: { color: '#00623B', fontWeight: 500, marginTop: 2 },

  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  imageView: {
    marginTop: rh(36),
    marginHorizontal: rw(33),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  image: {
    width: rw(361),
    height: rh(246),
  },
  desc: {
    marginTop: rh(42),
    marginHorizontal: rw(34),
  },
  text: {
    fontSize: rf(18),
    fontWeight: 500,
    textAlign: 'center',
    flex: 1,
    marginRight: rw(20),
  },
  description: {
    fontSize: rf(18),
    lineHeight: 20,
    fontWeight: 500,
  },
  descriptionText: {
    fontWeight: 500,
    fontSize: rf(13),
    lineHeight: 20,
    marginRight: rw(35),
    marginTop: rh(10),
  },
  descriptionView: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  price: {
    paddingHorizontal: rw(9),
    paddingVertical: rh(10),
    backgroundColor: '#C4C4C41A',
    borderRadius: rw(10),
    fontSize: rf(23),
    fontWeight: 500,
    color: '#00623B',
  },
  back: {
    height: rh(20),
    width: rw(20),
  },
  line: {
    backgroundColor: '#D9E0DD',
    marginLeft: rw(33),
    marginRight: rw(33),
    marginTop: rh(34),
    height: 1,
  },
  stock: {
    fontWeight: 500,
    fontSize: rf(18),
    lineHeight: 20,
  },
  stockView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: rw(9),
  },
  button: {
    backgroundColor: '#00623B',
    borderRadius: rw(10),
    paddingHorizontal: rh(31),
    paddingVertical: rw(11),
    alignSelf: 'flex-start',
    marginTop: rh(16),
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: rf(15),
    fontWeight: 500,
  },
  rating: {
    fontWeight: 500,
    fontSize: rf(18),
    marginBottom: rh(5),
  },
  ratingText: {
    fontSize: rf(17),
    fontWeight: 500,
    marginRight: rw(9),
    color: '#00623B',
  },
  starImage: {
    width: rw(26),
    height: rh(26),
    marginRight: rw(5),
  },
  discountPercentage: {
    fontSize: rf(18),
    fontWeight: 500,
    lineHeight: 20,
    marginBottom: rh(12),
  },
  discountNumber: {
    fontSize: rf(20),
    fontWeight: 500,
    color: '#00623B',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: rh(50),
  },
  dot: {
    height: rh(6),
    width: rw(6),
    backgroundColor: '#000000',
    marginHorizontal: rw(5),
    borderRadius: rw(5),
  },
  scrollViewText: {
    textAlign: 'right',
    fontWeight: 500,
    fontSize: rf(16),
    marginRight: rw(33),
    marginBottom: rh(36),
    marginTop: rh(24),
  },
  flatList: { flex: 1, marginHorizontal: rw(33) },
  flatListView: { height: rh(246) },
  stockLView: {
    marginLeft: rw(33),
    marginRight: rw(33),
    marginTop: rh(44),
  },
  ratingView: {
    marginHorizontal: rh(33),
    marginTop: rh(37),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  discountPercentageView: {
    marginTop: rh(25),
    marginLeft: rw(33),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: rh(86),
  },
  starView: { marginTop: rh(9), marginLeft: rw(33), flexDirection: 'row' },
  discountView: { marginHorizontal: rw(34) },
});
