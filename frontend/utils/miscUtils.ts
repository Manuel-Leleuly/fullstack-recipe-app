export class MiscUtils {
  static sleepAsync = (durationMs = 200) =>
    new Promise((resolve) => setTimeout(resolve, durationMs));
}
