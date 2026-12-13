export interface ImageCredit {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  sourceUrl: string;
  author: string;
  licenseOrUsageNote: string;
}

/** Hotlinked Wikimedia Commons thumbnail for a file name. */
export function commonsImage(fileName: string, width = 1920): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    fileName.replace(/ /g, "_"),
  )}?width=${width}`;
}

function commonsPage(fileName: string): string {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileName.replace(/ /g, "_"))}`;
}

function credit(
  id: string,
  fileName: string,
  alt: string,
  width: number,
  height: number,
  author: string,
  license: string,
): ImageCredit {
  return {
    id,
    src: commonsImage(fileName),
    alt,
    width,
    height,
    sourceUrl: commonsPage(fileName),
    author,
    licenseOrUsageNote: `${license}；經由 Wikimedia Commons 縮圖顯示，未修改內容。`,
  };
}

export const imageCredits: ImageCredit[] = [
  credit(
    "opera-house-hero",
    "Sydney Opera House and Harbour Bridge, southeast view 20230224 1.jpg",
    "從東南方望向雪梨歌劇院與港灣大橋",
    7924,
    4457,
    "DXR",
    "CC BY-SA 4.0",
  ),
  credit(
    "opera-house-dec",
    "Sydney Opera House - Dec 2008.jpg",
    "夜晚燈光下的雪梨歌劇院與市區天際線",
    2544,
    1406,
    "Diliff",
    "CC BY-SA 3.0",
  ),
  credit(
    "qvb",
    "Sydney (AU), Queen Victoria Building -- 2019 -- 3580.jpg",
    "維多利亞女王大廈的砂岩外觀與圓頂",
    5539,
    4154,
    "Dietmar Rabich",
    "CC BY-SA 4.0",
  ),
  credit(
    "darling-harbour",
    "Sydney (AU), Darling Harbour -- 2019 -- 3193-5.jpg",
    "達令港港灣與周邊建築",
    6700,
    4467,
    "Dietmar Rabich",
    "CC BY-SA 4.0",
  ),
  credit(
    "bondi",
    "Bondi Beach, southwest view 20230224 1.jpg",
    "邦代海灘與南端的 Icebergs 海水泳池",
    7703,
    4333,
    "DXR",
    "CC BY-SA 4.0",
  ),
  credit(
    "usyd",
    "SydneyUniversity FrontLawns.jpg",
    "雪梨大學砂岩主樓與前方草坪",
    7821,
    2588,
    "Toby Hudson",
    "CC BY-SA 3.0",
  ),
  credit(
    "harbour-bridge",
    "Sydney (AU), Harbour Bridge -- 2019 -- 2114.jpg",
    "雪梨港灣大橋鋼拱",
    6720,
    4480,
    "Dietmar Rabich",
    "CC BY-SA 4.0",
  ),
  credit(
    "view-from-opera-house",
    "Sydney (AU), View from Opera House, Harbour Bridge -- 2019 -- 3070.jpg",
    "從歌劇院望向港灣大橋",
    6720,
    3780,
    "Dietmar Rabich",
    "CC BY-SA 4.0",
  ),
  credit(
    "harbour-bridge-2975",
    "Sydney (AU), Harbour Bridge -- 2019 -- 2975.jpg",
    "港灣大橋與雪梨港",
    6720,
    3780,
    "Dietmar Rabich",
    "CC BY-SA 4.0",
  ),
  credit(
    "harbour-night",
    "Sydney harbour bridge night.jpg",
    "夜晚燈光下的雪梨港灣大橋",
    4856,
    1495,
    "Antilived",
    "CC BY-SA 3.0",
  ),
];

export function imageById(id: string): ImageCredit {
  const image = imageCredits.find((candidate) => candidate.id === id);
  if (!image) throw new Error(`Unknown image: ${id}`);
  return image;
}
