import { responsiveWidth } from "react-native-responsive-dimensions";
 
export const responsiveScale = (value: number): number => responsiveWidth(value / 3.15);