import { render } from '@testing-library/react-native';
import NavEntreDias from '../dias/navEntreDias';
import '@testing-library/jest-native/extend-expect';

describe('', () => {
  test('este test tiene que mostrame ', () => {
      const hoy = new Date("april 14, 2026");
      const ayer = new Date("april 13, 2026");
      const maniana = new Date("april 15 2026");
      const screen = render(<NavEntreDias hoy={hoy} ayer={ayer} maniana={maniana}/>);

      expect(screen.getByText("14/04").toBeOnTheScreen());
      expect(screen.getByText("13/04").toBeOnTheScreen());
      expect(screen.getByText("15/04").toBeOnTheScreen());
  });
});
