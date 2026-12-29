/** Rooms are laid out on this stage. Everything in one is a product from the catalogue. */
export const STAGE = { width: 1600, height: 640 };

export interface Placement {
  id: number;
  /** Where the product itself stands on the stage, without the clear space around it. */
  left: number;
  top: number;
  width: number;
  height: number;
  /** Percentages that slide its square picture so the product fills that box. */
  picture: { left: number; top: number; width: number };
}

export interface Room {
  slug: 'living' | 'kitchen' | 'dressing' | 'study';
  name: string;
  paint: string;
  placements: Placement[];
}

export const rooms: Room[] = [
  {
    slug: 'living',
    name: 'Living room',
    paint: 'home',
    placements: [
      {
        id: 44,
        left: 647,
        top: 32,
        width: 196,
        height: 204,
        picture: { left: -29.4, top: -26.4, width: 158.7 },
      },
      {
        id: 12,
        left: 410,
        top: 284,
        width: 670,
        height: 290,
        picture: { left: -7.1, top: -82.4, width: 113.9 },
      },
      {
        id: 13,
        left: 188,
        top: 366,
        width: 174,
        height: 190,
        picture: { left: -24.6, top: -20.6, width: 149.3 },
      },
      {
        id: 47,
        left: 233,
        top: 169,
        width: 83,
        height: 200,
        picture: { left: -102.4, top: -11.3, width: 304.9 },
      },
      {
        id: 45,
        left: 1108,
        top: 216,
        width: 163,
        height: 340,
        picture: { left: -84.2, top: -14.9, width: 268.1 },
      },
      {
        id: 43,
        left: 1288,
        top: 98,
        width: 285,
        height: 500,
        picture: { left: -62.6, top: -17.8, width: 225.2 },
      },
    ],
  },
  {
    slug: 'kitchen',
    name: 'Kitchen',
    paint: 'men',
    placements: [
      {
        id: 49,
        left: 448,
        top: 84,
        width: 104,
        height: 92,
        picture: { left: -30.0, top: -43.8, width: 159.5 },
      },
      {
        id: 27,
        left: 603,
        top: 64,
        width: 63,
        height: 112,
        picture: { left: -65.2, top: -14.5, width: 230.4 },
      },
      {
        id: 34,
        left: 726,
        top: 58,
        width: 58,
        height: 118,
        picture: { left: -78.2, top: -13.3, width: 256.4 },
      },
      {
        id: 46,
        left: 827,
        top: 26,
        width: 157,
        height: 150,
        picture: { left: -31.0, top: -39.1, width: 170.4 },
      },
      {
        id: 66,
        left: 178,
        top: 230,
        width: 333,
        height: 190,
        picture: { left: -17.4, top: -71.9, width: 134.8 },
      },
      {
        id: 73,
        left: 547,
        top: 292,
        width: 86,
        height: 128,
        picture: { left: -61.6, top: -29.9, width: 223.2 },
      },
      {
        id: 71,
        left: 684,
        top: 265,
        width: 252,
        height: 155,
        picture: { left: -22.0, top: -75.4, width: 144.1 },
      },
      {
        id: 51,
        left: 1005,
        top: 120,
        width: 149,
        height: 300,
        picture: { left: -77.2, top: -16.3, width: 255.8 },
      },
      {
        id: 29,
        left: 1209,
        top: 230,
        width: 62,
        height: 190,
        picture: { left: -126.1, top: -7.7, width: 352.1 },
      },
      {
        id: 53,
        left: 1316,
        top: 324,
        width: 158,
        height: 96,
        picture: { left: -16.1, top: -64.2, width: 127.7 },
      },
    ],
  },
  {
    slug: 'dressing',
    name: 'Dressing room',
    paint: 'women',
    placements: [
      {
        id: 177,
        left: 194,
        top: 58,
        width: 181,
        height: 420,
        picture: { left: -85.3, top: -9.7, width: 271.7 },
      },
      {
        id: 179,
        left: 421,
        top: 58,
        width: 147,
        height: 420,
        picture: { left: -113.8, top: -7.0, width: 328.9 },
      },
      {
        id: 166,
        left: 610,
        top: 60,
        width: 211,
        height: 300,
        picture: { left: -57.1, top: -29.4, width: 214.6 },
      },
      {
        id: 83,
        left: 854,
        top: 70,
        width: 201,
        height: 270,
        picture: { left: -46.2, top: -22.5, width: 192.3 },
      },
      {
        id: 173,
        left: 1217,
        top: 220,
        width: 166,
        height: 200,
        picture: { left: -37.7, top: -23.2, width: 175.4 },
      },
      {
        id: 88,
        left: 893,
        top: 466,
        width: 123,
        height: 112,
        picture: { left: -41.2, top: -59.2, width: 182.5 },
      },
      {
        id: 187,
        left: 1178,
        top: 462,
        width: 74,
        height: 112,
        picture: { left: -67.9, top: -33.2, width: 235.8 },
      },
      {
        id: 175,
        left: 1349,
        top: 440,
        width: 93,
        height: 150,
        picture: { left: -64.0, top: -26.0, width: 227.8 },
      },
    ],
  },
  {
    slug: 'study',
    name: 'Study',
    paint: 'technology',
    placements: [
      {
        id: 47,
        left: 418,
        top: 80,
        width: 104,
        height: 250,
        picture: { left: -102.4, top: -11.3, width: 304.9 },
      },
      {
        id: 78,
        left: 592,
        top: 117,
        width: 296,
        height: 215,
        picture: { left: -21.2, top: -56.1, width: 142.5 },
      },
      {
        id: 49,
        left: 900,
        top: 248,
        width: 90,
        height: 80,
        picture: { left: -30.0, top: -43.8, width: 159.5 },
      },
      {
        id: 103,
        left: 1011,
        top: 232,
        width: 98,
        height: 96,
        picture: { left: -38.0, top: -38.4, width: 176.1 },
      },
      {
        id: 101,
        left: 1122,
        top: 200,
        width: 116,
        height: 130,
        picture: { left: -36.1, top: -25.6, width: 171.8 },
      },
      {
        id: 45,
        left: 1317,
        top: 145,
        width: 206,
        height: 430,
        picture: { left: -84.2, top: -14.9, width: 268.1 },
      },
      {
        id: 175,
        left: 531,
        top: 400,
        width: 118,
        height: 190,
        picture: { left: -64.0, top: -26.0, width: 227.8 },
      },
      {
        id: 140,
        left: 698,
        top: 496,
        width: 94,
        height: 96,
        picture: { left: -43.6, top: -42.6, width: 187.3 },
      },
    ],
  },
];
