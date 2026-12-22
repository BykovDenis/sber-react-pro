import {type ITheme, themes} from '@dbykov-ui-kit/core/styles';
import type { IconProps } from '@dbykov-ui-kit/icon';

const iconsPath = `${import.meta.env.BASE_URL}img/icons/`;

export const iconConfig: IconProps = {
  pathname: {
    sm: `${iconsPath}16/`,
    m: `${iconsPath}24/`,
    lg: `${iconsPath}36/`,
  },
};

export const darkTheme: ITheme = {
  ...themes.dark,
  mainBackgroundColor: 'var(--bg)',
  components: {
    ...themes.dark.components,
    Input: {
      ...themes.dark.components?.Input,
      delayDebounce: 300,
    },
  },
};
