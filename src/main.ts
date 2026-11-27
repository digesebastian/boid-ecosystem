import { Application, Graphics } from "pixi.js";
import { Starling } from "./starling";
import { Insect } from "./insect"
import { createStarlingTexture, createInsectTexture } from "./textureFactory";
import { Theme } from "./colorTheme";
import { Settings } from "./settings";
import { Blink } from "./blink";

(async () => {
  // Create a new application
  const app = new Application();

  // Initialize the application
  await app.init({ 
    background: Theme.background, 
    resizeTo: window,
    antialias: true, // attempt to smooth edges
  });

  // Append the application canvas to the document body
  document.getElementById("pixi-container")!.appendChild(app.canvas);

  app.stage.eventMode = 'static';
  app.stage.hitArea = app.screen;

  // Create textures for starling and insect
  const starlingTexture = createStarlingTexture(app.renderer);
  const insectTexture = createInsectTexture(app.renderer);

  // Initialize arrays
  const starlings: Starling[] = [];
  const insects: Insect[] = [];
  const blinks: Blink[] = [];

  const debugGraphics = new Graphics();
  app.stage.addChild(debugGraphics);

  let debugMode = false; // Set to true to enable debug mode
  window.addEventListener('keydown', (event) => {
    if (event.key === 'd') {
      debugMode = !debugMode;
      app.canvas.style.border = debugMode ? '3px solid red' : '3px solid transparent'; // Add or remove border based on debug mode
    }
  });

  // spawn a starling at the mouse click position
  app.stage.on('pointertap', (event) => {
      const starling = new Starling(starlingTexture, event.x, event.y, app.screen.width, app.screen.height, debugGraphics);
      console.log(`Created starling at (${event.x}, ${event.y}) with velocity (${starling.velocity.x.toFixed(2)}, ${starling.velocity.y.toFixed(2)})`);
      starlings.push(starling);
      app.stage.addChild(starling.sprite);
    });

  
  let insectTicker = 0;
  app.ticker.add(() => {
    debugGraphics.clear();

    // update starlings
    for (const starling of starlings) {
      starling.steer(starlings);
      if (debugMode) {
        starling.drawDebug();
      }
    }

    // add insects at a regular interval
    insectTicker++;
    if (insectTicker >= Settings.INSECT_TICK_RATE) {
      insectTicker = 0;
      const insect = new Insect(insectTexture, Math.random() * app.screen.width, Math.random() * app.screen.height);
      insects.push(insect);
      app.stage.addChild(insect.sprite);
    }
    
    // remove old blinks
    for (let i = blinks.length - 1; i >= 0; i--) {
      blinks[i].lifetime--;
      if (blinks[i].lifetime <= 0) {
        blinks.splice(i, 1);
      }
    }

    // update insects
    for (let i = 0; i < insects.length; i++) {
      if (insects[i].wantsToDuplicate()) {
        const insect = new Insect(insectTexture, insects[i].position.x, insects[i].position.y);
        insects.push(insect);
        app.stage.addChild(insect.sprite);
      }
      insects[i].update(insects, blinks, i);
    }

    });
})();
