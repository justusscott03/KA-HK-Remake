export class Time {
    static deltaTime = 0;
    static lastTime = 0;
    static run(currentTime) {
        if (Time.lastTime === 0) {
            Time.lastTime = currentTime;
            return;
        }
        Time.deltaTime = (currentTime - Time.lastTime) / 1000;
        Time.lastTime = currentTime;
    }
}
//# sourceMappingURL=Time.js.map