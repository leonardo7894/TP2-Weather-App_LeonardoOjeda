import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import {View} from 'react-native';
import { ChevronRight, ChevronLeft } from "lucide-react-native";


const NavEntreDias = ({hoy, ayer, maniana}: {hoy: Date, ayer:Date, maniana: Date}) => {
  return (
    <View className="flex-row justify-between p-4">
        <View className="flex-row items-center p-2">
            <Icon as={ChevronLeft}/>
            <Text>{formato_fechas(ayer)}</Text>
        </View>
        <View>
            <Text className="text-2xl font-bold">{formato_fechas(hoy)}</Text>
        </View>
        <View className="flex-row items-center p-2">
            <Text>{formato_fechas(maniana)}</Text>
            <Icon as={ChevronRight}/>
        </View>
    </View>
  )
}

const formato_fechas = (fecha: Date) => {
    const Fechas_con_formato_de_dos_digitos = fecha.toLocaleDateString("es-AR", {year: "numeric", day: "2-digit", month: "2-digit"}) 
    return Fechas_con_formato_de_dos_digitos.replace(`/${fecha.getFullYear()}`, "")
}

export default NavEntreDias
