function moveScenery() {
  // The moon stays fixed. The skyline and streetlights scroll at different speeds.
  for (const layer of Object.values(scenery)) {
    for (const instance of layer.instances) {
      instance.x -= currentLevel.speed * (instance.scrollFactor ?? 0);
      if (layer.loopWidth > 0 && instance.x + instance.width < 0) {
        instance.x += layer.loopWidth;
      }
    }
  }
}

function generateLevel() {
  for (const object of currentLevel.gameObjects) {
    create(object);
  }
}

function create(obj) {
  if (obj.type === "obstacle") {
    makeObstacle(obj);
  } else if (obj.type === "enemy") {
    makeEnemy(obj);
  } else if (obj.type === "powerup") {
    makePowerup(obj);
  } else if (obj.type === "platform") {
    makePlatform(obj);
  } else if (obj.type === "goal") {
    makeGoal(obj);
  }
}

function filterObjects(type) {
  return gameObjects.filter((obj) => obj.type === type);
}

function moveGameObjects(objectList) {
  for (const object of objectList) {
    object.x += object.speedX - currentLevel.speed;
    if (object.type !== "goal" && object.x + object.width < 0) {
      object.toRemove = true;
    }
  }
}

function handleProjectileCollisions() {
  for (let i = 0; i < projectiles.length; i++) {
    const projectile = projectiles[i];
    if (projectile.toRemove) continue;

    for (let j = 0; j < gameObjects.length; j++) {
      const obj = gameObjects[j];
      if (!obj.toRemove && isCollidingWithProjectile(obj, projectile)) {
        handleProjectileObjectCollision(i, j);
        break;
      }
    }
  }
}

function handleHallebotGenericCollisions() {
  for (let i = 0; i < gameObjects.length; i++) {
    const obj = gameObjects[i];
    if (obj.toRemove || obj.type === "platform" || obj.type === "goal") continue;

    if (isGenericCollision(obj)) {
      handleHallebotGenericCollision(i);
    }
  }
}

function triggerLevelTransition() {
  gameObjects = [];
  projectiles = [];
  if (currentLevelIndex < LEVELS.length - 1) {
    currentLevelIndex++;
    currentLevel = LEVELS[currentLevelIndex];
    generateLevel();
  } else {
    player.winConditionMet = true;
  }
}
