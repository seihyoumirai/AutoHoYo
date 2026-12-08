function defineGame(key, spec) {
  const jaLocale = Object.freeze({
    ...spec.locales.ja,
    giftSiteUrl: spec.locales.ja.giftSiteUrl || spec.giftSiteUrl || ''
  });
  const enLocale = Object.freeze({
    ...spec.locales.en,
    giftSiteUrl: spec.locales.en.giftSiteUrl || spec.giftSiteUrl || jaLocale.giftSiteUrl
  });
  const locales = Object.freeze({
    ja: jaLocale,
    en: enLocale
  });

  return Object.freeze({
    ...spec,
    key,
    name: jaLocale.name,
    shortName: jaLocale.shortName,
    tabLabel: jaLocale.tabLabel,
    giftSiteUrl: jaLocale.giftSiteUrl,
    signHosts: Object.freeze([...spec.signHosts]),
    locales
  });
}

export const GAMES = Object.freeze({
  GENSHIN: defineGame('GENSHIN', {
    iconPath: '/assets/icons/genshin.png',
    gameBiz: 'hk4e_global',
    exchangeHost: 'https://sg-hk4e-api.hoyoverse.com',
    exchangePath: '/common/apicdkey/api/webExchangeCdkey',
    hoyoCodesParam: 'genshin',
    actId: 'e202102251931481',
    signGameHeader: 'hk4e',
    signHosts: [
      'https://sg-hk4e-api.hoyolab.com',
      'https://sg-hk4e-api.hoyoverse.com'
    ],
    infoPath: '/event/sol/info',
    signPath: '/event/sol/sign',
    checkInSiteUrl: 'https://act.hoyolab.com/ys/event/signin-sea-v3/index.html?act_id=e202102251931481',
    locales: {
      ja: {
        name: '原神',
        shortName: '原',
        tabLabel: '原神',
        giftSiteUrl: 'https://genshin.hoyoverse.com/ja/gift'
      },
      en: {
        name: 'Genshin Impact',
        shortName: 'GI',
        tabLabel: 'Genshin',
        giftSiteUrl: 'https://genshin.hoyoverse.com/en/gift'
      }
    }
  }),
  Honkai_Third: defineGame('Honkai_Third', {
    iconPath: '/assets/icons/honkai3rd.png',
    gameBiz: 'bh3_global',
    exchangeHost: 'https://sg-public-api.hoyoverse.com',
    exchangePath: '/common/apicdkey/api/webExchangeCdkey',
    hoyoCodesParam: 'honkai3rd',
    giftSiteUrl: 'https://www.hoyolab.com/article/4886',
    actId: 'e202110291205111',
    signGameHeader: 'bh3',
    signHosts: [
      'https://sg-act-public-api.hoyolab.com',
      'https://sg-act-public-api.hoyoverse.com'
    ],
    infoPath: '/event/mani/info',
    signPath: '/event/mani/sign',
    checkInSiteUrl: 'https://act.hoyolab.com/bbs/event/signin-bh3/index.html?act_id=e202110291205111',
    locales: {
      ja: {
        name: '崩壊3rd',
        shortName: '崩',
        tabLabel: '崩壊3'
      },
      en: {
        name: 'Honkai Impact 3rd',
        shortName: 'HI3',
        tabLabel: 'Honkai 3rd'
      }
    }
  }),
  STAR_RAIL: defineGame('STAR_RAIL', {
    iconPath: '/assets/icons/starrail.png',
    gameBiz: 'hkrpg_global',
    exchangeHost: 'https://sg-hkrpg-api.hoyoverse.com',
    exchangePath: '/common/apicdkey/api/webExchangeCdkey',
    hoyoCodesParam: 'hkrpg',
    giftSiteUrl: 'https://hsr.hoyoverse.com/gift',
    actId: 'e202303301540311',
    signGameHeader: 'hkrpg',
    signHosts: [
      'https://sg-public-api.hoyolab.com',
      'https://sg-public-api.hoyoverse.com'
    ],
    infoPath: '/event/luna/os/info',
    signPath: '/event/luna/os/sign',
    checkInSiteUrl: 'https://act.hoyolab.com/bbs/event/signin/hkrpg/index.html?act_id=e202303301540311',
    locales: {
      ja: {
        name: '崩壊：スターレイル',
        shortName: '星',
        tabLabel: 'スタレ'
      },
      en: {
        name: 'Honkai: Star Rail',
        shortName: 'HSR',
        tabLabel: 'Star Rail'
      }
    }
  }),
  Nexus_Anima: defineGame('Nexus_Anima', {
    isUnrelease: true,
    iconPath: '/assets/icons/nexusanima.png',
    gameBiz: 'hna_global',
    exchangeHost: 'https://sg-public-api.hoyoverse.com',
    exchangePath: '/common/apicdkey/api/webExchangeCdkey',
    hoyoCodesParam: 'hna',
    giftSiteUrl: 'https://hna.hoyoverse.com/ja-jp/redeem',
    actId: '',
    signGameHeader: 'hna',
    signHosts: [
      'https://sg-act-public-api.hoyolab.com/',
      'https://sg-act-public-api.hoyoverse.com'
    ],
    infoPath: '/event/luna/hna/os/info',
    signPath: '/event/luna/hna/os/sign',
    checkInSiteUrl: '',
    locales: {
      ja: {
        name: '崩壊：ネクサスアニマ',
        shortName: 'ネ',
        tabLabel: 'ネクサス'
      },
      en: {
        name: 'Honkai: Nexus Anima',
        shortName: 'HNA',
        tabLabel: 'Nexus Anima'
      }
    }
  }),
  ZZZ: defineGame('ZZZ', {
    iconPath: '/assets/icons/zzz.png',
    gameBiz: 'nap_global',
    exchangeHost: 'https://public-operation-nap.hoyoverse.com',
    exchangePath: '/common/apicdkey/api/webExchangeCdkey',
    hoyoCodesParam: 'nap',
    giftSiteUrl: 'https://planet.hoyoverse.com/ja-jp/redeem/',
    actId: 'e202406031448091',
    signGameHeader: 'zzz',
    signHosts: [
      'https://sg-act-nap-api.hoyolab.com',
      'https://sg-act-nap-api.hoyoverse.com'
    ],
    infoPath: '/event/luna/zzz/os/info',
    signPath: '/event/luna/zzz/os/sign',
    checkInSiteUrl: 'https://act.hoyolab.com/bbs/event/signin/zzz/index.html?act_id=e202406031448091',
    locales: {
      ja: {
        name: 'ゼンレスゾーンゼロ',
        shortName: '絶',
        tabLabel: 'ZZZ'
      },
      en: {
        name: 'Zenless Zone Zero',
        shortName: 'ZZZ',
        tabLabel: 'ZZZ'
      }
    }
  }),
  Petit_Planet: defineGame('Petit_Planet', {
    iconPath: '/assets/icons/petitplanet.png',
    gameBiz: 'hyg_global',
    exchangeHost: 'https://hyg-sdk-os.hoyoverse.com',
    exchangePath: '/common/apicdkey/api/webExchangeCdkey',
    hoyoCodesParam: 'hyg',
    giftSiteUrl: 'https://planet.hoyoverse.com/ja-jp/redeem',
    actId: 'e202611201450041',
    signGameHeader: 'hyg',
    signHosts: [
      'https://sg-act-public-api.hoyolab.com/',
      'https://sg-act-public-api.hoyoverse.com'
    ],
    infoPath: '/event/luna/hyg/os/info',
    signPath: '/event/luna/hyg/os/sign',
    checkInSiteUrl: 'https://act.hoyolab.com/planet/mx-community/signin/index.html#/pages/index?act_id=e202611201450041&biz=planet',
    locales: {
      ja: {
        name: 'プチプラネット',
        shortName: 'プ',
        tabLabel: 'プチプラ'
      },
      en: {
        name: 'Petit Planet',
        shortName: 'Planet',
        tabLabel: 'Planet'
      }
    }
  }),
  Tears_Of_Themis: defineGame('Tears_Of_Themis', {
    iconPath: '/assets/icons/tot.png',
    gameBiz: 'nxx_global',
    exchangeHost: 'https://public-operation-common.hoyoverse.com',
    exchangePath: '/common/apicdkey/api/webExchangeCdkey',
    hoyoCodesParam: 'tot',
    giftSiteUrl: 'https://tot.hoyoverse.com/gift/#/',
    actId: 'e202202281857121',
    signGameHeader: 'nxx',
    signHosts: [
      'https://sg-act-public-api.hoyolab.com',
      'https://sg-act-public-api.hoyoverse.com'
    ],
    infoPath: '/event/luna/nxx/os/info',
    signPath: '/event/luna/nxx/os/sign',
    checkInSiteUrl: 'https://act.hoyolab.com/bbs/event/signin/nxx/index.html?act_id=e202202281857121',
    locales: {
      ja: {
        name: '未定事件簿',
        shortName: '未',
        tabLabel: '未定'
      },
      en: {
        name: 'Tears of Themis',
        shortName: 'ToT',
        tabLabel: 'Tears of Themis'
      }
    }
  })
});

export const DEFAULT_ENABLED_GAMES = Object.freeze(Object.keys(GAMES));
export const RELEASED_GAME_KEYS = Object.freeze(
  DEFAULT_ENABLED_GAMES.filter(gameKey => !GAMES[gameKey].isUnrelease)
);
export const DEFAULT_GAME_KEY = DEFAULT_ENABLED_GAMES[0];

export function getLocalizedGame(gameKey, lang = 'ja') {
  const base = GAMES[gameKey];
  if (!base) {
    return {
      name: gameKey,
      shortName: gameKey,
      tabLabel: gameKey,
      giftSiteUrl: ''
    };
  }
  const locale = base.locales[lang] || base.locales.ja;
  return {
    ...base,
    ...locale
  };
}

export function getGameAllLocalizedNames(gameKey) {
  const base = GAMES[gameKey];
  if (!base?.locales) return [];
  const names = [];
  for (const loc of Object.values(base.locales)) {
    if (loc?.name && !names.includes(loc.name)) {
      names.push(loc.name);
    }
  }
  return names;
}

