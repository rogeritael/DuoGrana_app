import { Text, TextProps } from "react-native";
import { fonts } from "../theme/fonts";

type FontWeight = 'regular' | 'medium' | 'semibold' | 'bold'

interface CustomTextProps extends TextProps {
  weight?: FontWeight
}

export default function CustomText(props: CustomTextProps){
  const { weight = 'regular', style, ...rest } = props

  return (
    <Text {...props} style={[ {fontFamily: fonts[weight]}, style ]} />
  )
}
