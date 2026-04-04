import { PropsWithChildren } from 'react'
import {SafeAreaView} from 'react-native-safe-area-context'; 

const LayoutParaPantallaPrincipal = ({children} : PropsWithChildren) => {
  return (
    <SafeAreaView>{children}</SafeAreaView>
  )
}

export default LayoutParaPantallaPrincipal;
