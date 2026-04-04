import { Text } from "@/components/ui/text";
import LayoutParaPantallaPrincipal from "@/src/Clima/layoutPrincipal";
import { useFechas } from "@/src/dias/Hooks/index";
import NavEntreDias from "@/src/dias/navEntreDias";

const PantallaIniciarParaClima = () => {
  const { fechas }= useFechas();
  return (
    <LayoutParaPantallaPrincipal>
        <NavEntreDias {...fechas()}/>
    </LayoutParaPantallaPrincipal>
  )

}

export default PantallaIniciarParaClima;



