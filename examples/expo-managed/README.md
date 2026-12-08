# Expo-managed example

This example uses Expo's managed workflow and Metro to load the local
`@itaikta/react-native-modal` package.
Metro resolves dependencies from the example before the repository root so the
app and linked package share one React Native instance.

From the repository root, install the package dependencies:

```sh
corepack yarn install
```

Then install the example dependencies and start Expo:

```sh
cd examples/expo-managed
corepack yarn install
corepack yarn start
```

Press `a` in the Expo CLI to open the app on an Android emulator, or scan the
QR code with Expo Go. To run on iOS, use `corepack yarn ios` on macOS.
