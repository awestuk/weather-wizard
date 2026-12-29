const choices = [
  'Hours of steady rain',
  'A sharp band of rain, then cooler air',
  'Mostly dry with passing wisps',
  'Local showers with sunny gaps',
];
const first = [
  'Fine white hooks high in a blue sky',
  'A single sighting of cirrus tells you little. Watch whether the wisps multiply or start to thin out.',
  12,
  'SE 6',
  1017,
];
const skies = [
  {
    name: 'Warm front',
    location: 'Wiltshire',
    hour: 7,
    answer: 0,
    speed: 35,
    distance: 210,
    why: 'The high wisps spread into a veil, then a thicker, lower sheet. Warm, moist air rising gently over cooler air can produce a broad area of steady rain.',
    detail:
      'The leading edge of the rain starts about 210 km away. The warm front follows behind it. Rain can arrive well before the surface air turns milder.',
    clues: [
      [0, ...first],
      [
        2,
        'A milky veil spreads across the sky',
        'The cirrus is joining up. Light bending through ice crystals in cirrostratus can form a halo. Does the veil keep thickening?',
        12,
        'SE 9',
        1015,
      ],
      [
        4,
        'The sun is a watery disc',
        'Shadows fade as a grey sheet of altostratus covers the valley. The air pressure has been falling steadily.',
        13,
        'SSE 12',
        1013,
      ],
      [
        6,
        'Low grey sheet with steady rain',
        'The hills disappear into rain beneath nimbostratus. What began as a few threads of ice has become a much deeper layer.',
        12,
        'S 14',
        1010,
      ],
      [
        9,
        'Rain continues across the valley',
        'Broad ascent keeps feeding the rain. Notice how different this is from a brief shower beneath a single tower.',
        13,
        'S 13',
        1008,
      ],
      [
        11,
        'The rain eases into low cloud',
        'Milder air arrives and the wind turns south-westerly. Low stratus can linger after a warm front.',
        16,
        'SW 12',
        1008,
      ],
    ],
  },
  {
    name: 'Cold front',
    location: 'Herefordshire',
    hour: 11,
    answer: 1,
    speed: 45,
    distance: 90,
    why: 'A connected line of growing clouds approached quickly. A burst of rain, a wind shift and a temperature drop followed as colder air pushed underneath.',
    detail:
      'This example puts a narrow rain band on the cold front. The air behind is cooler. A change of wind and a pressure rise after the passage support the frontal explanation.',
    clues: [
      [
        0,
        'A broken bank of cloud to the west',
        'Start with the gaps between clouds. Is each cloud moving independently or are they joining into a line?',
        19,
        'S 11',
        1009,
      ],
      [
        0.75,
        'A darker line gathers along the horizon',
        'Cloud tops are building quickly and moving together. The wind is picking up.',
        20,
        'SSW 16',
        1007,
      ],
      [
        1.5,
        'A continuous wall of tall clouds',
        'The sunny gaps are closing along one advancing edge. Look for a short, marked change rather than hours of gradual thickening.',
        20,
        'SW 21',
        1005,
      ],
      [
        2,
        'A burst of heavy rain sweeps through',
        'A narrow band of heavy rain passes overhead. Air is being forced up rapidly along the boundary.',
        15,
        'W 26',
        1004,
      ],
      [
        2.5,
        'Brighter sky opens to the west',
        'The air is cooler, the wind has swung round and pressure is recovering. Those clues together suggest a cold front.',
        13,
        'WNW 18',
        1007,
      ],
      [
        4,
        'Clear spells and scattered cumulus',
        'The rain band has gone. More showers may develop in the cooler air behind it.',
        13,
        'W 15',
        1009,
      ],
    ],
  },
  {
    name: 'Passing cirrus',
    location: 'Wiltshire',
    hour: 7,
    answer: 2,
    why: 'The opening sky was identical to Sky 1. The wisps broke up, the light stayed sharp and pressure barely moved. The main rain band passed to the north.',
    detail:
      'The rain track misses the valley. High ice cloud can spread a long way from where the air is rising. A feather of cloud alone cannot tell you whether that rain will reach you.',
    clues: [
      [0, ...first],
      [
        2,
        'Blue gaps between the wisps',
        'The high cloud is drifting through. There is still no veil and the pressure is almost unchanged.',
        13,
        'SE 6',
        1017,
      ],
      [
        4,
        'More blue sky and crisp shadows',
        'The streaks are thinning. There is no sign of a lowering sheet, and the hills are still sharp.',
        16,
        'S 7',
        1018,
      ],
      [
        6,
        'A few filaments drift away',
        'That first cirrus belonged to a system passing farther north. Watch the trend, not just the first cloud.',
        18,
        'S 7',
        1018,
      ],
      [
        9,
        'A dry afternoon',
        'The valley stayed dry despite the morning wisps. Compare the second observation with Sky 1.',
        20,
        'SW 6',
        1018,
      ],
      [
        11,
        'Evening sunshine',
        'A dry outcome was more likely once the wisps thinned, though the first view alone could not settle it.',
        17,
        'SW 4',
        1019,
      ],
    ],
  },
  {
    name: 'Scattered showers',
    location: 'Shropshire',
    hour: 10,
    answer: 3,
    why: 'Separate cloud towers grew upwards with blue sky between. Only one crossed our valley. A nearby village could stay dry all afternoon.',
    detail:
      'The shaded patches show isolated rain cells. Each one moves and changes size. Without tracking individual cells, a precise arrival time here would be guesswork.',
    clues: [
      [
        0,
        'Small heaps with level bases',
        'Patches of sunshine are heating the fields. Watch the tops of the cumulus clouds.',
        12,
        'W 8',
        1014,
      ],
      [
        1,
        'Some clouds are growing taller',
        'Several domes are bubbling up independently. The Sun still comes out between them.',
        14,
        'W 10',
        1014,
      ],
      [
        2,
        'A distant grey streak beneath one tower',
        'There are still wide blue gaps. One hill has vanished beneath a cloud, while the next hill is bright.',
        15,
        'W 10',
        1013,
      ],
      [
        3,
        'Rain races across the valley',
        'A single shower is passing through. The sky beyond it is already brighter.',
        12,
        'W 17',
        1013,
      ],
      [
        3.5,
        'Sunlight returns',
        'The temperature fell in the shower and is recovering. Individual towers can keep forming nearby.',
        14,
        'W 11',
        1014,
      ],
      [
        5,
        'Sunshine between further showers',
        'A fresh tower is growing in the distance. The risk of showers continues despite the sunshine.',
        15,
        'W 9',
        1013,
      ],
    ],
  },
];
function eta(distance, speed, angle) {
  if (angle >= 90) return null;
  let hours = distance / (speed * Math.cos((angle * Math.PI) / 180));
  return [hours * 0.8, hours * 1.2];
}
// The station should never report the next observation before it happens.
function observationIndex(p) {
  return Math.min(5, Math.floor(p));
}
function rainHere(index, p) {
  if (p < 3 || index === 2) return 0;
  if (index === 0) return Math.min(1, Math.max(0, 5 - p));
  return Math.max(0, 4 - p);
}
function atStage(s, p) {
  const k = Math.min(4, Math.floor(p)),
    a = s.clues[k],
    b = s.clues[k + 1],
    f = p - k;
  return {
    time: s.hour + a[0] + (b[0] - a[0]) * f,
    clue: s.clues[observationIndex(p)],
    temp: a[3] + (b[3] - a[3]) * (p >= 2 && p < 3 && (s.answer === 1 || s.answer === 3) ? 0 : f),
    pressure: a[5] + (b[5] - a[5]) * f,
  };
}
