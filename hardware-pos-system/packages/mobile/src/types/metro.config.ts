declare module "@react-native/metro-config" {
  import type { ConfigT } from "metro-config";

  export function getDefaultConfig(
    projectRoot: string
  ): ConfigT;

  export function mergeConfig(
    base: ConfigT,
    override: ConfigT
  ): ConfigT;
}
