// ──────────────────────────────────────────────
// i18n — UI string translations
// ──────────────────────────────────────────────
// Phase 1: English (en) + Chinese (zh)
// Phase 2+: Spanish, French, German, Japanese

export type Locale = 'en' | 'zh';

export const SUPPORTED_LOCALES: Locale[] = ['en', 'zh'];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  zh: '中文',
};

export const LOCALE_FLAGS: Record<Locale, string> = {
  en: '🇬🇧',
  zh: '🇨🇳',
};

// ──────────────────────────────────────────────
// Translation dictionary
// ──────────────────────────────────────────────

export type TranslationKey =
  | 'nav.explore'
  | 'nav.library'
  | 'nav.stories'
  | 'nav.gifts'
  | 'nav.comingSoon'
  | 'footer.explore'
  | 'footer.about'
  | 'footer.tagline'
  | 'footer.copyright'
  | 'footer.generator'
  | 'footer.library'
  | 'footer.january'
  | 'footer.february'
  | 'footer.march'
  | 'footer.aboutLink'
  | 'footer.privacy'
  | 'footer.terms'
  | 'home.badge'
  | 'home.heading'
  | 'home.subtitle'
  | 'home.cta.primary'
  | 'home.cta.secondary'
  | 'home.quick.heading'
  | 'home.quick.subtitle'
  | 'home.quick.cta'
  | 'home.history.heading'
  | 'home.history.p1'
  | 'home.history.p2'
  | 'home.history.p3'
  | 'home.moreComing'
  | 'generator.title'
  | 'generator.subtitle'
  | 'generator.month'
  | 'generator.day'
  | 'generator.selectMonth'
  | 'generator.selectDay'
  | 'generator.reveal'
  | 'generator.chooseDate'
  | 'generator.howItWorks'
  | 'generator.step1.title'
  | 'generator.step1.desc'
  | 'generator.step2.title'
  | 'generator.step2.desc'
  | 'generator.step3.title'
  | 'generator.step3.desc'
  | 'result.floralIdentity'
  | 'result.shareYourBloom'
  | 'result.downloadCard'
  | 'result.shareTwitter'
  | 'result.sharePinterest'
  | 'result.copyLink'
  | 'result.copied'
  | 'result.deepDive.heading'
  | 'result.deepDive.text'
  | 'result.deepDive.cta'
  | 'result.tryAnother'
  | 'result.tryAnother.cta'
  | 'result.scent.button'
  | 'result.shareWith'
  | 'flower.primaryBadge'
  | 'flower.secondaryBadge'
  | 'flower.family'
  | 'flower.nativeTo'
  | 'flower.bloomsIn'
  | 'flower.victorianLabel'
  | 'flower.mythology'
  | 'flower.history'
  | 'flower.victorianTitle'
  | 'flower.colorMeanings'
  | 'flower.perfumeTitle'
  | 'flower.modernLife'
  | 'flower.tableSetting'
  | 'flower.cta.heading'
  | 'flower.cta.text'
  | 'flower.cta.button'
  | 'library.title'
  | 'library.subtitle'
  | 'library.comingSoon.title'
  | 'library.comingSoon.text'
  | 'stories.title'
  | 'stories.text1'
  | 'stories.text2'
  | 'stories.comingSoon'
  | 'stories.cta'
  | 'gifts.title'
  | 'gifts.text1'
  | 'gifts.text2'
  | 'gifts.comingSoon'
  | 'gifts.cta'
  | 'notFound.title'
  | 'notFound.text'
  | 'notFound.home'
  | 'notFound.generator'
  | 'error.title'
  | 'error.text'
  | 'error.retry'
  | 'error.home'
  | 'season.winter'
  | 'season.spring'
  | 'season.summer'
  | 'season.autumn'
  | 'season.winter';

