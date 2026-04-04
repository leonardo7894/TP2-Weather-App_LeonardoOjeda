import '@/global.css';

import { PortalHost } from '@rn-primitives/portal';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import ProveedorDeTemasClaroOscuro from "@/src/tema_Claro_Oscuro/"
import StackPrincipal from '@/src/stacks/stackPrincipal';
export { FeedBackDeError as ErrorBoundary} from "@/src/feedbacks/Capturadora"

export default function RootLayout() {
  const { colorScheme } = useColorScheme();

  return (
    <ProveedorDeTemasClaroOscuro>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <StackPrincipal />
      <PortalHost />
    </ProveedorDeTemasClaroOscuro>
  );
}

