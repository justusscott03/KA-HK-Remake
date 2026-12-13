export class Time {
    static deltaTime: number = 0;

    private static lastTime: number = 0;

    static run(currentTime: number): void {
        if (Time.lastTime === 0) {
            Time.lastTime = currentTime;
            return;
        }

        Time.deltaTime = (currentTime - Time.lastTime) / 1000;
        Time.lastTime = currentTime;
    }
}