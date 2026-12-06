import {
  BackHandler as RNBackHandler,
  BackPressEventName,
  Platform,
} from 'react-native';

type BackHandlerStatic = typeof RNBackHandler;

const noopBackHandler: BackHandlerStatic = {
  exitApp() {},
  addEventListener(
    eventName: BackPressEventName,
    handler: (event: { type: string; timeStamp: number }) => boolean | undefined,
  ) {
    return { remove: () => {} };
  },
};

export const BackHandler: BackHandlerStatic =
  Platform.OS === 'web' ? noopBackHandler : require('react-native').BackHandler;
