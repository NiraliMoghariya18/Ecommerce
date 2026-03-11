export interface data {
  category?: string;
  description?: string;
  discountPercentage?: number;
  id?: number;
  images?: string[];
  price?: number;
  star?: number;
  stock?: number;
  title?: string;
}
export type RootStackParamList = {
  Items: undefined;
  ItemsDetails: { items: data };
};
