// Hello everyone! If you're in this file, that means you found the git repo for the project!! 
// This is where all the code will go (not this file specifically, but it will be in the repository)
// As the project develops, changes will be pushed here so that you can view the latest versions.
// And I'll use version tags in the source control so that we can look back at older versions of the game.
// I can't tell you how useful that has been at times when creating my games.
// Also, because you're here, you found my git account, which means you can likely also see all my many incompleted KA games.
// Feel free to look at them. I'm unsure if I'll ever complete them, but I hope to someday.
//import { MainScreen } from "./MainMenu.js";
import { background } from "https://cdn.jsdelivr.net/gh/justusscott03/PJSLibrary@1.1.3/colors.js";
import { Game } from "./Game.js";
import { Time } from "./Time.js";
(function () {
    Game.init({ sceneName: "test" });
    Game.Instance.initAfterCreation();
    function draw(currentTime) {
        //MainScreen();
        background(0);
        Time.run(currentTime);
        Game.Instance.run();
        requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
})();
//# sourceMappingURL=main.js.map