const translations: Record<Locale, Record<TranslationKey, string>> = {
  en: {
    'nav.explore': 'Explore My Birth Flower',
    'nav.library': 'Flower Library',
    'nav.stories': 'Inspiration & Stories',
    'nav.gifts': 'Gift Inspiration',
    'nav.comingSoon': 'soon',
    'footer.explore': 'Explore',
    'footer.about': 'About',
    'footer.tagline': 'Discover Your Bloom. Explore the meanings, stories, and modern inspiration behind every birth flower.',
    'footer.copyright': 'All rights reserved.',
    'footer.generator': 'Flower Generator',
    'footer.library': 'Flower Library',
    'footer.january': 'January Birth Flower',
    'footer.february': 'February Birth Flower',
    'footer.march': 'March Birth Flower',
    'footer.aboutLink': 'About',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'home.badge': 'Discover Your Bloom',
    'home.heading': 'Birth Flowers: The Complete Guide to All 12 Months',
    'home.subtitle': 'Your birth flower is more than just a bloom — it is a story, a secret language, and a mirror of your soul. Discover what your flower reveals about you.',
    'home.cta.primary': 'Discover Your Birth Flower →',
    'home.cta.secondary': 'Browse Flower Library',
    'home.quick.heading': 'What is <em>Your</em> Birth Flower?',
    'home.quick.subtitle': 'Enter your birth date and receive your digital identity card — a personalized portrait of your flower, your personality, and the famous souls who share your bloom.',
    'home.quick.cta': 'Reveal My Birth Flower →',
    'home.history.heading': 'Where Do Birth Flowers Come From?',
    'home.history.p1': `The tradition of birth flowers traces back to ancient Rome, where flowers were associated with specific deities and their attributes. As the Roman calendar structured the year, certain blooms became linked with certain months — not arbitrarily, but because those flowers bloomed during those months in the Mediterranean climate.`,
    'home.history.p2': `The tradition flourished in Victorian England, where the elaborate language of flowers — floriography — turned every bouquet into a coded message. A birth flower was not just a decoration; it was a statement about the recipient's character. To know someone's birth flower was to know something intimate about their soul.`,
    'home.history.p3': `Today, birth flowers are enjoying a renaissance. In an age of digital disconnection, people are rediscovering the profound satisfaction of understanding the natural symbol tied to their birth. Your birth flower is not random — it is a botanical mirror, reflecting the qualities the natural world saw fit to bestow upon your season.`,
    'home.moreComing': 'More monthly guides coming soon — April through December are in bloom.',
    'generator.title': 'Discover Your Birth Flower',
    'generator.subtitle': 'Select your birth date to reveal your personal birth flower, a poetic portrait of your personality, and the famous souls who share your bloom.',
    'generator.month': 'Month',
    'generator.day': 'Day',
    'generator.selectMonth': 'Select month...',
    'generator.selectDay': 'Select day...',
    'generator.reveal': 'Reveal My Birth Flower',
    'generator.chooseDate': 'Choose Your Date',
    'generator.howItWorks': 'How It Works',
    'generator.step1.title': 'Choose Your Date',
    'generator.step1.desc': 'Select your birth month and day from the dropdowns above.',
    'generator.step2.title': 'Reveal Your Flower',
    'generator.step2.desc': 'Discover which of the two birth flowers belongs to your exact day.',
    'generator.step3.title': 'Share & Explore',
    'generator.step3.desc': 'Download your digital identity card and share it with friends.',
    'result.floralIdentity': 'Your Floral Identity',
    'result.shareYourBloom': 'Share Your Bloom',
    'result.downloadCard': 'Download Card',
    'result.shareTwitter': 'Share on X',
    'result.sharePinterest': 'Pin It',
    'result.copyLink': 'Copy Link',
    'result.copied': '✓ Copied!',
    'result.deepDive.heading': 'Want to Know the Full Story?',
    'result.deepDive.text': "Dive deep into the mythology, history, and modern magic of the {flower}. Discover its Victorian secret language, the perfume that captures its soul, and how to bring its energy into your daily life.",
    'result.deepDive.cta': "Explore the {flower}'s Full Story →",
    'result.tryAnother': "Curious about a friend's birth flower?",
    'result.tryAnother.cta': 'Try Another Date →',
    'result.scent.button': 'Breathe In',
    'result.shareWith': 'You Share Your Bloom With...',
    'flower.primaryBadge': 'Primary Birth Flower',
    'flower.secondaryBadge': 'Secondary Birth Flower',
    'flower.family': 'Family',
    'flower.nativeTo': 'Native to',
    'flower.bloomsIn': 'Blooms in',
    'flower.victorianLabel': 'Victorian meaning',
    'flower.mythology': 'Mythology & Ancient Tales',
    'flower.history': 'History & Cultural Significance',
    'flower.victorianTitle': 'Victorian Floriography',
    'flower.colorMeanings': 'Color Meanings',
    'flower.perfumeTitle': 'Perfume Recommendations',
    'flower.modernLife': 'Modern Life with {flower}s',
    'flower.tableSetting': 'Table Setting Inspiration',
    'flower.cta.heading': 'Discover Your Personal Birth Flower',
    'flower.cta.text': 'Enter your exact birth date to reveal your personal flower, personality traits, and the famous figures who share your bloom.',
    'flower.cta.button': 'Reveal My Birth Flower →',
    'library.title': 'Flower Library',
    'library.subtitle': 'Browse our complete collection of birth flowers, month by month. Each month reveals two flowers with deep histories, rich symbolism, and modern inspiration.',
    'library.comingSoon.title': 'More Blooms Coming Soon',
    'library.comingSoon.text': "We are carefully crafting the stories of April through December's birth flowers — each with the same depth of mythology, history, and modern inspiration. Check back soon, or explore your own birth flower above.",
    'stories.title': 'Stories & Inspiration',
    'stories.text1': 'We are building a community where birth flower stories bloom.',
    'stories.text2': 'Soon, you will be able to share your birth flower story — how it connects to your identity, your memories, and the people you love. Each story will become part of our living archive of floral connection.',
    'stories.comingSoon': 'Coming in Phase 2',
    'stories.cta': 'Discover Your Birth Flower →',
    'gifts.title': 'Gift Inspiration',
    'gifts.text1': 'Thoughtful gifts inspired by the language of flowers.',
    'gifts.text2': 'Soon, you will find curated gift guides for every relationship — from mothers to best friends, from romantic partners to colleagues. Each guide pairs birth flowers with meaningful gift ideas and the perfect words to accompany them.',
    'gifts.comingSoon': 'Coming in Phase 2',
    'gifts.cta': 'Browse Flower Library →',
    'notFound.title': 'Page Not Found',
    'notFound.text': 'Even the most beautiful gardens have paths that lead nowhere. Let us guide you back to somewhere blooming.',
    'notFound.home': 'Return Home',
    'notFound.generator': 'Discover Your Flower',
    'error.title': 'Something Went Wrong',
    'error.text': 'A garden sometimes needs a moment to recover. Please try again, and the blooms will return.',
    'error.retry': 'Try Again',
    'error.home': 'Return Home',
    'season.winter': 'Winter',
    'season.spring': 'Spring',
    'season.summer': 'Summer',
    'season.autumn': 'Autumn',
  },
  zh: {
    'nav.explore': '探索我的生日花',
    'nav.library': '花卉图书馆',
    'nav.stories': '灵感与故事',
    'nav.gifts': '花礼灵感',
    'nav.comingSoon': '即将推出',
    'footer.explore': '探索',
    'footer.about': '关于',
    'footer.tagline': '发现你的绽放。探索每种生日花背后的意义、故事和现代灵感。',
    'footer.copyright': '版权所有。',
    'footer.generator': '生日花生成器',
    'footer.library': '花卉图书馆',
    'footer.january': '一月生日花',
    'footer.february': '二月生日花',
    'footer.march': '三月生日花',
    'footer.aboutLink': '关于我们',
    'footer.privacy': '隐私政策',
    'footer.terms': '服务条款',
    'home.badge': '发现你的绽放',
    'home.heading': '生日花：十二个月完整指南',
    'home.subtitle': '你的生日花不仅仅是一朵花——它是一个故事，一种秘密语言，一面映照你灵魂的镜子。探索你的生日花为你揭示了什么。',
    'home.cta.primary': '发现你的生日花 →',
    'home.cta.secondary': '浏览花卉图书馆',
    'home.quick.heading': '你的生日花是什么？',
    'home.quick.subtitle': '输入你的出生日期，获取你的数字身份卡——一份关于你的花朵、你的个性以及与你共享花期的名人灵魂的个性化肖像。',
    'home.quick.cta': '揭开我的生日花 →',
    'home.history.heading': '生日花的起源是什么？',
    'home.history.p1': '生日花的传统可以追溯到古罗马时代，当时花卉与特定的神祇及其属性相关联。随着罗马历法规范了年份，某些花朵与某些月份产生了联系——这并非随意而为，而是因为这些花在地中海气候中恰好在那些月份盛开。',
    'home.history.p2': '这一传统在维多利亚时代的英国达到鼎盛，精致的花语（Floriography）将每一束花都变成了一封密码信。生日花不仅仅是装饰，它是对收花人品格的一种陈述。了解一个人的生日花，就是了解他们灵魂深处最私密的部分。',
    'home.history.p3': '如今，生日花正在经历一场复兴。在这个数字疏离的时代，人们正在重新发现理解与自己出生相连的自然象征所带来的深刻满足感。你的生日花不是随机的——它是一面植物之镜，映照出大自然认为适合赋予你出生季节的品质。',
    'home.moreComing': '更多月份指南即将推出——四月至十二月正在绽放中。',
    'generator.title': '发现你的生日花',
    'generator.subtitle': '选择你的出生日期，揭示专属于你的生日花、关于你个性的诗意描绘，以及与你共享花期的著名灵魂。',
    'generator.month': '月份',
    'generator.day': '日期',
    'generator.selectMonth': '选择月份...',
    'generator.selectDay': '选择日期...',
    'generator.reveal': '揭开我的生日花',
    'generator.chooseDate': '选择你的日期',
    'generator.howItWorks': '如何使用',
    'generator.step1.title': '选择你的日期',
    'generator.step1.desc': '从上方下拉菜单中选择你的出生月份和日期。',
    'generator.step2.title': '揭晓你的花朵',
    'generator.step2.desc': '发现两种生日花中哪一种属于你确切的那一天。',
    'generator.step3.title': '分享与探索',
    'generator.step3.desc': '下载你的数字身份卡并与朋友分享。',
    'result.floralIdentity': '你的花卉身份',
    'result.shareYourBloom': '分享你的绽放',
    'result.downloadCard': '下载卡片',
    'result.shareTwitter': '分享到 X',
    'result.sharePinterest': 'Pin 到 Pinterest',
    'result.copyLink': '复制链接',
    'result.copied': '✓ 已复制！',
    'result.deepDive.heading': '想知道完整的故事吗？',
    'result.deepDive.text': '深入探索{flower}的神话、历史和现代魔力。发现它的维多利亚秘密语言、捕捉其灵魂的香水，以及如何将它的能量带入你的日常生活。',
    'result.deepDive.cta': '探索{flower}的完整故事 →',
    'result.tryAnother': '好奇朋友的生日花吗？',
    'result.tryAnother.cta': '试试另一个日期 →',
    'result.scent.button': '轻嗅芬芳',
    'result.shareWith': '你与这些名人共享花期...',
    'flower.primaryBadge': '主生日花',
    'flower.secondaryBadge': '次生日花',
    'flower.family': '科属',
    'flower.nativeTo': '原产地',
    'flower.bloomsIn': '花期',
    'flower.victorianLabel': '维多利亚花语',
    'flower.mythology': '神话与古老传说',
    'flower.history': '历史与文化意义',
    'flower.victorianTitle': '维多利亚花语',
    'flower.colorMeanings': '花色含义',
    'flower.perfumeTitle': '香水推荐',
    'flower.modernLife': '{flower}的现代生活',
    'flower.tableSetting': '餐桌布置灵感',
    'flower.cta.heading': '发现你的专属生日花',
    'flower.cta.text': '输入你的确切出生日期，揭示你的专属花朵、个性特征，以及与你共享花期的著名人物。',
    'flower.cta.button': '揭开我的生日花 →',
    'library.title': '花卉图书馆',
    'library.subtitle': '逐月浏览我们完整的生日花收藏。每个月揭示两种花卉，拥有深厚的历史、丰富的象征意义和现代灵感。',
    'library.comingSoon.title': '更多花卉即将到来',
    'library.comingSoon.text': '我们正在精心撰写四月至十二月生日花的故事——每篇都具有同样深度的神话、历史和现代灵感。请稍后再来，或在上方探索你自己的生日花。',
    'stories.title': '灵感与故事',
    'stories.text1': '我们正在建设一个生日花故事盛开的社区。',
    'stories.text2': '很快，你将能够分享你的生日花故事——它如何与你的身份、你的记忆和你所爱的人相连。每个故事都将成为我们活的花卉连接档案的一部分。',
    'stories.comingSoon': '即将在第二阶段推出',
    'stories.cta': '发现你的生日花 →',
    'gifts.title': '花礼灵感',
    'gifts.text1': '以花语为灵感的贴心礼物。',
    'gifts.text2': '很快，你将找到为每种关系精心策划的礼物指南——从母亲到挚友，从恋人到同事。每份指南将生日花与有意义的礼物创意以及陪伴它们的完美词句配对。',
    'gifts.comingSoon': '即将在第二阶段推出',
    'gifts.cta': '浏览花卉图书馆 →',
    'notFound.title': '页面未找到',
    'notFound.text': '即使最美丽的花园也有通往无处的小径。让我们引导你回到繁花盛开的地方。',
    'notFound.home': '返回首页',
    'notFound.generator': '发现你的花朵',
    'error.title': '出现了一些问题',
    'error.text': '花园有时需要片刻恢复。请再试一次，花朵将会归来。',
    'error.retry': '再试一次',
    'error.home': '返回首页',
    'season.winter': '冬季',
    'season.spring': '春季',
    'season.summer': '夏季',
    'season.autumn': '秋季',
  },
};

export function t(key: TranslationKey, locale: Locale, vars?: Record<string, string>): string {
  let text = translations[locale]?.[key] ?? translations.en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(`{${k}}`, v);
    }
  }
  return text;
}
