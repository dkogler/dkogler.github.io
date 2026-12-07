// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 1040, y: 218, width: 168, height: 168 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1560,
    instances: [
      { x: 90, width: 115, height: 248, scrollFactor: 0.25 },
      { x: 305, width: 142, height: 295, scrollFactor: 0.25 },
      { x: 580, width: 104, height: 207, scrollFactor: 0.25 },
      { x: 785, width: 151, height: 310, scrollFactor: 0.25 },
      { x: 1065, width: 121, height: 228, scrollFactor: 0.25 },
      { x: 1280, width: 125, height: 269, scrollFactor: 0.25 },
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1480,
    instances: [
      { x: 235, width: 48, height: 136, scrollFactor: 0.6 },
      { x: 565, width: 54, height: 153, scrollFactor: 0.6 },
      { x: 945, width: 49, height: 139, scrollFactor: 0.6 },
      { x: 1310, width: 56, height: 159, scrollFactor: 0.6 },
    ],
  },
};
