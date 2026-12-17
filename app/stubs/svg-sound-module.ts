// Web stand-in for react-native-svg's Android touch-sound module.
// react-native-svg 15.16 imports TurboModuleRegistry from "react-native",
// which react-native-web does not export; the module is only used on Android.
export default { playTouchSound(): void {} };
