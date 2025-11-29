/**
 * Allows customizing the behavior of Ctrl+C (SIGINT) in Node.js applications.
 * By default, pressing Ctrl+C will gracefully exit the process with exit code 1.
 * 
 * @module ctrl-c
 */
declare module "ctrl-c" {
    /**
     * Configures whether Ctrl+C should be ignored or trigger the custom handler.
     * 
     * @param ignore - If `true`, Ctrl+C keypress will be ignored. 
     *                 If `false` (default), Ctrl+C will trigger `CtrlC.onPress()`.
     */
    function CtrlC(ignore: boolean): void;

    namespace CtrlC {
        /**
         * Custom handler called when Ctrl+C is pressed (and not ignored).
         * 
         * Default implementation: `() => process.exit(0)`
         * 
         * You can override this function to perform cleanup, logging, or any other action
         * before exiting (or even prevent exit entirely).
         * 
         * @example
         * CtrlC.onPress = () => {
         *   console.log("Goodbye!");
         *   process.exit(0);
         * };
         */
        let onPress: () => void;
    }

    export = CtrlC;
}
