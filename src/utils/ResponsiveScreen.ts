import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';

export const rw = (val: number) => {
  return widthPercentageToDP((val * 100) / 428);
};

export const rh = (val: number) => {
  return heightPercentageToDP((val * 100) / 926);
};
