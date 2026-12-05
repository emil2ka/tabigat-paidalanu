// Все объекты урока. map и samples — точность запекания теней неба.
import { island } from './island.js'
import { stump } from './stump.js'
import { drop } from './drop.js'
import { carpet } from './carpet.js'
import { mine } from './mine.js'
import { core } from './core.js'
import { gis } from './gis.js'
import { goals } from './goals.js'
import { sunwind, dome, hourglass } from './resources.js'
import { globe, kz, region, village, access } from './scale.js'
import { city } from './city.js'
import { flows, stairs } from './assess.js'
import { balloon3, balloon2, balloon1 } from './balloons.js'

export const CATALOG = {
  island: { build: island, map: 2048, samples: 80 },
  twin: { build: island, map: 1536, samples: 56 },
  stump: { build: stump, map: 1536, samples: 72 },
  drop: { build: drop, map: 1536, samples: 72 },
  carpet: { build: carpet, map: 1536, samples: 72 },
  mine: { build: mine, map: 1536, samples: 72 },
  core: { build: core, map: 1536, samples: 64 },
  gis: { build: gis, map: 1536, samples: 56 },
  goals: { build: goals, map: 1536, samples: 64 },
  sunwind: { build: sunwind, map: 1024, samples: 56 },
  dome: { build: dome, map: 1024, samples: 56 },
  hourglass: { build: hourglass, map: 1024, samples: 56 },
  globe: { build: globe, map: 1024, samples: 40 },
  kz: { build: kz, map: 1536, samples: 56 },
  region: { build: region, map: 1024, samples: 56 },
  village: { build: village, map: 1024, samples: 56 },
  access: { build: access, map: 1536, samples: 56 },
  city: { build: city, map: 1536, samples: 64 },
  flows: { build: flows, map: 512, samples: 16 },
  stairs: { build: stairs, map: 1536, samples: 56 },
  balloon3: { build: balloon3, map: 512, samples: 40 },
  balloon2: { build: balloon2, map: 512, samples: 40 },
  balloon1: { build: balloon1, map: 512, samples: 40 },
  map0: { build: (m, ctx) => gis(m, ctx, 0), map: 1024, samples: 40 },
  map1: { build: (m, ctx) => gis(m, ctx, 1), map: 1024, samples: 40 },
  map2: { build: (m, ctx) => gis(m, ctx, 2), map: 1024, samples: 40 },
  map3: { build: (m, ctx) => gis(m, ctx, 3), map: 1024, samples: 40 },
}
