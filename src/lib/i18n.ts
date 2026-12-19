import type { LevelId, RoleId } from "@/config/campaign";

export type Locale = "zh-Hans" | "zh-Hant" | "en";

export const SUPPORTED_LOCALES: { code: Locale; label: string }[] = [
  { code: "zh-Hans", label: "简体中文" },
  { code: "zh-Hant", label: "繁體中文" },
  { code: "en", label: "English" },
];

export function resolveLocale(input?: string | null): Locale {
  if (input === "zh-Hant") return "zh-Hant";
  if (input === "en") return "en";
  return "zh-Hans";
}

export interface Dictionary {
  metaTitle: string;
  metaDescription: string;
  topBar: {
    shareCampaign: string;
    language: string;
    shareImage: string;
    shareOnX: string;
    shareOnFacebook: string;
    shareOnLinkedIn: string;
    shareOnWhatsApp: string;
    toggleMenu: string;
  };
  nav: {
    letter: string;
    supporters: string;
    press: string;
    committeeLetter: string;
    contact: string;
    privacy: string;
    writeLetter: string;
    subscribe: string;
    signNow: string;
  };
  banner: {
    badge: string;
    headline: string;
    updateLink: string;
    ctaText: string;
    subscribeBtn: string;
    readLetterBtn: string;
    signLetterBtn: string;
    readSupportersBtn: string;
  };
  hero: {
    headlineLine1: string;
    headlineDemandPrefix: string;
    highlightPill: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    postOnX: string;
    followForUpdates: string;
    downloadShareImage: string;
    counterTitle: string;
    counterLiveNote: string;
    roleStatLabels: {
      current: string;
      former: string;
      faculty: string;
      supporter: string;
    };
  };
  evidence: {
    kicker: string;
    title: string;
    cards: {
      announcement: { tag: string; title: string };
      wayback: { tag: string; title: string };
      youtube: { tag: string; title: string };
      linkedin: { tag: string; title: string };
    };
    captions: {
      beforeOnsiteAlt: string;
      beforeOnsite: string;
      afterOnsiteAlt: string;
      afterOnsite: string;
      beforeOnlineAlt: string;
      beforeOnline: string;
      afterOnlineAlt: string;
      afterOnline: string;
      logosAlt: string;
      logos: string;
      video: string;
    };
  };
  breakdown: {
    competitorsLabel: string;
    asOfPrefix: string;
    outOfPrefix: string;
    outOfSuffix: string;
    footnote: string;
    levels: Record<LevelId, string>;
  };
  liveFeed: {
    title: string;
    liveUpdatedPrefix: string;
    empty: string;
  };
  letter: {
    kicker: string;
    title: string;
    chapters: { num: string; label: string }[];
    confirmedFactsTitle: string;
    confirmedFactsItems: string[];
    confirmedFactsLink: string;
    beliefTitle: string;
    beliefBody: string;
    salutation: string;
    intro: string;
    section01Heading: string;
    section01Paragraphs: string[];
    section02Heading: string;
    section02Paragraphs: string[];
    demandsHeading: string;
    demands: { title: string; body: string }[];
    section04Heading: string;
    closingParagraph: string;
    signOff: string;
    footnote: string;
  };
  supporters: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allRoles: string;
    layoutLabel: string;
    layouts: { row: string; grid: string; quotes: string };
    showingPrefix: string;
    matchingSuffix: string;
    pagePrefix: string;
    pageMid: string;
    pageSuffix: string;
    prev: string;
    next: string;
    pageInputLabel: string;
    totalPagesPrefix: string;
    totalPagesSuffix: string;
    jump: string;
    noResults: string;
  };
  updates: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    submitBtn: string;
    submitting: string;
    success: string;
    consentPrefix: string;
    privacyLink: string;
    latest: {
      kicker: string;
      title: string;
      signDate: string;
      salutation: string;
      intro: string;
      lead: string;
      listTitle: string;
      highlights: { label: string; body: string }[];
      paragraphs: string[];
      signature: string;
    };
  };
  signForm: {
    sectionTitle: string;
    closedBanner: string;
    closedNotice: string;
    kicker: string;
    manifestoTitle: string;
    guarantees: string[];
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    roleLabel: string;
    roleNote: string;
    levelLabel: string;
    levelOptional: string;
    titleOrgLabel: string;
    titleOrgPlaceholder: string;
    titleOrgHelp: string;
    socialToggle: string;
    socialPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    moderationNote: string;
    agreeTermsLabel: string;
    privacyLink: string;
    showPubliclyLabel: string;
    showMessageLabel: string;
    showBadgeLabel: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successPending: string;
    successApproved: string;
    withdrawalCodeLabel: string;
    withdrawalCodeHelp: string;
    copyCode: string;
    copied: string;
    signAnother: string;
    downloadCode: string;
    localSavedNotice: string;
    clearLocalCode: string;
    localClearedNotice: string;
    roles: Record<RoleId, string>;
  };
  quickSign: {
    kicker: string;
    fullFormLink: string;
    sentencePrefix: string;
    sentenceSuffix: string;
    affiliationPlaceholder: string;
    affiliationGhostPrefix: string;
    affiliationExamples: string[];
    defaultAffiliation: string;
    signatureLabel: string;
    signaturePlaceholder: string;
    anonymousLabel: string;
    anonymousNameFallback: string;
    emailLabel: string;
    emailPlaceholder: string;
    noEmailLabel: string;
    noEmailPlaceholder: string;
    noEmailCredentialLabel: string;
    subscribeUpdatesLabel: string;
    agreeTermsLabel: string;
    submitBtn: string;
    submittingBtn: string;
  };
  press: {
    kicker: string;
    title: string;
    subtitle: string;
    shareLabel: string;
    followText: string;
    noAccountNote: string;
    facts: { label: string; value: string }[];
  };
  shareModal: {
    title: string;
    subtitle: string;
    downloadPng: string;
    close: string;
    cardKicker: string;
    cardCountSuffix: string;
    scanToSign: string;
  };
  footer: {
    disclaimer: string;
    links: {
      readLetter: string;
      subscribe: string;
      writeBoard: string;
      contact: string;
      privacy: string;
      openSource: string;
    };
  };
  subpages: {
    letterPage: {
      kicker: string;
      title: string;
      subtitle: string;
      deadlineNote: string;
      steps: { num: string; title: string }[];
      stepNote: string;
      openMailApp: string;
      openOfficialFeedback: string;
      recipientLabel: string;
      copyLetter: string;
      copiedLetter: string;
      bodyHeading: string;
      subjectLabel: string;
      draftLabel: string;
      templateSubject: string;
      templateBody: string;
      analysisPoints: { title: string; body: string }[];
    };
    contactPage: {
      title: string;
      subtitle: string;
      desc: string;
      rules: { num: string; text: string }[];
      nameLabel: string;
      emailLabel: string;
      subjectLabel: string;
      messageLabel: string;
      privacyNote: string;
      submitBtn: string;
      successMsg: string;
      okBtn: string;
    };
    privacyPage: {
      title: string;
      subtitle: string;
      sections: { num: string; title: string; body: string }[];
      withdrawTitle: string;
      withdrawSubtitle: string;
      emailLabel: string;
      codeLabel: string;
      withdrawBtn: string;
      withdrawSuccess: string;
      unsubscribeTitle: string;
      unsubscribeSubtitle: string;
      unsubscribeEmailLabel: string;
      unsubscribeBtn: string;
      unsubscribeSuccess: string;
      localLoadedNotice: string;
      downloadCode: string;
      clearLocalCode: string;
      localClearedNotice: string;
      manageTitle: string;
      manageSubtitle: string;
      loadBtn: string;
      loadingBtn: string;
      saveBtn: string;
      savingBtn: string;
      saveSuccess: string;
      loadFailed: string;
      saveFailed: string;
    };
  };
  errors: {
    sendFailed: string;
    networkError: string;
    withdrawFailed: string;
    subscribeFailed: string;
    submitFailed: string;
    unsubscribeFailed: string;
  };
  admin: {
    kicker: string;
    title: string;
    subscribersCountPrefix: string;
    clearSeeds: string;
    logout: string;
    checkingAuth: string;
    loginTitle: string;
    loginDesc: string;
    notConfiguredTitle: string;
    notConfiguredDesc: string;
    callbackHint: string;
    loginBtn: string;
    statusFilterLabel: string;
    allStatus: string;
    statuses: {
      pending: string;
      approved: string;
      rejected: string;
    };
    roleFilterLabel: string;
    refreshing: string;
    emptySignatures: string;
    featuredLabel: string;
    seedLabel: string;
    fields: {
      titleOrg: string;
      email: string;
      withdrawalCode: string;
      createdAt: string;
      privacy: string;
      publicName: string;
      publicMsg: string;
      showBadge: string;
      agreed: string;
      yes: string;
      no: string;
      social: string;
      emptySocial: string;
      message: string;
      emptyMessage: string;
    };
    actions: {
      approve: string;
      feature: string;
      reject: string;
      delete: string;
    };
    inboxTitle: string;
    inboxEmpty: string;
    oauthErrors: {
      oauth_not_configured: string;
      invalid_state: string;
      token_exchange_failed: string;
      forbidden_user: string;
      fallback: string;
      currentUserPrefix: string;
    };
  };
}

const zhHans: Dictionary = {
  metaTitle: "致 ISC 与 HPC-AI 咨询委员会公开信 | Stay with ChinaSCC",
  metaDescription:
    "呼吁 ISC 学生超算竞赛及 HPC-AI 咨询委员会在给出透明审查与明确规则依据前，恢复被静默删除的中国大陆队伍资格，并保障所有参赛学生享有公平、无歧视的竞赛环境。",
  topBar: {
    shareCampaign: "分享联名行动",
    language: "语言",
    shareImage: "分享海报图",
    shareOnX: "在 X 上分享",
    shareOnFacebook: "在 Facebook 上分享",
    shareOnLinkedIn: "在 LinkedIn 上分享",
    shareOnWhatsApp: "在 WhatsApp 上分享",
    toggleMenu: "打开菜单",
  },
  nav: {
    letter: "公开信正文",
    supporters: "联名签署者",
    press: "事实与立场",
    committeeLetter: "致信组委会",
    contact: "联系发起人",
    privacy: "隐私与撤回",
    writeLetter: "撰写信函",
    subscribe: "订阅进展",
    signNow: "签署信件",
  },
  banner: {
    badge: "最新进展",
    headline: "ISC Group 就 ISC 2027 SCC 发来正式致歉回复",
    updateLink: "前往进展部分查看",
    ctaText: "欢迎全球超算队员、高校教师与科研人员、业界工程师与开放科学支持者联名签署。",
    subscribeBtn: "订阅最新进展",
    readLetterBtn: "阅读公开信",
    signLetterBtn: "签署公开信",
    readSupportersBtn: "阅读签署者名录",
  },
  hero: {
    headlineLine1: "无数为性能拼搏的学生，值得一个公开的交代。",
    headlineDemandPrefix: "我们要求 ISC 学生超算竞赛及 HPC-AI 咨询委员会：",
    highlightPill: "恢复中国大陆超算队资格",
    subtext:
      "在给出透明审查与明确规则依据前，恢复被静默删除的中国大陆队伍资格，并保障所有参赛学生享有公平、无歧视的竞赛环境。",
    primaryCta: "立即加入联名签署",
    secondaryCta: "阅读公开信全文",
    postOnX: "在 X 上发声 #StayWithChinaSCC #ISC27_SCC #StudentClusterCompetition",
    followForUpdates: "关注动态与进展 @StayWithChinaSCC",
    downloadShareImage: "生成并下载分享卡片",
    counterTitle: "已联名签署人数",
    counterLiveNote: "实时统计，每 10 秒自动刷新。",
    roleStatLabels: {
      current: "超算竞赛参与者",
      former: "在校学生",
      faculty: "高校教师 / 科研",
      supporter: "行业与支持者",
    },
  },
  evidence: {
    kicker: "ARCHIVED EVIDENCE · 存档证据",
    title: "删除前后对比与 12月8日（删除前）官方存档",
    cards: {
      announcement: {
        tag: "EVIDENCE 01 · 网页快照",
        title: "12月8日（删除前）入围公告（GhostArchive）",
      },
      wayback: {
        tag: "EVIDENCE 02 · 删除后对比",
        title: "静默删除后官网存档（Wayback Machine）",
      },
      youtube: {
        tag: "EVIDENCE 03 · 会议录像",
        title: "12月8日（删除前）赛前会议视频（YouTube）",
      },
      linkedin: {
        tag: "EVIDENCE 04 · 官方社媒",
        title: "ISC 官方（删除前）在 LinkedIn 上的入围公告",
      },
    },
    captions: {
      beforeOnsiteAlt: "删除前线下入围队伍名单（包含 Peking University）",
      beforeOnsite: "删除前 · 线下队伍名单（10 支，含北京大学）",
      afterOnsiteAlt: "删除后线下队伍名单（Peking University 被静默移除）",
      afterOnsite: "删除后 · 线下队伍名单（骤减为 9 支，北京大学被移出）",
      beforeOnlineAlt: "删除前线上入围队伍名单（包含清华大学、中山大学、浙江大学）",
      beforeOnline: "删除前 · 线上队伍名单（25 支，含清华、中山、浙大）",
      afterOnlineAlt: "删除后线上队伍名单（清华、中山、浙大均被静默移除）",
      afterOnline: "删除后 · 线上队伍名单（骤减为 22 支，3 校均被移出）",
      logosAlt: "12月8日（删除前）官网及赛前会议展示的参赛队伍 Logo 合影",
      logos: "12月8日（删除前）官网及赛前会议展示的参赛队伍 Logo 合影",
      video: "12月8日（删除前）赛前会议视频本地备份（含参赛队伍介绍与 Logo 合影）",
    },
  },
  breakdown: {
    competitorsLabel: "超算参赛队员与往届校友",
    asOfPrefix: "截至",
    outOfPrefix: "社区目标基准",
    outOfSuffix: "位超算建设者",
    footnote:
      "身份与背景统计基于签署者自述头衔与所属组织汇总展示。",
    levels: {
      svp_vp: "高校指导教师 / PI",
      sr_director: "超算中心 / 实验室负责人",
      director: "HPC 架构师 / 资深工程师",
      sr_manager: "往届冠亚军 / 领队队长",
      distinguished: "博士 / 博士后研究员",
      principal: "在读研究生",
      senior: "在读本科生",
      ic1_ic2: "开源社区与行业支持者",
    },
  },
  liveFeed: {
    title: "实时联名动态",
    liveUpdatedPrefix: "实时更新：",
    empty: "暂无公开签名，欢迎成为首批签署者。",
  },
  letter: {
    kicker: "公开信正文",
    title: "致 ISC 高性能计算大会与 HPC-AI 咨询委员会的公开信",
    chapters: [
      { num: "01", label: "贡献与传承" },
      { num: "02", label: "排斥与偏见的延续" },
      { num: "03", label: "三项核心诉求" },
      { num: "04", label: "透明的公开回应" },
    ],
    confirmedFactsTitle: "已证实的事实（What is confirmed）",
    confirmedFactsItems: [
      "2026 年，共有 9 支来自中国大陆的高校队伍参加 ISC 学生超算竞赛，其中北京大学夺得线上赛冠军，清华大学获得线下赛亚军。",
      "本届赛事中，中国大陆入围队伍骤降至 4 支（北京大学、清华大学、中山大学、浙江大学），绝大多数申请队伍仅收到毫无解释的模板拒信。",
      "就在昨日（12月15日），上述全部 4 支已入围队伍突然收到组委会发来的模糊模板邮件，称“经进一步考虑，不再接受其参赛”，却未给出任何具体原因或规则依据；与此同时，这 4 支队伍与赛事赞助方华为（Huawei）在没有任何公开说明的情况下被官网静默移除。",
    ],
    confirmedFactsLink: "查看 Wayback Machine 网页前后对比快照",
    beliefTitle: "我们的立场（What this campaign believes）",
    beliefBody:
      "发起人与签署者深感忧虑：参赛学生正因地域与国籍而非学术能力或公开规则遭到暗中排斥。这并非孤例，而是国际计算赛事中针对中国学生不透明限制的延续。正因如此，我们要求 ISC 与 HPCAC 组委会给出公开解释。",
    salutation: "尊敬的 ISC 高性能计算大会组委会及 HPC-AI 咨询委员会成员：",
    intro:
      "我们是来自全球的现任及往届学生超算竞赛队员、高校指导教师、高性能计算工程师、科研人员以及开放科学的支持者。我们怀着对国际超算事业的深切敬意写下这封信，并向组委会提出明确诉求：就静默删除所有中国大陆参赛队伍一事给出公开交代，并在透明、依规的审查完成前恢复相关队伍的参赛资格——除非你们能够依据事先规定、透明公开的赛事规则，提供确凿、具体的书面理由。",
    section01Heading: "01 | 耀眼的超算成绩值得一份公平透明的对待",
    section01Paragraphs: [
      "多年来，中国大陆高校超算队一直是全球 HPC 社区最具活力与奉献精神的力量之一。他们一次次刷新性能纪录，探索集群架构极限，慷慨地分享我们的方案与代码，并为世界各地的科研机构与科技行业输送了大量顶尖超算人才。就在今年早些时候的 ISC 2026，一共 9 支队伍成功入围比赛，北京大学夺得线上赛冠军，清华大学获得线下赛亚军。无数学生为这场比赛倾注了数月的心血与不眠之夜，只因他们相信 ISC 中“International（国际）”一词的承诺：在这里，决定胜负的是技术与拼搏，而不是种族与国籍。这份努力期望的不是悄无声息的抹去，而是此刻最基本的公平。",
    ],
    section02Heading: "02 | 不断蔓延的静默排斥与隐性偏见",
    section02Paragraphs: [
      "我们无从得知组委会闭门会议中的讨论细节，但结果已摆在所有人面前：从 2026 年的 9 支队伍，到本届揭榜时的 4 支，再到一夜之间归零——没有具体理由，没有规则依据，没有一份公开声明，甚至没有最基本的程序尊重。大多数落选队伍只能面对冰冷的模板拒信手足无措，发出的质询邮件也石沉大海。到如今，连已经正式入围并参加赛前会议的清北中浙四校，也只收到一封“经进一步考虑不再接受参赛”的空洞模板邮件，便在毫无公开说明的情况下被官网直接移除——既没有原因解释，也没有申辩渠道，更没有听取无数参赛师生的意见。更令人匪夷所思的是，连出资支持赛事的赞助商华为也一同被移出名单。我们原以为只有参赛学生需要经过选拔，没想到连出资赞助科学进步的赞助方也逃不过黑箱式的资格审查。",
      "更令人痛心的是，这绝非孤立事件。就在去年的 APAC-SCC 竞赛中，来自中国大陆的队伍也曾突然收到组委会通知，称无法提供比赛算力——即便所涉及的硬件只是以远程开发的形式短暂提供给参赛的学生——而这是公平竞赛的基础。背后的逻辑如出一辙：手无寸铁的学生没有反抗的筹码，面对权利，他们成了最容易被牺牲的对象。",
      "我们无法将这种沉默与当下不断常态化的反华、反亚裔偏见割裂开来。在 Chef Liang（梁杰财）遇袭身亡等悲剧发生后，整个社会都在高声谴责针对亚裔与华人的仇恨与暴力；然而在科学与学术的殿堂里，暗中的、系统性的排斥却仍在以傲慢与偏见的姿态悄然上演。手握权力的成年人与权威机构没有任何借口。当一项标榜国际化的赛事在毫无解释的情况下筑起无形高墙，将一整个群体的学生拒之门外时，ISC 中的 “International” 一词只会显得无比讽刺。",
    ],
    demandsHeading: "03 | 我们要求组委会采取三项具体行动",
    demands: [
      {
        title: "恢复受影响队伍资格，或公开明确的规则依据。",
        body: "在公开审查进行期间，恢复北京大学、清华大学、中山大学和浙江大学四支队伍的名单。如果组委会认为取消资格系不可避免的法律或合规要求，请明确公开所依据的具体条款、法规或评审标准。",
      },
      {
        title: "建立透明、无歧视的资格与算力保障机制。",
        body: "在每届赛事启动前，公布统一、清晰的队伍遴选标准、赞助商准入规范与硬件资源分配规则，确保不再重演“剥夺学生算力”、“静默删除队伍资格”、“随意调整地区队伍数量”等种种不公事件。",
      },
      {
        title: "给出及时的公开说明。",
        body: "正面回应全球 HPC 社区的关切：解释从正式揭榜到静默删除之间究竟发生了什么，组委会如何权衡了参赛学生的正当权益，以及未来将采取何种机制杜绝暗箱操作。我们尊重合理的法律合规义务，但合规绝不能成为拒绝一切解释的遮羞布。",
      },
    ],
    section04Heading: "04 | 规则需要透明，而非沉默",
    closingParagraph:
      "合规与赛事治理固然重要，没有人要求比赛凌驾于法律之上。但真正的治理依靠的是透明度、正当程序与有理有据的决定，而不是暗夜里的静默删除。将青春献给超算与开放科学的学生们，他们配得上程序正义，而不是无声的偏见与歧视！",
    signOff: "超算与科学属于全人类，我们与参赛师生站在一起！",
    footnote:
      "本公开信由下列现任队员、往届校友、高校教师、工程师及支持者以个人名义共同签署。本信完全独立，不代表任何高校、赛事组委会或企业赞助商立场。",
  },
  supporters: {
    kicker: "已联名签署",
    title: "签署者名录",
    subtitle:
      "浏览所有选择公开展示的联名签署者，按重点排序与最新签署时间排列。所属高校或机构信息为签署者自述，留言仅代表个人观点。",
    searchPlaceholder: "按姓名、院校 / 机构或留言搜索公开签名者",
    allRoles: "全部身份",
    layoutLabel: "布局",
    layouts: { row: "行", grid: "网格", quotes: "全文" },
    showingPrefix: "显示",
    matchingSuffix: "位匹配的公开签名者",
    pagePrefix: "第",
    pageMid: "/",
    pageSuffix: "页",
    prev: "上一页",
    next: "下一页",
    pageInputLabel: "页码",
    totalPagesPrefix: "共",
    totalPagesSuffix: "页",
    jump: "跳转",
    noResults: "未找到匹配的公开签名者。",
  },
  updates: {
    title: "订阅 Stay with ChinaSCC 最新进展",
    subtitle: "加入独立邮件订阅列表以接收赛事组委会回应与公开信进展（此操作不会签署公开信，邮箱绝不公开）。",
    nameLabel: "姓名",
    emailLabel: "电子邮箱",
    submitBtn: "订阅进展",
    submitting: "提交中…",
    success: "已成功加入进展邮件列表，感谢你的关注与声援。",
    consentPrefix: "提交订阅即表示同意接收本联名行动的进展更新，可随时退订。",
    privacyLink: "隐私与撤回",
    latest: {
      kicker: "最新进展 · LATEST UPDATE",
      title: "ISC Group 就 ISC 2027 SCC 发来正式致歉回复",
      signDate: "2026 年 12 月 20 日",
      salutation: "各位关注并订阅 **StayWithChinaSCC** 的朋友：",
      intro: "大家好。我们向大家同步一条最新确认的重要进展。",
      lead: "12 月 18 日，经过多方确认，清华大学、中山大学与浙江大学三校（线上）参赛队收到了来自 **ISC Group**（由其传播与数字内容负责人 Nages Sieslack 代表发出）的**正式致歉邮件**，主题为 “ISC apology regarding the ISC 2027 Student Cluster Competition”。",
      listTitle: "邮件的核心内容大致如下：",
      highlights: [
        {
          label: "正式致歉",
          body: "ISC Group 代表主办方向三校队员致以诚挚歉意，表示充分理解大家在组队、备赛和提交申请上投入的心血，也理解在庆祝入选仅仅一周后就被突然撤回资格所带来的挫败与困惑。",
        },
        {
          label: "说明原委",
          body: "ISC Group 强调，ISC 本身是一个保持中立、欢迎所有人的国际会议；但学生超算竞赛（ISC-SCC）是与 **HPC-AI Advisory Council（HPCAC）** 联合主办的。**HPCAC 已通知 ISC Group，基于其对当前美国出口管制法规的评估，无法继续提供参赛所需的计算资源。**",
        },
        {
          label: "未来期许",
          body: "ISC Group 对这一局面深表遗憾，并希望未来环境能够有所转机，届时能够再次欢迎中国高校回归线上赛道，乃至重返 ISC 现场。",
        },
      ],
      paragraphs: [
        "ISC Group 主动发出这封措辞罕见坦诚的致歉信，直白披露了背后的运作机制与根本原因，也让整起事件的脉络更加清晰。",
        "一方面，从字里行间能感受到 ISC Group 的诚意。在面对多方关切后，他们没有选择冷处理或敷衍回避，而是直接向学生致歉，并坦承了联合办赛机制下的现实掣肘。站在一家欧洲中立会展机构的立场上，同样夹在大国科技管制与合作方合规红线的缝隙之中，其处境确实透着某种现实的“身不由己”。",
        "但另一方面，这无法掩盖本次赛事遴选与合规审查过程仓促、失序的事实，含糊的辞令与单方面的移除着实欠妥。HPCAC 对中国队伍的不合理限制仍然令人无法接受，尽管在当前敏感的局势下也并非意料之外。超算竞赛的初衷本是让全球最热爱底层系统与科学计算的年轻人同台切磋、彼此启发；当算力资源本身成为一道无法跨越的壁垒，受损的不只是中国高校队伍，也是整个国际 HPC 社区本该拥有的开放与纯粹。",
        "目前，我们仍在进一步梳理和跟进这封回复背后的关键信息，例如是否有针对线下赛队伍的回应以及线上队伍的替代方案的协商进展。只要有新的进展或回应，我们会继续第一时间通过邮件同步给大家。**同时也希望各位朋友也能更多看到国内繁荣的 ASC、PAC、MCC 等超算赛事和 HPCGame、THUSCC 等民间赛事的长足进步——我们相信，国内超算发展的脚步不会因此而停下。**",
        "衷心感谢每一位愿意花时间关注、转发与发声的朋友。**无论最终结果如何，你们的支持让这段原本冰冷的经历有了温度。**",
      ],
      signature: "StayWithChinaSCC 团队",
    },
  },
  signForm: {
    sectionTitle: "签署公开信",
    closedBanner: "本次联名签署活动已结束，现已停止接受新签名。感谢您的支持。",
    closedNotice: "现有公开签名列表与公开信正文仍完整保留以供查阅。",
    kicker: "添加您的姓名",
    manifestoTitle: "科学属于全人类。如果您认同程序正义，请发声支持。",
    guarantees: [
      "您的电子邮箱永远不会公开显示。",
      "您的姓名与单位仅在您勾选同意时才会公开展示。",
      "签署成功后您将收到唯一私人代码，可随时撤回签名。",
      "无需注册账户即可直接签署。",
      "如需修改签名信息或撤回签名，请前往「隐私与撤回」页面输入邮箱与私人代码操作。",
    ],
    fullNameLabel: "姓名 / 常用署名",
    fullNamePlaceholder: "请输入您的姓名或常用署名",
    emailLabel: "电子邮箱（从不公开）",
    emailPlaceholder: "you@university.edu",
    roleLabel: "我的签署身份为",
    roleNote: "所属身份为自述。本联名活动由志愿者独立发起。",
    levelLabel: "当前角色 / 学段（可选，用于社区分布统计）",
    levelOptional: "不选择 / 其他",
    titleOrgLabel: "头衔 / 院校或组织（必填）",
    titleOrgPlaceholder: "例如：xx大学超算队前队员 / HPC 系统工程师 / 高校教师",
    titleOrgHelp: "注意：仅当您选择公开姓名时，才会显示在您的姓名下方。",
    socialToggle: "其他社交或学术主页链接（可选，仅发起人可见，不公开）",
    socialPlaceholder: "例如：GitHub / Google Scholar / X / LinkedIn 链接",
    messageLabel: "声援留言（可选）",
    messagePlaceholder: "分享您的竞赛经历、支持原因或寄语…",
    moderationNote: "提交后将生成唯一私人撤回代码，支持随时删除。",
    agreeTermsLabel:
      "我同意本公开信内容，并同意根据隐私声明存储我的姓名、电子邮箱、所属关系和头衔。（必需）",
    privacyLink: "隐私与撤回说明",
    showPubliclyLabel: "在公开签署者名单中显示我的姓名和头衔 / 单位。",
    showMessageLabel: "同时在名录中公开展示我的声援留言。（需同时公开姓名。）",
    showBadgeLabel: "在公开名录中显示我的身份类别标签。",
    submitBtn: "将我的姓名加入公开信",
    submittingBtn: "正在提交签名…",
    successTitle: "您的联名签署已成功记录！",
    successPending: "您的签名已进入待审核队列，审核通过后将计入公开总数。",
    successApproved: "您的签名已实时加入公开信总数与签署者名录。",
    withdrawalCodeLabel: "私人撤回代码（请妥善保存）",
    withdrawalCodeHelp:
      "如需随时撤回或永久删除您的签名，请前往「隐私与撤回」页面输入您的邮箱和此私人代码。",
    copyCode: "复制代码",
    copied: "已复制",
    signAnother: "返回继续浏览",
    downloadCode: "下载保存",
    localSavedNotice:
      "已自动将您的邮箱与撤回代码保存在当前浏览器的本地存储（localStorage）中，前往「隐私与撤回」页面时将自动填充。",
    clearLocalCode: "清除本地缓存",
    localClearedNotice: "已从当前浏览器的本地存储中清除撤回代码。",
    roles: {
      competitor: "超算竞赛参与者",
      students: "在校学生",
      faculty: "高校教师 / 科研人员",
      industry: "超算 / AI 行业工程师",
      supporter: "开放科学支持者",
    },
  },
  quickSign: {
    kicker: "快速签署",
    fullFormLink: "还有想声援的话语？前往完整表单",
    sentencePrefix: "我是/我来自",
    sentenceSuffix: "，我发声支持中国超算队！",
    affiliationPlaceholder: "xx 大学 / xx 公司 / 超算队成员 / IT 从业者 / 支持者",
    affiliationGhostPrefix: "支持者 或",
    affiliationExamples: [
      "xx 大学",
      "xx 公司",
      "超算队成员",
      "IT 从业者",
    ],
    defaultAffiliation: "支持者",
    signatureLabel: "署名：",
    signaturePlaceholder: "请输入您的姓名或常用署名",
    anonymousLabel: "匿名签署（不公开署名，仅计入总数）",
    anonymousNameFallback: "匿名支持者",
    emailLabel: "邮箱：",
    emailPlaceholder: "you@university.edu（从不公开）",
    noEmailLabel: "我没有邮箱（免填，自动生成撤回凭证）",
    noEmailPlaceholder: "免填邮箱，提交后将自动生成撤回凭证",
    noEmailCredentialLabel: "撤回用凭证标识（替代邮箱）",
    subscribeUpdatesLabel: "同时订阅活动最新进展",
    agreeTermsLabel:
      "我同意本公开信内容，并同意根据隐私声明存储我的签署信息。（必需）",
    submitBtn: "签署公开信",
    submittingBtn: "正在提交签名…",
  },
  press: {
    kicker: "事实摘要与转发",
    title: "将这封信转发给每一位热爱超算与开放科学的人。",
    subtitle: "分享联名行动",
    shareLabel: "分享链接",
    followText: "关注 @StayWithChinaSCC",
    noAccountNote: "无需登录本站账号；分享内容完全由您自主决定。",
    facts: [
      {
        label: "联名群体",
        value: "全球本届与往届超算竞赛队员、高校教师与科研人员、业界工程师与支持者",
      },
      {
        label: "活动性质",
        value: "独立志愿发起。不代表任何高校、赛事组委会或企业赞助商立场",
      },
      {
        label: "核心事实",
        value: "本届仅 4 支入围的中国大陆队伍，当前所有中国大陆队伍及赞助商被官网静默删除",
      },
      {
        label: "三大诉求",
        value: "恢复资格或公开明确规则依据 · 规则透明公开并提供准入保障 · 官方提供公开事件说明",
      },
    ],
  },
  shareModal: {
    title: "生成并下载联名分享卡片",
    subtitle: "1200×630 高清社交分享图，包含实时联名签署总数。",
    downloadPng: "下载 PNG 分享图片",
    close: "关闭",
    cardKicker: "STAY WITH CHINASCC · OPEN LETTER",
    cardCountSuffix: "位联名签署者",
    scanToSign: "扫码访问并签署",
  },
  footer: {
    disclaimer:
      "Stay with ChinaSCC 是一个志愿者搭建的独立公益联名倡议平台，不代表任何个人、高校、赛事组委会或企业赞助商。公开留言仅代表签署者个人观点。关联身份为自述，未经核实。",
    links: {
      readLetter: "阅读公开信",
      subscribe: "订阅进展",
      writeBoard: "致信组委会",
      contact: "联系发起人",
      privacy: "隐私与撤回",
      openSource: "开源仓库 · 欢迎参与维护",
    },
  },
  subpages: {
    letterPage: {
      kicker: "致 ISC 与 HPC-AI 咨询委员会",
      title: "独立致信组委会模板",
      subtitle: "呼吁程序正义、透明规则审查与无歧视竞赛环境",
      deadlineNote: "请使用您自己的语言客观陈述您的背景、关切以及希望组委会作出的公开回应。",
      steps: [
        { num: "01", title: "阅读事实与公开信正文。" },
        { num: "02", title: "结合自身经历撰写关切。" },
        { num: "03", title: "自主复制或发送邮件至组委会。" },
      ],
      stepNote:
        "点击下方按钮仅预填收件人或复制参考模板，邮件主题与正文完全由您自主编辑发送。",
      openMailApp: "打开邮件客户端",
      openOfficialFeedback: "打开 ISC 官方反馈网页",
      recipientLabel: "收件人:",
      copyLetter: "复制英文参考模板",
      copiedLetter: "已复制到剪贴板",
      bodyHeading: "核心沟通要点",
      subjectLabel: "邮件主题",
      draftLabel: "英文参考正文",
      templateSubject:
        "Inquiry Regarding the Silent Removal of Qualified Mainland China Student Teams from ISC27_SCC",
      templateBody: `Dear Members of the ISC High Performance Organizing Committee and the HPC-AI Advisory Council,

I am writing as a member of the global HPC community to express serious concern regarding the abrupt withdrawal and removal of all four previously listed teams from Mainland China (Peking University, Tsinghua University, Sun Yat-sen University, and Zhejiang University) from the official website—supported only by a vague form email offering no specific reason, without public explanation, rule-based justification, or due process, following a sharp drop from nine teams in 2026.

[Optional: Add 1–2 personal sentences here on why fair, open participation in HPC matters to you.]

While I recognize that international events must navigate complex legal and operational requirements, compliance cannot justify silence. Students who dedicate months of work to supercomputing and open science—including this year's online champions and on-site runners-up—deserve due process, not unexplained erasure.

I respectfully urge the committees to:
1. Clarify the exact published competition rules or compliance grounds behind this removal, or reinstate the affected teams while an open review takes place.
2. Establish transparent, non-discriminatory team selection and compute allocation guidelines prior to each competition cycle.
3. Issue a timely public statement addressing the global student and research community.

Science belongs to all humanity, and student participants deserve transparent rules and procedural fairness.

Sincerely,
[Your Name / Affiliation]`,
      analysisPoints: [
        {
          title: "01 | 程序正义与透明度",
          body: "任何合规或资格决定都应当有明确条款依据、书面告知与申辩渠道，而非静默删除。ISC 组委会在遴选入围队伍时缺乏公开透明的评分或筛选依据与公开透明的结果。",
        },
        {
          title: "02 | 警惕不透明偏见的延续",
          body: "从去年 APAC-SCC 突然剥夺中国大陆队伍比赛算力，到本届 ISC 静默删除入围名单，学生正成为不透明决策最易牺牲的对象。科学与学术机构应当以公开规则对抗偏见，而不是在暗处筑墙。",
        },
        {
          title: "03 | 具体、可执行的诉求",
          body: "要求在透明审查前恢复受影响队伍资格，或公开具体的法律/规则依据。要求建立未来赛事的透明通知与申诉机制，确保不再发生“静默除名”。",
        },
      ],
    },
    contactPage: {
      title: "联系发起人",
      subtitle: "写信给运营本次联名活动的志愿者团队。",
      desc: "关于公开信内容、事实快照补充、媒体咨询或签名更正问题。无需账户。",
      rules: [
        {
          num: "01",
          text: "您的信息会进入仅由活动志愿者发起人阅读的私人收件箱。",
        },
        {
          num: "02",
          text: "本活动完全独立，与任何高校官方、ISC 组委会或赞助商无从属关系。",
        },
        {
          num: "03",
          text: "发起人均为志愿者，我们会在核实后回复您提供的邮箱。",
        },
        {
          num: "04",
          text: "您的联系信息绝不公开，绝不用于商业用途。",
        },
      ],
      nameLabel: "您的姓名",
      emailLabel: "回复邮箱",
      subjectLabel: "主题",
      messageLabel: "信息内容",
      privacyNote: "仅发送给志愿者发起人，不公开展示。",
      submitBtn: "发送给发起人",
      successMsg: "消息已送达发起人收件箱，感谢您的反馈与支持！",
      okBtn: "确定",
    },
    privacyPage: {
      title: "隐私与撤回",
      subtitle: "简单来说：您的数据如何被保护，以及如何随时撤回签名。",
      sections: [
        {
          num: "01",
          title: "我们收集的信息",
          body: "我们仅收集您主动提交的姓名、电子邮箱、头衔或院校组织、所属身份类别、可选学段/职级及留言。电子邮箱仅用于防重复去重与撤回验证，绝不公开。",
        },
        {
          num: "02",
          title: "公开展示范围",
          body: "只有当您勾选「公开显示姓名和头衔」时，您的署名才会在支持者名录中可见；只有勾选「同时公开展示留言」时，您的留言才会附带显示。",
        },
        {
          num: "03",
          title: "私人撤回代码机制",
          body: "每次成功签署后，系统会生成唯一一次性的私人撤回代码（例如 SCC-XXXX-XXXX-XXXX）。凭此代码与您签署时填写的邮箱，您可以随时彻底删除您的签名记录。",
        },
        {
          num: "04",
          title: "数据删除与不可逆撤回",
          body: "在下方输入邮箱和撤回代码并确认后，您的签名记录、头衔、留言及关联数据将从数据库立即永久删除，公开统计总数也会同步扣减。",
        },
      ],
      withdrawTitle: "撤回我的签名",
      withdrawSubtitle:
        "输入您签署时使用的电子邮箱和系统发放的私人撤回代码，即可立即永久移除您的签名。",
      emailLabel: "签署时使用的电子邮箱",
      codeLabel: "私人撤回代码",
      withdrawBtn: "立即撤回并删除签名",
      withdrawSuccess: "您的签名已成功撤回并从数据库中永久删除。",
      unsubscribeTitle: "退订进展邮件",
      unsubscribeSubtitle:
        "输入您订阅最新进展时使用的电子邮箱，即可立即从邮件订阅列表中移除。",
      unsubscribeEmailLabel: "订阅时使用的电子邮箱",
      unsubscribeBtn: "退订进展邮件",
      unsubscribeSuccess: "已成功退订，您的邮箱已从进展订阅列表中移除。",
      localLoadedNotice:
        "已从当前浏览器的本地存储（localStorage）中自动读取您上次保存的邮箱与撤回代码。",
      downloadCode: "下载保存",
      clearLocalCode: "清除本地缓存",
      localClearedNotice: "已从当前浏览器的本地存储中清除撤回代码。",
      manageTitle: "修改签名信息与可见性",
      manageSubtitle:
        "凭签署邮箱与私人撤回代码，可修改署名、签署身份、头衔/机构及公开可见性选项（不支持修改或追加留言内容）。",
      loadBtn: "读取当前信息",
      loadingBtn: "读取中…",
      saveBtn: "保存修改",
      savingBtn: "保存中…",
      saveSuccess: "签名信息与可见性设置已更新。",
      loadFailed: "未找到匹配的签名记录，请核对邮箱与撤回代码。",
      saveFailed: "保存失败，请检查填写内容后重试。",
    },
  },
  errors: {
    sendFailed: "发送失败，请稍后重试。",
    networkError: "网络错误，请检查连接后重试。",
    withdrawFailed: "撤回失败，请核对邮箱与撤回代码。",
    subscribeFailed: "订阅失败，请稍后重试。",
    submitFailed: "提交失败，请检查填写内容后重试。",
    unsubscribeFailed: "退订失败，未找到该邮箱的订阅记录。",
  },
  admin: {
    kicker: "ADMIN CONSOLE",
    title: "签名审核与后台管理",
    subscribersCountPrefix: "订阅邮箱数：",
    clearSeeds: "清理演示数据",
    logout: "退出登录",
    checkingAuth: "正在验证管理员身份…",
    loginTitle: "管理员 GitHub 登录",
    loginDesc: "请使用授权的 GitHub 账号登录以管理签名与收件箱。",
    notConfiguredTitle: "GitHub OAuth 尚未配置",
    notConfiguredDesc: "请先在环境变量中配置 GITHUB_CLIENT_ID 与 GITHUB_CLIENT_SECRET。",
    callbackHint: "回调地址需与 GitHub OAuth App 设置一致。",
    loginBtn: "使用 GitHub 登录",
    statusFilterLabel: "状态筛选",
    allStatus: "全部状态",
    statuses: {
      pending: "待审核",
      approved: "已通过",
      rejected: "已拒绝",
    },
    roleFilterLabel: "身份筛选",
    refreshing: "正在刷新…",
    emptySignatures: "当前筛选条件下暂无签名记录。",
    featuredLabel: "精选排序",
    seedLabel: "演示数据",
    fields: {
      titleOrg: "头衔 / 机构",
      email: "电子邮箱",
      withdrawalCode: "撤回代码",
      createdAt: "提交时间",
      privacy: "公开设置",
      publicName: "公开署名",
      publicMsg: "公开留言",
      showBadge: "显示身份标签",
      agreed: "同意条款",
      yes: "是",
      no: "否",
      social: "社交 / 学术主页",
      emptySocial: "未填写",
      message: "声援留言",
      emptyMessage: "未填写留言",
    },
    actions: {
      approve: "通过",
      feature: "精选 / 取消精选",
      reject: "拒绝",
      delete: "永久删除",
    },
    inboxTitle: "联系收件箱",
    inboxEmpty: "暂无联系消息。",
    oauthErrors: {
      oauth_not_configured: "GitHub OAuth 未配置。",
      invalid_state: "登录状态校验失败，请重试。",
      token_exchange_failed: "GitHub 授权令牌获取失败。",
      forbidden_user: "当前 GitHub 账号无管理员权限。",
      fallback: "登录失败，请重试。",
      currentUserPrefix: "当前账号：",
    },
  },
};

const zhHant: Dictionary = {
  metaTitle: "致 ISC 與 HPC-AI 諮詢委員會公開信 | Stay with ChinaSCC",
  metaDescription:
    "呼籲 ISC 學生超算競賽及 HPC-AI 諮詢委員會在給出透明審查與明確規則依據前，恢復被靜默刪除的中國大陸隊伍資格，並保障所有參賽學生享有公平、無歧視的競賽環境。",
  topBar: {
    shareCampaign: "分享聯名行動",
    language: "語言",
    shareImage: "分享海報圖",
    shareOnX: "在 X 上分享",
    shareOnFacebook: "在 Facebook 上分享",
    shareOnLinkedIn: "在 LinkedIn 上分享",
    shareOnWhatsApp: "在 WhatsApp 上分享",
    toggleMenu: "打開菜單",
  },
  nav: {
    letter: "公開信正文",
    supporters: "聯名簽署者",
    press: "事實與立場",
    committeeLetter: "致信組委會",
    contact: "聯繫發起人",
    privacy: "隱私與撤回",
    writeLetter: "撰寫信函",
    subscribe: "訂閱進展",
    signNow: "簽署信件",
  },
  banner: {
    badge: "最新進展",
    headline: "ISC Group 就 ISC 2027 SCC 發來正式致歉回覆",
    updateLink: "前往進展部分查看",
    ctaText: "歡迎全球超算隊員、高校教師與科研人員、業界工程師與開放科學支持者聯名簽署。",
    subscribeBtn: "訂閱最新進展",
    readLetterBtn: "閱讀公開信",
    signLetterBtn: "簽署公開信",
    readSupportersBtn: "閱讀簽署者名錄",
  },
  hero: {
    headlineLine1: "無數為性能拼搏的學生，值得一個公開的交代。",
    headlineDemandPrefix: "我們要求 ISC 學生超算競賽及 HPC-AI 諮詢委員會：",
    highlightPill: "恢復中國大陸超算隊資格",
    subtext:
      "在給出透明審查與明確規則依據前，恢復被靜默刪除的中國大陸隊伍資格，並保障所有參賽學生享有公平、無歧視的競賽環境。",
    primaryCta: "立即加入聯名簽署",
    secondaryCta: "閱讀公開信全文",
    postOnX: "在 X 上發聲 #StayWithChinaSCC #ISC27_SCC #StudentClusterCompetition",
    followForUpdates: "關注動態與進展 @StayWithChinaSCC",
    downloadShareImage: "生成並下載分享卡片",
    counterTitle: "已聯名簽署人數",
    counterLiveNote: "實時統計，每 10 秒自動刷新。",
    roleStatLabels: {
      current: "超算競賽參與者",
      former: "在校學生",
      faculty: "高校教師 / 科研",
      supporter: "行業與支持者",
    },
  },
  evidence: {
    kicker: "ARCHIVED EVIDENCE · 存檔證據",
    title: "刪除前後對比與 12月8日（刪除前）官方存檔",
    cards: {
      announcement: {
        tag: "EVIDENCE 01 · 網頁快照",
        title: "12月8日（刪除前）入圍公告（GhostArchive）",
      },
      wayback: {
        tag: "EVIDENCE 02 · 刪除後對比",
        title: "靜默刪除後官網存檔（Wayback Machine）",
      },
      youtube: {
        tag: "EVIDENCE 03 · 會議錄像",
        title: "12月8日（刪除前）賽前會議視頻（YouTube）",
      },
      linkedin: {
        tag: "EVIDENCE 04 · 官方社媒",
        title: "ISC 官方（刪除前）在 LinkedIn 上的入圍公告",
      },
    },
    captions: {
      beforeOnsiteAlt: "刪除前線下入圍隊伍名單（包含 Peking University）",
      beforeOnsite: "刪除前 · 線下隊伍名單（10 支，含北京大學）",
      afterOnsiteAlt: "刪除後線下隊伍名單（Peking University 被靜默移除）",
      afterOnsite: "刪除後 · 線下隊伍名單（驟減為 9 支，北京大學被移出）",
      beforeOnlineAlt: "刪除前線上入圍隊伍名單（包含清華大學、中山大學、浙江大學）",
      beforeOnline: "刪除前 · 線上隊伍名單（25 支，含清華、中山、浙大）",
      afterOnlineAlt: "刪除後線上隊伍名單（清華、中山、浙大均被靜默移除）",
      afterOnline: "刪除後 · 線上隊伍名單（驟減為 22 支，3 校均被移出）",
      logosAlt: "12月8日（刪除前）官網及賽前會議展示的參賽隊伍 Logo 合影",
      logos: "12月8日（刪除前）官網及賽前會議展示的參賽隊伍 Logo 合影",
      video: "12月8日（刪除前）賽前會議視頻本地備份（含參賽隊伍介紹與 Logo 合影）",
    },
  },
  breakdown: {
    competitorsLabel: "超算參賽隊員與往屆校友",
    asOfPrefix: "截至",
    outOfPrefix: "社區目標基準",
    outOfSuffix: "位超算建設者",
    footnote:
      "身份與背景統計基於簽署者自述頭銜與所屬組織匯總展示。",
    levels: {
      svp_vp: "高校指導教師 / PI",
      sr_director: "超算中心 / 實驗室負責人",
      director: "HPC 架構師 / 資深工程師",
      sr_manager: "往屆冠亞軍 / 領隊隊長",
      distinguished: "博士 / 博士後研究員",
      principal: "在讀研究生",
      senior: "在讀本科生",
      ic1_ic2: "開源社區與行業支持者",
    },
  },
  liveFeed: {
    title: "實時聯名動態",
    liveUpdatedPrefix: "實時更新：",
    empty: "暫無公開簽名，歡迎成為首批簽署者。",
  },
  letter: {
    kicker: "公開信正文",
    title: "致 ISC 高性能計算大會與 HPC-AI 諮詢委員會的公開信",
    chapters: [
      { num: "01", label: "貢獻與傳承" },
      { num: "02", label: "排斥與偏見的延續" },
      { num: "03", label: "三項核心訴求" },
      { num: "04", label: "透明的公開回應" },
    ],
    confirmedFactsTitle: "已證實的事實（What is confirmed）",
    confirmedFactsItems: [
      "2026 年，共有 9 支來自中國大陸的高校隊伍參加 ISC 學生超算競賽，其中北京大學奪得線上賽冠軍，清華大學獲得線下賽亞軍。",
      "本屆賽事中，中國大陸入圍隊伍驟降至 4 支（北京大學、清華大學、中山大學、浙江大學），絕大多數申請隊伍僅收到毫無解釋的模板拒信。",
      "就在昨日（12月15日），上述全部 4 支已入圍隊伍突然收到組委會發來的模糊模板郵件，稱「經進一步考慮，不再接受其參賽」，卻未給出任何具體原因或規則依據；與此同時，這 4 支隊伍與賽事贊助方華為（Huawei）在沒有任何公開說明的情況下被官網靜默移除。",
    ],
    confirmedFactsLink: "查看 Wayback Machine 網頁前後對比快照",
    beliefTitle: "我們的立場（What this campaign believes）",
    beliefBody:
      "發起人與簽署者深感憂慮：參賽學生正因地域與國籍而非學術能力或公開規則遭到暗中排斥。這並非孤例，而是國際計算賽事中針對中國學生不透明限制的延續。正因如此，我們要求 ISC 與 HPCAC 組委會給出公開解釋。",
    salutation: "尊敬的 ISC 高性能計算大會組委會及 HPC-AI 諮詢委員會成員：",
    intro:
      "我們是來自全球的現任及往屆學生超算競賽隊員、高校指導教師、高性能計算工程師、科研人員以及開放科學的支持者。我們懷著對國際超算事業的深切敬意寫下這封信，並向組委會提出明確訴求：就靜默刪除所有中國大陸參賽隊伍一事給出公開交代，並在透明、依規的審查完成前恢復相關隊伍的參賽資格——除非你們能夠依據事先規定、透明公開的賽事規則，提供確鑿、具體的書面理由。",
    section01Heading: "01 | 耀眼的超算成績值得一份公平透明的對待",
    section01Paragraphs: [
      "多年來，中國大陸高校超算隊一直是全球 HPC 社區最具活力與奉獻精神的力量之一。他們一次次刷新性能紀錄，探索集群架構極限，慷慨地分享我們的方案與代碼，並為世界各地的科研機構與科技行業輸送了大量頂尖超算人才。就在今年早些時候的 ISC 2026，一共 9 支隊伍成功入圍比賽，北京大學奪得線上賽冠軍，清華大學獲得線下賽亞軍。無數學生為這場比賽傾注了數月的心血與不眠之夜，只因他們相信 ISC 中「International（國際）」一詞的承諾：在這裡，決定勝負的是技術與拼搏，而不是種族與國籍。這份努力期望的不是悄無聲息的抹去，而是此刻最基本的公平。",
    ],
    section02Heading: "02 | 不斷蔓延的靜默排斥與隱性偏見",
    section02Paragraphs: [
      "我們無從得知組委會閉門會議中的討論細節，但結果已擺在所有人面前：從 2026 年的 9 支隊伍，到本屆揭榜時的 4 支，再到一夜之間歸零——沒有具體理由，沒有規則依據，沒有一份公開聲明，甚至沒有最基本的程序尊重。大多數落選隊伍只能面對冰冷的模板拒信手足無措，發出的質詢郵件也石沉大海。到如今，連已經正式入圍並參加賽前會議的清北中浙四校，也只收到一封「經進一步考慮不再接受參賽」的空洞模板郵件，便在毫無公開說明的情況下被官網直接移除——既沒有原因解釋，也沒有申辯渠道，更沒有聽取無數參賽師生的意見。更令人匪夷所思的是，連出資支持賽事的贊助商華為也一同被移出名單。我們原以為只有參賽學生需要經過選拔，沒想到連出資贊助科學進步的贊助方也逃不過黑箱式的資格審查。",
      "更令人痛心的是，這絕非孤立事件。就在去年的 APAC-SCC 競賽中，來自中國大陸的隊伍也曾突然收到組委會通知，稱無法提供比賽算力——即便所涉及的硬件只是以遠程開發的形式短暫提供給參賽的學生——而這是公平競賽的基礎。背後的邏輯如出一轍：手無寸鐵的學生沒有反抗的籌碼，面對權利，他們成了最容易被犧牲的对象。",
      "我們無法將這種沉默與當下不斷常態化的反華、反亞裔偏見割裂開來。在 Chef Liang（梁杰財）遇襲身亡等悲劇發生後，整個社會都在高聲譴責針對亞裔與華人的仇恨與暴力；然而在科學與學術的殿堂裡，暗中的、系統性的排斥卻仍在以傲慢與偏見的姿態悄然上演。手握權力的成年人與權威機構沒有任何藉口。當一項標榜國際化的賽事在毫無解釋的情況下築起無形高牆，將一整個群體的學生拒之門外時，ISC 中的「International」一詞只會顯得無比諷刺。",
    ],
    demandsHeading: "03 | 我們要求組委會採取三項具體行動",
    demands: [
      {
        title: "恢復受影響隊伍資格，或公開明確的規則依據。",
        body: "在公開審查進行期間，恢復北京大學、清華大學、中山大學和浙江大學四支隊伍的名單。如果組委會認為取消資格係不可避免的法律或合規要求，請明確公開所依據的具體條款、法規或評審標準。",
      },
      {
        title: "建立透明、無歧視的資格與算力保障機制。",
        body: "在每屆賽事啟動前，公佈統一、清晰的隊伍遴選標準、贊助商准入規範與硬件資源分配規則，確保不再重演「剝奪學生算力」、「靜默刪除隊伍資格」、「隨意調整地區隊伍數量」等種種不公事件。",
      },
      {
        title: "給出及時的公開說明。",
        body: "正面回應全球 HPC 社區的關切：解釋從正式揭榜到靜默刪除之間究竟發生了什麼，組委會如何權衡了參賽學生的正當權益，以及未來將採取何種機制杜絕暗箱操作。我們尊重合理的法律合規義務，但合規絕不能成為拒絕一切解釋的遮羞布。",
      },
    ],
    section04Heading: "04 | 規則需要透明，而非沉默",
    closingParagraph:
      "合規與賽事治理固然重要，沒有人要求比賽凌駕於法律之上。但真正的治理依靠的是透明度、正當程序與有理有據的決定，而不是暗夜裡的靜默刪除。將青春獻給超算與開放科學的學生們，他們配得上程序正義，而不是無聲的偏見與歧視！",
    signOff: "超算與科學屬於全人類，我們與參賽師生站在一起！",
    footnote:
      "本公開信由下列現任隊員、往屆校友、高校教師、工程師及支持者以個人名義共同簽署。本信完全獨立，不代表任何高校、賽事組委會或企業贊助商立場。",
  },
  supporters: {
    kicker: "已聯名簽署",
    title: "簽署者名錄",
    subtitle:
      "瀏覽所有選擇公開展示的聯名簽署者，按重點排序與最新簽署時間排列。所屬高校或機構信息為簽署者自述，留言僅代表個人觀點。",
    searchPlaceholder: "按姓名、院校 / 機構或留言搜索公開簽名者",
    allRoles: "全部身份",
    layoutLabel: "佈局",
    layouts: { row: "行", grid: "網格", quotes: "全文" },
    showingPrefix: "顯示",
    matchingSuffix: "位匹配的公開簽名者",
    pagePrefix: "第",
    pageMid: "/",
    pageSuffix: "頁",
    prev: "上一頁",
    next: "下一頁",
    pageInputLabel: "頁碼",
    totalPagesPrefix: "共",
    totalPagesSuffix: "頁",
    jump: "跳轉",
    noResults: "未找到匹配的公開簽名者。",
  },
  updates: {
    title: "訂閱 Stay with ChinaSCC 最新進展",
    subtitle: "加入獨立郵件訂閱列表以接收賽事組委會回應與公開信進展（此操作不會簽署公開信，郵箱絕不公開）。",
    nameLabel: "姓名",
    emailLabel: "電子郵箱",
    submitBtn: "訂閱進展",
    submitting: "提交中…",
    success: "已成功加入進展郵件列表，感謝你的關注與聲援。",
    consentPrefix: "提交訂閱即表示同意接收本聯名行動的進展更新，可隨時退訂。",
    privacyLink: "隱私與撤回",
    latest: {
      kicker: "最新進展 · LATEST UPDATE",
      title: "ISC Group 就 ISC 2027 SCC 發來正式致歉回覆",
      signDate: "2026 年 12 月 20 日",
      salutation: "各位關注並訂閱 **StayWithChinaSCC** 的朋友：",
      intro: "大家好。我們向大家同步一條最新確認的重要進展。",
      lead: "12 月 18 日，經過多方確認，清華大學、中山大學與浙江大學三校（線上）參賽隊收到了來自 **ISC Group**（由其傳播與數字內容負責人 Nages Sieslack 代表發出）的**正式致歉郵件**，主題為 “ISC apology regarding the ISC 2027 Student Cluster Competition”。",
      listTitle: "郵件的核心內容大致如下：",
      highlights: [
        {
          label: "正式致歉",
          body: "ISC Group 代表主辦方向三校隊員致以誠摯歉意，表示充分理解大家在組隊、備賽和提交申請上投入的心血，也理解在慶祝入選僅僅一週後就被突然撤回資格所帶來的挫敗與困惑。",
        },
        {
          label: "說明原委",
          body: "ISC Group 強調，ISC 本身是一個保持中立、歡迎所有人的國際會議；但學生超算競賽（ISC-SCC）是與 **HPC-AI Advisory Council（HPCAC）** 聯合主辦的。**HPCAC 已通知 ISC Group，基於其對當前美國出口管制法規的評估，無法繼續提供參賽所需的計算資源。**",
        },
        {
          label: "未來期許",
          body: "ISC Group 對這一局面深表遺憾，並希望未來環境能夠有所轉機，屆時能夠再次歡迎中國高校回歸線上賽道，乃至重返 ISC 現場。",
        },
      ],
      paragraphs: [
        "ISC Group 主動發出這封措辭罕見坦誠的致歉信，直白披露了背後的運作機制與根本原因，也讓整起事件的脈絡更加清晰。",
        "一方面，從字裡行間能感受到 ISC Group 的誠意。在面對多方關切後，他們沒有選擇冷處理或敷衍迴避，而是直接向學生致歉，並坦承了聯合辦賽機制下的現實掣肘。站在一家歐洲中立會展機構的立場上，同樣夾在大國科技管制與合作方合規紅線的縫隙之中，其處境確實透著某種現實的「身不由己」。",
        "但另一方面，這無法掩蓋本次賽事遴選與合規審查過程倉促、失序的事實，含糊的辭令與單方面的移除著實欠妥。HPCAC 對中國隊伍的不合理限制仍然令人無法接受，儘管在當前敏感的局勢下也並非意料之外。超算競賽的初衷本是讓全球最熱愛底層系統與科學計算的年輕人同台切磋、彼此啟發；當算力資源本身成為一道無法跨越的壁壘，受損的不只是中國高校隊伍，也是整個國際 HPC 社區本該擁有的開放與純粹。",
        "目前，我們仍在進一步梳理和跟進這封回覆背後的關鍵信息，例如是否有針對線下賽隊伍的回應以及線上隊伍的替代方案的協商進展。只要有新的進展或回應，我們會繼續第一時間通過郵件同步給大家。**同時也希望各位朋友也能更多看到國內繁榮的 ASC、PAC、MCC 等超算賽事和 HPCGame、THUSCC 等民間賽事的長足進步——我們相信，國內超算發展的腳步不會因此而停下。**",
        "衷心感謝每一位願意花時間關注、轉發與發聲的朋友。**無論最終結果如何，你們的支持讓這段原本冰冷的經歷有了溫度。**",
      ],
      signature: "StayWithChinaSCC 團隊",
    },
  },
  signForm: {
    sectionTitle: "簽署公開信",
    closedBanner: "本次聯名簽署活動已結束，現已停止接受新簽名。感謝您的支持。",
    closedNotice: "現有公開簽名列表與公開信正文仍完整保留以供查閱。",
    kicker: "添加您的姓名",
    manifestoTitle: "科學屬於全人類。如果您認同程序正義，請發聲支持。",
    guarantees: [
      "您的電子郵箱永遠不會公開顯示。",
      "您的姓名與單位僅在您勾選同意時才會公開展示。",
      "簽署成功後您將收到唯一私人代碼，可隨時撤回簽名。",
      "無需註冊賬戶即可直接簽署。",
      "如需修改簽名信息或撤回簽名，請前往「隱私與撤回」頁面輸入郵箱與私人代碼操作。",
    ],
    fullNameLabel: "姓名 / 常用署名",
    fullNamePlaceholder: "請輸入您的姓名或常用署名",
    emailLabel: "電子郵箱（從不公開）",
    emailPlaceholder: "you@university.edu",
    roleLabel: "我的簽署身份為",
    roleNote: "所屬身份為自述。本聯名活動由志願者獨立發起。",
    levelLabel: "當前角色 / 學段（可選，用於社區分佈統計）",
    levelOptional: "不選擇 / 其他",
    titleOrgLabel: "頭銜 / 院校或組織（必填）",
    titleOrgPlaceholder: "例如：xx大學超算隊前隊員 / HPC 系統工程師 / 高校教師",
    titleOrgHelp: "注意：僅當您選擇公開姓名時，才會顯示在您的姓名下方。",
    socialToggle: "其他社交或學術主頁鏈接（可選，僅發起人可見，不公開）",
    socialPlaceholder: "例如：GitHub / Google Scholar / X / LinkedIn 鏈接",
    messageLabel: "聲援留言（可選）",
    messagePlaceholder: "分享您的競賽經歷、支持原因或寄語…",
    moderationNote: "提交後將生成唯一私人撤回代碼，支持隨時刪除。",
    agreeTermsLabel:
      "我同意本公開信內容，並同意根據隱私聲明存儲我的姓名、電子郵箱、所屬關係和頭銜。（必需）",
    privacyLink: "隱私與撤回說明",
    showPubliclyLabel: "在公開簽署者名單中顯示我的姓名和頭銜 / 單位。",
    showMessageLabel: "同時在名錄中公開展示我的聲援留言。（需同時公開姓名。）",
    showBadgeLabel: "在公開名錄中顯示我的身份類別標籤。",
    submitBtn: "將我的姓名加入公開信",
    submittingBtn: "正在提交簽名…",
    successTitle: "您的聯名簽署已成功記錄！",
    successPending: "您的簽名已進入待審核隊列，審核通過後將計入公開總數。",
    successApproved: "您的簽名已實時加入公開信總數與簽署者名錄。",
    withdrawalCodeLabel: "私人撤回代碼（請妥善保存）",
    withdrawalCodeHelp:
      "如需隨時撤回或永久刪除您的簽名，請前往「隱私與撤回」頁面輸入您的郵箱和此私人代碼。",
    copyCode: "複製代碼",
    copied: "已複製",
    signAnother: "返回繼續瀏覽",
    downloadCode: "下載保存",
    localSavedNotice:
      "已自動將您的郵箱與撤回代碼保存在當前瀏覽器的本地存儲（localStorage）中，前往「隱私與撤回」頁面時將自動填充。",
    clearLocalCode: "清除本地緩存",
    localClearedNotice: "已從當前瀏覽器的本地存儲中清除撤回代碼。",
    roles: {
      competitor: "超算競賽參與者",
      students: "在校學生",
      faculty: "高校教師 / 科研人員",
      industry: "超算 / AI 行業工程師",
      supporter: "開放科學支持者",
    },
  },
  quickSign: {
    kicker: "快速簽署",
    fullFormLink: "還有想聲援的話語？前往完整表單",
    sentencePrefix: "我是/我來自",
    sentenceSuffix: "，我發聲支持中國超算隊！",
    affiliationPlaceholder: "xx 大學 / xx 公司 / 超算隊成員 / IT 從業者 / 支持者",
    affiliationGhostPrefix: "支持者 或",
    affiliationExamples: [
      "xx 大學",
      "xx 公司",
      "超算隊成員",
      "IT 從業者",
    ],
    defaultAffiliation: "支持者",
    signatureLabel: "署名：",
    signaturePlaceholder: "請輸入您的姓名或常用署名",
    anonymousLabel: "匿名簽署（不公開署名，僅計入總數）",
    anonymousNameFallback: "匿名支持者",
    emailLabel: "郵箱：",
    emailPlaceholder: "you@university.edu（從不公開）",
    noEmailLabel: "我沒有郵箱（免填，自動生成撤回憑證）",
    noEmailPlaceholder: "免填郵箱，提交後將自動生成撤回憑證",
    noEmailCredentialLabel: "撤回用憑證標識（替代郵箱）",
    subscribeUpdatesLabel: "同時訂閱活動最新進展",
    agreeTermsLabel:
      "我同意本公開信內容，並同意根據隱私聲明存儲我的簽署信息。（必需）",
    submitBtn: "簽署公開信",
    submittingBtn: "正在提交簽名…",
  },
  press: {
    kicker: "事實摘要與轉發",
    title: "將這封信轉發給每一位熱愛超算與開放科學的人。",
    subtitle: "分享聯名行動",
    shareLabel: "分享鏈接",
    followText: "關注 @StayWithChinaSCC",
    noAccountNote: "無需登錄本站賬號；分享內容完全由您自主決定。",
    facts: [
      {
        label: "聯名群體",
        value: "全球本屆與往屆超算競賽隊員、高校教師與科研人員、業界工程師與支持者",
      },
      {
        label: "活動性質",
        value: "獨立志願發起。不代表任何高校、賽事組委會或企業贊助商立場",
      },
      {
        label: "核心事實",
        value: "本屆僅 4 支入圍的中國大陸隊伍，當前所有中國大陸隊伍及贊助商被官網靜默刪除",
      },
      {
        label: "三大訴求",
        value: "恢復資格或公開明確規則依據 · 規則透明公開並提供准入保障 · 官方提供公開事件說明",
      },
    ],
  },
  shareModal: {
    title: "生成並下載聯名分享卡片",
    subtitle: "1200×630 高清社交分享圖，包含實時聯名簽署總數。",
    downloadPng: "下載 PNG 分享圖片",
    close: "關閉",
    cardKicker: "STAY WITH CHINASCC · OPEN LETTER",
    cardCountSuffix: "位聯名簽署者",
    scanToSign: "掃碼訪問並簽署",
  },
  footer: {
    disclaimer:
      "Stay with ChinaSCC 是一個志願者搭建的獨立公益聯名倡議平台，不代表任何個人、高校、賽事組委會或企業贊助商。公開留言僅代表簽署者個人觀點。關聯身份為自述，未經核實。",
    links: {
      readLetter: "閱讀公開信",
      subscribe: "訂閱進展",
      writeBoard: "致信組委會",
      contact: "聯繫發起人",
      privacy: "隱私與撤回",
      openSource: "開源倉庫 · 歡迎參與維護",
    },
  },
  subpages: {
    letterPage: {
      kicker: "致 ISC 與 HPC-AI 諮詢委員會",
      title: "獨立致信組委會模板",
      subtitle: "呼籲程序正義、透明規則審查與無歧視競賽環境",
      deadlineNote: "請使用您自己的語言客觀陳述您的背景、關切以及希望組委會作出的公開回應。",
      steps: [
        { num: "01", title: "閱讀事實與公開信正文。" },
        { num: "02", title: "結合自身經歷撰寫關切。" },
        { num: "03", title: "自主複製或發送郵件至組委會。" },
      ],
      stepNote:
        "點擊下方按鈕僅預填收件人或複製參考模板，郵件主題與正文完全由您自主編輯發送。",
      openMailApp: "打開郵件客戶端",
      openOfficialFeedback: "打開 ISC 官方回饋網頁",
      recipientLabel: "收件人:",
      copyLetter: "複製英文參考模板",
      copiedLetter: "已複製到剪貼板",
      bodyHeading: "核心溝通要點",
      subjectLabel: "郵件主題",
      draftLabel: "英文參考正文",
      templateSubject:
        "Inquiry Regarding the Silent Removal of Qualified Mainland China Student Teams from ISC27_SCC",
      templateBody: zhHans.subpages.letterPage.templateBody,
      analysisPoints: [
        {
          title: "01 | 程序正義與透明度",
          body: "任何合規或資格決定都應當有明確條款依據、書面告知與申辯渠道，而非靜默刪除。ISC 組委會在遴選入圍隊伍時缺乏公開透明的評分或篩選依據與公開透明的結果。",
        },
        {
          title: "02 | 警惕不透明偏見的延續",
          body: "從去年 APAC-SCC 突然剝奪中國大陸隊伍比賽算力，到本屆 ISC 靜默刪除入圍名單，學生正成為不透明決策最易犧牲的對象。科學與學術機構應當以公開規則對抗偏見，而不是在暗處築牆。",
        },
        {
          title: "03 | 具體、可執行的訴求",
          body: "要求在透明審查前恢復受影響隊伍資格，或公開具體的法律/規則依據。要求建立未來賽事的透明通知與申訴機制，確保不再發生「靜默除名」。",
        },
      ],
    },
    contactPage: {
      title: "聯繫發起人",
      subtitle: "寫信給運營本次聯名活動的志願者團隊。",
      desc: "關於公開信內容、事實快照補充、媒體諮詢或簽名更正問題。無需賬戶。",
      rules: [
        {
          num: "01",
          text: "您的信息會進入僅由活動志願者發起人閱讀的私人收件箱。",
        },
        {
          num: "02",
          text: "本活動完全獨立，與任何高校官方、ISC 組委會或贊助商無從屬關係。",
        },
        {
          num: "03",
          text: "發起人均為志願者，我們會在核實後回復您提供的郵箱。",
        },
        {
          num: "04",
          text: "您的聯繫信息絕不公開，絕不用於商業用途。",
        },
      ],
      nameLabel: "您的姓名",
      emailLabel: "回復郵箱",
      subjectLabel: "主題",
      messageLabel: "信息內容",
      privacyNote: "僅發送給志願者發起人，不公開展示。",
      submitBtn: "發送給發起人",
      successMsg: "消息已送達發起人收件箱，感謝您的反饋與支持！",
      okBtn: "確定",
    },
    privacyPage: {
      title: "隱私與撤回",
      subtitle: "簡單來說：您的數據如何被保護，以及如何隨時撤回簽名。",
      sections: [
        {
          num: "01",
          title: "我們收集的信息",
          body: "我們僅收集您主動提交的姓名、電子郵箱、頭銜或院校組織、所屬身份類別、可選學段/職級及留言。電子郵箱僅用於防重複去重與撤回驗證，絕不公開。",
        },
        {
          num: "02",
          title: "公開展示範圍",
          body: "只有當您勾選「公開顯示姓名和頭銜」時，您的署名才會在支持者名錄中可見；只有勾選「同時公開展示留言」時，您的留言才會附帶顯示。",
        },
        {
          num: "03",
          title: "私人撤回代碼機制",
          body: "每次成功簽署後，系統會生成唯一一次性的私人撤回代碼（例如 SCC-XXXX-XXXX-XXXX）。憑此代碼與您簽署時填寫的郵箱，您可以隨時徹底刪除您的簽名記錄。",
        },
        {
          num: "04",
          title: "數據刪除與不可逆撤回",
          body: "在下方輸入郵箱和撤回代碼並確認後，您的簽名記錄、頭銜、留言及關聯數據將從數據庫立即永久刪除，公開統計總數也會同步扣減。",
        },
      ],
      withdrawTitle: "撤回我的簽名",
      withdrawSubtitle:
        "輸入您簽署時使用的電子郵箱和系統發放的私人撤回代碼，即可立即永久移除您的簽名。",
      emailLabel: "簽署時使用的電子郵箱",
      codeLabel: "私人撤回代碼",
      withdrawBtn: "立即撤回並刪除簽名",
      withdrawSuccess: "您的簽名已成功撤回並從數據庫中永久刪除。",
      unsubscribeTitle: "退訂進展郵件",
      unsubscribeSubtitle:
        "輸入您訂閱最新進展時使用的電子郵箱，即可立即從郵件訂閱列表中移除。",
      unsubscribeEmailLabel: "訂閱時使用的電子郵箱",
      unsubscribeBtn: "退訂進展郵件",
      unsubscribeSuccess: "已成功退訂，您的郵箱已從進展訂閱列表中移除。",
      localLoadedNotice:
        "已從當前瀏覽器的本地存儲（localStorage）中自動讀取您上次保存的郵箱與撤回代碼。",
      downloadCode: "下載保存",
      clearLocalCode: "清除本地緩存",
      localClearedNotice: "已從當前瀏覽器的本地存儲中清除撤回代碼。",
      manageTitle: "修改簽名信息與可見性",
      manageSubtitle:
        "憑簽署郵箱與私人撤回代碼，可修改署名、簽署身份、頭銜/機構及公開可見性選項（不支持修改或追加留言內容）。",
      loadBtn: "讀取當前信息",
      loadingBtn: "讀取中…",
      saveBtn: "保存修改",
      savingBtn: "保存中…",
      saveSuccess: "簽名信息與可見性設置已更新。",
      loadFailed: "未找到匹配的簽名記錄，請核對郵箱與撤回代碼。",
      saveFailed: "保存失敗，請檢查填寫內容後重試。",
    },
  },
  errors: {
    sendFailed: "發送失敗，請稍後重試。",
    networkError: "網絡錯誤，請檢查連接後重試。",
    withdrawFailed: "撤回失敗，請核對郵箱與撤回代碼。",
    subscribeFailed: "訂閱失敗，請稍後重試。",
    submitFailed: "提交失敗，請檢查填寫內容後重試。",
    unsubscribeFailed: "退訂失敗，未找到該郵箱的訂閱記錄。",
  },
  admin: {
    kicker: "ADMIN CONSOLE",
    title: "簽名審核與後台管理",
    subscribersCountPrefix: "訂閱郵箱數：",
    clearSeeds: "清理演示數據",
    logout: "退出登錄",
    checkingAuth: "正在驗證管理員身份…",
    loginTitle: "管理員 GitHub 登錄",
    loginDesc: "請使用授權的 GitHub 賬號登錄以管理簽名與收件箱。",
    notConfiguredTitle: "GitHub OAuth 尚未配置",
    notConfiguredDesc: "請先在環境變量中配置 GITHUB_CLIENT_ID 與 GITHUB_CLIENT_SECRET。",
    callbackHint: "回調地址需與 GitHub OAuth App 設置一致。",
    loginBtn: "使用 GitHub 登錄",
    statusFilterLabel: "狀態篩選",
    allStatus: "全部狀態",
    statuses: {
      pending: "待審核",
      approved: "已通過",
      rejected: "已拒絕",
    },
    roleFilterLabel: "身份篩選",
    refreshing: "正在刷新…",
    emptySignatures: "當前篩選條件下暫無簽名記錄。",
    featuredLabel: "精選排序",
    seedLabel: "演示數據",
    fields: {
      titleOrg: "頭銜 / 機構",
      email: "電子郵箱",
      withdrawalCode: "撤回代碼",
      createdAt: "提交時間",
      privacy: "公開設置",
      publicName: "公開署名",
      publicMsg: "公開留言",
      showBadge: "顯示身份標籤",
      agreed: "同意條款",
      yes: "是",
      no: "否",
      social: "社交 / 學術主頁",
      emptySocial: "未填寫",
      message: "聲援留言",
      emptyMessage: "未填寫留言",
    },
    actions: {
      approve: "通過",
      feature: "精選 / 取消精選",
      reject: "拒絕",
      delete: "永久刪除",
    },
    inboxTitle: "聯繫收件箱",
    inboxEmpty: "暫無聯繫消息。",
    oauthErrors: {
      oauth_not_configured: "GitHub OAuth 未配置。",
      invalid_state: "登錄狀態校驗失敗，請重試。",
      token_exchange_failed: "GitHub 授權令牌獲取失敗。",
      forbidden_user: "當前 GitHub 賬號無管理員權限。",
      fallback: "登錄失敗，請重試。",
      currentUserPrefix: "當前賬號：",
    },
  },
};

const en: Dictionary = {
  metaTitle: "An Open Letter to ISC & HPCAC | Stay with ChinaSCC",
  metaDescription:
    "Calling on the ISC Student Cluster Competition and the HPC-AI Advisory Council to reinstate silently removed Mainland China teams pending a transparent review and clear rule-based justification, and to guarantee a fair, non-discriminatory competition for all students.",
  topBar: {
    shareCampaign: "Share Campaign",
    language: "Language",
    shareImage: "Share Poster",
    shareOnX: "Share on X",
    shareOnFacebook: "Share on Facebook",
    shareOnLinkedIn: "Share on LinkedIn",
    shareOnWhatsApp: "Share on WhatsApp",
    toggleMenu: "Toggle menu",
  },
  nav: {
    letter: "Open Letter",
    supporters: "Signatories",
    press: "Facts & Stance",
    committeeLetter: "Write to Committee",
    contact: "Contact",
    privacy: "Privacy & Withdraw",
    writeLetter: "Write Letter",
    subscribe: "Subscribe",
    signNow: "Sign Now",
  },
  banner: {
    badge: "LATEST UPDATE",
    headline: "Formal Apology from ISC Group Regarding ISC 2027 SCC",
    updateLink: "View the update",
    ctaText: "We welcome SCC competitors, university faculty & researchers, industry engineers, and open-science supporters worldwide to sign.",
    subscribeBtn: "Subscribe for Updates",
    readLetterBtn: "Read Open Letter",
    signLetterBtn: "Sign Open Letter",
    readSupportersBtn: "View Signatory Directory",
  },
  hero: {
    headlineLine1: "Countless students striving for performance deserve a public explanation.",
    headlineDemandPrefix: "We call on the ISC Student Cluster Competition & HPC-AI Advisory Council to:",
    highlightPill: "Reinstate Mainland China SCC Teams",
    subtext:
      "Reinstate the silently removed Mainland China teams pending a transparent review and clear rule-based justification, and guarantee a fair, non-discriminatory environment for all student participants.",
    primaryCta: "Sign the Open Letter",
    secondaryCta: "Read Full Open Letter",
    postOnX: "Speak up on X #StayWithChinaSCC #ISC27_SCC #StudentClusterCompetition",
    followForUpdates: "Follow updates @StayWithChinaSCC",
    downloadShareImage: "Generate & Download Share Card",
    counterTitle: "Total Signatures",
    counterLiveNote: "Live count, auto-refreshes every 10 seconds.",
    roleStatLabels: {
      current: "SCC Competitors",
      former: "Current Students",
      faculty: "Faculty / Researchers",
      supporter: "Industry & Supporters",
    },
  },
  evidence: {
    kicker: "ARCHIVED EVIDENCE",
    title: "Before & After Comparison and Official Dec 8 Archive (Pre-Removal)",
    cards: {
      announcement: {
        tag: "EVIDENCE 01 · WEB SNAPSHOT",
        title: "Dec 8 (Pre-Removal) Team Announcement (GhostArchive)",
      },
      wayback: {
        tag: "EVIDENCE 02 · POST-REMOVAL",
        title: "Official Site After Silent Removal (Wayback Machine)",
      },
      youtube: {
        tag: "EVIDENCE 03 · MEETING RECORDING",
        title: "Dec 8 (Pre-Removal) Pre-Competition Briefing (YouTube)",
      },
      linkedin: {
        tag: "EVIDENCE 04 · OFFICIAL SOCIAL",
        title: "ISC Official (Pre-Removal) Announcement on LinkedIn",
      },
    },
    captions: {
      beforeOnsiteAlt: "Pre-removal on-site team list (including Peking University)",
      beforeOnsite: "Before Removal · On-site Teams (10 teams, including Peking University)",
      afterOnsiteAlt: "Post-removal on-site team list (Peking University silently removed)",
      afterOnsite: "After Removal · On-site Teams (dropped to 9, Peking University removed)",
      beforeOnlineAlt: "Pre-removal online team list (including Tsinghua, Sun Yat-sen, and Zhejiang University)",
      beforeOnline: "Before Removal · Online Teams (25 teams, including Tsinghua, SYSU, and ZJU)",
      afterOnlineAlt: "Post-removal online team list (Tsinghua, SYSU, and ZJU silently removed)",
      afterOnline: "After Removal · Online Teams (dropped to 22, all 3 universities removed)",
      logosAlt: "Team logos collage shown on the Dec 8 (pre-removal) official site and pre-competition briefing",
      logos: "Team logos collage shown on the Dec 8 (pre-removal) official site and pre-competition briefing",
      video: "Local backup of the Dec 8 (pre-removal) pre-competition briefing video (with team intros and logo collage)",
    },
  },
  breakdown: {
    competitorsLabel: "SCC Competitors & Alumni",
    asOfPrefix: "As of",
    outOfPrefix: "Community benchmark",
    outOfSuffix: "HPC builders",
    footnote:
      "Role and background statistics are aggregated from self-reported titles and affiliations.",
    levels: {
      svp_vp: "Faculty Advisor / PI",
      sr_director: "HPC Center / Lab Director",
      director: "HPC Architect / Senior Engineer",
      sr_manager: "Past Champion / Team Captain",
      distinguished: "PhD / Postdoc Researcher",
      principal: "Graduate Student",
      senior: "Undergraduate Student",
      ic1_ic2: "Open-Source & Industry Supporter",
    },
  },
  liveFeed: {
    title: "Live Signatures",
    liveUpdatedPrefix: "Live updated:",
    empty: "No public signatures yet. Be the first to sign.",
  },
  letter: {
    kicker: "OPEN LETTER",
    title: "An Open Letter to the ISC High Performance Organizing Committee and the HPC-AI Advisory Council",
    chapters: [
      { num: "01", label: "Contribution & Legacy" },
      { num: "02", label: "Silent Exclusion & Bias" },
      { num: "03", label: "Three Core Demands" },
      { num: "04", label: "Transparency Over Silence" },
    ],
    confirmedFactsTitle: "What is confirmed",
    confirmedFactsItems: [
      "In 2026, 9 university teams from Mainland China competed in the ISC Student Cluster Competition, with Peking University winning the online championship and Tsinghua University placing as on-site runner-up.",
      "For this cycle, Mainland China's accepted teams dropped sharply to 4 (Peking University, Tsinghua University, Sun Yat-sen University, and Zhejiang University), while most applicants received only generic rejection templates with no explanation.",
      "Yesterday (December 15), all 4 previously listed teams abruptly received a vague form email from the organizers stating only that \"after further consideration, unfortunately, we can no longer accept your participation,\" without any reason or rule-based grounds; at the same time, all 4 teams and event sponsor Huawei were silently removed from the official website without any public explanation.",
    ],
    confirmedFactsLink: "View Wayback Machine before-and-after snapshots",
    beliefTitle: "What this campaign believes",
    beliefBody:
      "The organizers and signatories are deeply concerned that student participants are being quietly excluded based on region and nationality rather than academic merit or published rules. This is not an isolated incident, but a continuation of opaque restrictions against Chinese students in international computing competitions. That is why we demand a public explanation from ISC and HPCAC.",
    salutation: "Dear Members of the ISC High Performance Organizing Committee and the HPC-AI Advisory Council,",
    intro:
      "We are current and former Student Cluster Competition participants, university faculty advisors, HPC engineers, researchers, and open-science supporters from around the world. Writing with deep respect for international supercomputing, we urge the committees to provide a public explanation for the silent removal of all Mainland China teams and to reinstate them pending a transparent, rule-based review—unless you can provide concrete, written grounds based on pre-published competition rules.",
    section01Heading: "01 | Outstanding HPC Achievements Deserve Fair and Transparent Treatment",
    section01Paragraphs: [
      "For years, university SCC teams from Mainland China have been among the most dedicated and vibrant contributors to the global HPC community. They have repeatedly broken performance records, pushed cluster architecture limits, generously shared their solutions and code, and trained top HPC talent for research institutions and industry worldwide. In ISC 2026, 9 teams qualified, with Peking University winning the online championship and Tsinghua University earning the on-site runner-up title. Countless students poured months of effort and sleepless nights into this competition because they believed in the promise of 'International' in ISC—where skill and perseverance, not race or nationality, decide the outcome. That effort deserves basic fairness, not silent erasure.",
    ],
    section02Heading: "02 | Spreading Silent Exclusion and Implicit Bias",
    section02Paragraphs: [
      "We cannot know what was discussed behind closed doors, but the outcome is plain to see: from 9 teams in 2026, to 4 at this year's announcement, to zero overnight—without a single specific reason, rule-based justification, public statement, or basic procedural respect. Most rejected teams were left with cold template rejections and unanswered inquiries. Now, even the four teams that had already qualified and attended the pre-competition briefing—Peking, Tsinghua, Sun Yat-sen, and Zhejiang—received nothing more than a hollow form email stating that their participation could \"no longer be accepted after further consideration,\" before being quietly erased from the official site without public explanation, appeal channel, or consultation. Even more baffling, event sponsor Huawei was removed alongside them. We thought only students had to go through selection; apparently even sponsors funding scientific progress are not spared from opaque vetting.",
      "Worse still, this is not an isolated incident. In last year's APAC-SCC, Mainland China teams were abruptly told that competition compute could not be provided—even though the hardware was only briefly accessed remotely for development—undermining the very basis of fair play. The underlying logic is the same: unrepresented students have no leverage, making them the easiest target to sacrifice.",
      "We cannot separate this silence from the growing normalization of anti-Chinese and anti-Asian bias. After tragedies like the fatal attack on Chef Liang, society rightly condemned hate and violence against Asian and Chinese people; yet within science and academia, quiet, systemic exclusion continues under the guise of arrogance and prejudice. Adults and institutions in power have no excuse. When an international competition builds invisible walls without explanation to shut out an entire group of students, the word 'International' in ISC rings hollow.",
    ],
    demandsHeading: "03 | Three Concrete Actions We Demand from the Committees",
    demands: [
      {
        title: "Reinstate affected teams or publish clear rule-based grounds.",
        body: "Reinstate Peking University, Tsinghua University, Sun Yat-sen University, and Zhejiang University while an open review takes place. If the committees believe disqualification is an unavoidable legal or compliance requirement, publicly state the exact clauses, regulations, or evaluation criteria.",
      },
      {
        title: "Establish transparent, non-discriminatory qualification and compute guarantees.",
        body: "Before each competition cycle, publish unified, clear team selection criteria, sponsor eligibility rules, and hardware allocation guidelines so that injustices like revoking student compute, silent team removals, and arbitrary regional quota cuts never happen again.",
      },
      {
        title: "Issue a timely public statement.",
        body: "Address the global HPC community directly: explain what happened between the official announcement and the silent removal, how the committees weighed students' legitimate rights, and what mechanisms will prevent backroom decisions in the future. We respect legitimate legal compliance, but compliance must never be a shield for refusing all explanation.",
      },
    ],
    section04Heading: "04 | Rules Require Transparency, Not Silence",
    closingParagraph:
      "Compliance and governance matter, and no one asks a competition to stand above the law. But real governance relies on transparency, due process, and reasoned decisions—not silent removals in the dark. Students who devote their youth to supercomputing and open science deserve due process, not silent bias and discrimination!",
    signOff: "Supercomputing and science belong to all humanity. We stand with the competing students and faculty!",
    footnote:
      "This open letter is signed individually by the current competitors, alumni, faculty, engineers, and supporters listed below. It is completely independent and does not represent any university, competition committee, or corporate sponsor.",
  },
  supporters: {
    kicker: "SIGNATORIES",
    title: "Directory of Signatories",
    subtitle:
      "Browse all signatories who opted to appear publicly, ordered by featured status and most recent signature. Affiliations are self-reported; messages reflect personal views.",
    searchPlaceholder: "Search public signatories by name, institution, or message",
    allRoles: "All Roles",
    layoutLabel: "Layout",
    layouts: { row: "Rows", grid: "Grid", quotes: "Quotes" },
    showingPrefix: "Showing",
    matchingSuffix: "matching public signatories",
    pagePrefix: "Page",
    pageMid: "/",
    pageSuffix: "",
    prev: "Previous",
    next: "Next",
    pageInputLabel: "Page",
    totalPagesPrefix: "of",
    totalPagesSuffix: "pages",
    jump: "Go",
    noResults: "No matching public signatories found.",
  },
  updates: {
    title: "Subscribe to Stay with ChinaSCC Updates",
    subtitle: "Join the independent mailing list for committee responses and campaign updates (this does not sign the letter; your email is never public).",
    nameLabel: "Name",
    emailLabel: "Email",
    submitBtn: "Subscribe",
    submitting: "Submitting…",
    success: "Successfully subscribed to campaign updates. Thank you for your support.",
    consentPrefix: "By subscribing, you agree to receive campaign updates. Unsubscribe anytime.",
    privacyLink: "Privacy & Withdraw",
    latest: {
      kicker: "LATEST UPDATE",
      title: "Formal Apology from ISC Group Regarding ISC 2027 SCC",
      signDate: "December 20, 2026",
      salutation: "Dear friends and subscribers of StayWithChinaSCC,",
      intro: "We are writing to share a newly confirmed and important update with you.",
      lead: "On December 18, as confirmed through multiple sources, the (online) teams from Tsinghua University, Sun Yat-sen University, and Zhejiang University received a formal apology email from ISC Group (sent on its behalf by Nages Sieslack, Head of Communications and Digital Content), titled “ISC apology regarding the ISC 2027 Student Cluster Competition.”",
      listTitle: "The email conveys three main points:",
      highlights: [
        {
          label: "Formal Apology",
          body: "On behalf of the conference organizer, ISC Group sincerely apologized to the three teams, acknowledging the effort they invested in preparing and applying, as well as the frustration and confusion caused by having their selection withdrawn just one week after it was celebrated.",
        },
        {
          label: "Explanation of the Cause",
          body: "ISC Group emphasized that ISC itself is a neutral conference that welcomes everyone, but noted that the Student Cluster Competition (ISC-SCC) is jointly organized with the HPC-AI Advisory Council (HPCAC). **HPCAC informed ISC Group that, based on its assessment of current U.S. export control regulations, it can no longer provide the computing resources required for the teams' participation.**",
        },
        {
          label: "Hope for the Future",
          body: "ISC Group expressed deep regret over the situation and stated its hope that circumstances will change in the future so that it can once again welcome Chinese universities to the online competition, or even host them on-site at ISC.",
        },
      ],
      paragraphs: [
        "ISC Group's decision to proactively send such a remarkably candid apology—openly laying out the joint operational structure and the underlying cause—makes the full picture of this incident much clearer.",
        "On one hand, ISC Group's sincerity is evident between the lines. Faced with widespread concern, they chose not to ignore or brush aside the issue, but instead apologized directly to the students and acknowledged the real-world constraints of co-organizing the event. From the standpoint of a neutral European conference organizer caught between major-power export controls and a partner organization's compliance boundaries, their position reflects circumstances largely beyond their control.",
        "On the other hand, this does not excuse the hasty and disorganized nature of the selection and compliance review process—the vague communication and unilateral removal were plainly improper. HPCAC's unreasonable restrictions on Chinese student teams remain unacceptable, even if not entirely unexpected in today's sensitive climate. Student cluster competitions were created to bring together young people from around the world who share a passion for systems and scientific computing to learn from and challenge one another. When access to computing resources itself becomes an insurmountable barrier, the loss is not borne by Chinese teams alone, but by the openness and spirit of the entire international HPC community.",
        "We are continuing to look into and follow up on key details behind this response, including whether there has been any response regarding on-site teams and any progress on alternative arrangements for the online teams. We will share further updates with you promptly as soon as new information emerges. At the same time, we hope everyone will also take note of the thriving progress of domestic supercomputing competitions in China—including major events like ASC, PAC, and MCC, as well as community-driven contests such as HPCGame and THUSCC. We firmly believe that the momentum of China's HPC community will not be slowed by this setback.",
        "Thank you sincerely to everyone who has taken the time to follow, share, and speak up. **Regardless of the final outcome, your support has brought warmth to an otherwise disheartening experience.**",
      ],
      signature: "The StayWithChinaSCC Team",
    },
  },
  signForm: {
    sectionTitle: "Sign the Open Letter",
    closedBanner: "This petition has concluded and is no longer accepting new signatures. Thank you for your support.",
    closedNotice: "The existing public signatory list and open letter remain available for reference.",
    kicker: "ADD YOUR NAME",
    manifestoTitle: "Science belongs to all humanity. If you believe in due process, speak up.",
    guarantees: [
      "Your email address will never be displayed publicly.",
      "Your name and affiliation are shown publicly only if you opt in.",
      "You will receive a unique private code to withdraw your signature anytime.",
      "No account registration required to sign.",
      "To update your signature info or withdraw it, visit the Privacy & Withdrawal page with your email and private code.",
    ],
    fullNameLabel: "Full Name / Display Name",
    fullNamePlaceholder: "Enter your name or preferred display name",
    emailLabel: "Email Address (Never Public)",
    emailPlaceholder: "you@university.edu",
    roleLabel: "I am signing as",
    roleNote: "Roles are self-reported. This campaign is independently organized by volunteers.",
    levelLabel: "Current Role / Academic Stage (Optional, for community breakdown)",
    levelOptional: "Prefer not to say / Other",
    titleOrgLabel: "Title / University or Organization (Required)",
    titleOrgPlaceholder: "e.g., Former SCC Member at XX Univ / HPC Engineer / Faculty",
    titleOrgHelp: "Note: Shown under your name only if you choose to display your name publicly.",
    socialToggle: "Social or academic profile link (Optional, visible only to organizers)",
    socialPlaceholder: "e.g., GitHub / Google Scholar / X / LinkedIn URL",
    messageLabel: "Message of Support (Optional)",
    messagePlaceholder: "Share your competition experience, why you support this, or a note…",
    moderationNote: "A unique private withdrawal code will be generated upon submission for deletion anytime.",
    agreeTermsLabel:
      "I agree with this open letter and consent to storing my name, email, role, and affiliation per the privacy policy. (Required)",
    privacyLink: "Privacy & Withdrawal",
    showPubliclyLabel: "Display my name and title / affiliation in the public signatory directory.",
    showMessageLabel: "Also display my message of support publicly. (Requires public name.)",
    showBadgeLabel: "Display my role category badge in the public directory.",
    submitBtn: "Add My Name to the Open Letter",
    submittingBtn: "Submitting signature…",
    successTitle: "Your signature has been recorded!",
    successPending: "Your signature is in the review queue and will be counted once approved.",
    successApproved: "Your signature has been added to the live count and signatory directory.",
    withdrawalCodeLabel: "Private Withdrawal Code (Please Save)",
    withdrawalCodeHelp:
      "To withdraw or permanently delete your signature anytime, visit the Privacy & Withdraw page and enter your email and this code.",
    copyCode: "Copy Code",
    copied: "Copied",
    signAnother: "Back to Page",
    downloadCode: "Download Code",
    localSavedNotice:
      "Your email and withdrawal code have been automatically saved to this browser's localStorage and will auto-fill on the Privacy & Withdrawal page.",
    clearLocalCode: "Clear Local Cache",
    localClearedNotice: "Withdrawal code cleared from this browser's localStorage.",
    roles: {
      competitor: "SCC Competitor",
      students: "Current Student",
      faculty: "Faculty / Researcher",
      industry: "HPC / AI Engineer",
      supporter: "Open-Science Supporter",
    },
  },
  quickSign: {
    kicker: "QUICK SIGN",
    fullFormLink: "Have more to say in support? Go to the full form",
    sentencePrefix: "I am / I'm from",
    sentenceSuffix: ", and I stand in support of the China SCC teams!",
    affiliationPlaceholder:
      "University / Company / SCC Member / IT Engineer / Supporter",
    affiliationGhostPrefix: "Supporter, or",
    affiliationExamples: [
      "a university",
      "a tech company",
      "an SCC team",
      "the IT / HPC industry",
    ],
    defaultAffiliation: "Supporter",
    signatureLabel: "Signature:",
    signaturePlaceholder: "Your name or preferred handle",
    anonymousLabel: "Sign anonymously (hidden from public directory)",
    anonymousNameFallback: "Anonymous Supporter",
    emailLabel: "Email:",
    emailPlaceholder: "you@university.edu (never public)",
    noEmailLabel: "I don't have an email (auto-generate withdrawal credential)",
    noEmailPlaceholder:
      "No email needed; a withdrawal credential will be generated",
    noEmailCredentialLabel: "Withdrawal Credential ID (replaces email)",
    subscribeUpdatesLabel: "Also subscribe to campaign updates",
    agreeTermsLabel:
      "I agree to this open letter and consent to storing my signature details under the privacy policy. (Required)",
    submitBtn: "Sign the Open Letter",
    submittingBtn: "Submitting…",
  },
  press: {
    kicker: "FACTS & SHARING",
    title: "Share this letter with everyone who cares about supercomputing and open science.",
    subtitle: "Share the Campaign",
    shareLabel: "Share link",
    followText: "Follow @StayWithChinaSCC",
    noAccountNote: "No account required; you are in full control of what you share.",
    facts: [
      {
        label: "Signatories",
        value: "Current & former SCC competitors, faculty, researchers, industry engineers, and supporters worldwide",
      },
      {
        label: "Nature",
        value: "Independent volunteer initiative. Not affiliated with any university, committee, or sponsor",
      },
      {
        label: "Core Facts",
        value: "Only 4 Mainland China teams qualified this cycle; all 4 teams and sponsor were silently removed",
      },
      {
        label: "Three Demands",
        value: "Reinstate teams or publish rule-based grounds · Transparent rules & access · Official public statement",
      },
    ],
  },
  shareModal: {
    title: "Generate & Download Share Card",
    subtitle: "1200×630 high-res social share image with live signature count.",
    downloadPng: "Download PNG Image",
    close: "Close",
    cardKicker: "STAY WITH CHINASCC · OPEN LETTER",
    cardCountSuffix: "signatories",
    scanToSign: "Scan to sign",
  },
  footer: {
    disclaimer:
      "Stay with ChinaSCC is an independent, volunteer-run public petition platform and does not represent any individual, university, competition committee, or corporate sponsor. Public messages reflect personal views only. Affiliations are self-reported and unverified.",
    links: {
      readLetter: "Read Letter",
      subscribe: "Subscribe",
      writeBoard: "Write to Committee",
      contact: "Contact",
      privacy: "Privacy & Withdraw",
      openSource: "Open Source · Contribute",
    },
  },
  subpages: {
    letterPage: {
      kicker: "TO ISC & HPC-AI ADVISORY COUNCIL",
      title: "Independent Letter Template to the Committees",
      subtitle: "Calling for due process, transparent rule review, and a non-discriminatory competition",
      deadlineNote: "Please use your own words to objectively state your background, concerns, and the public response you expect.",
      steps: [
        { num: "01", title: "Read the facts and open letter." },
        { num: "02", title: "Write your concerns from your own experience." },
        { num: "03", title: "Copy or send the email to the committees." },
      ],
      stepNote:
        "The buttons below only pre-fill recipients or copy the template; you control the subject and body.",
      openMailApp: "Open Email Client",
      openOfficialFeedback: "Open ISC official feedback page",
      recipientLabel: "To:",
      copyLetter: "Copy English Template",
      copiedLetter: "Copied to Clipboard",
      bodyHeading: "Key Talking Points",
      subjectLabel: "Email Subject",
      draftLabel: "English Draft Body",
      templateSubject:
        "Inquiry Regarding the Silent Removal of Qualified Mainland China Student Teams from ISC27_SCC",
      templateBody: zhHans.subpages.letterPage.templateBody,
      analysisPoints: [
        {
          title: "01 | Due Process & Transparency",
          body: "Any compliance or eligibility decision should have clear rule-based grounds, written notice, and an appeal channel—not silent removal. The ISC committee lacked transparent selection criteria and public results.",
        },
        {
          title: "02 | Guarding Against Opaque Bias",
          body: "From APAC-SCC abruptly revoking compute from Mainland China teams last year to ISC silently removing qualified teams this year, students are becoming the easiest target of opaque decisions. Scientific institutions should counter bias with open rules, not walls in the dark.",
        },
        {
          title: "03 | Concrete, Actionable Demands",
          body: "Demand reinstatement pending a transparent review or public legal/rule-based grounds, and establish transparent notice and appeal mechanisms for future cycles so silent removals never recur.",
        },
      ],
    },
    contactPage: {
      title: "Contact Organizers",
      subtitle: "Write to the volunteer team running this campaign.",
      desc: "For questions about the open letter, additional archived snapshots, media inquiries, or signature corrections. No account needed.",
      rules: [
        {
          num: "01",
          text: "Your message goes to a private inbox read only by the volunteer organizers.",
        },
        {
          num: "02",
          text: "This campaign is completely independent and unaffiliated with any university, ISC committee, or sponsor.",
        },
        {
          num: "03",
          text: "Organizers are volunteers; we will reply to your provided email after review.",
        },
        {
          num: "04",
          text: "Your contact details are never made public or used commercially.",
        },
      ],
      nameLabel: "Your Name",
      emailLabel: "Reply Email",
      subjectLabel: "Subject",
      messageLabel: "Message",
      privacyNote: "Sent only to volunteer organizers; never displayed publicly.",
      submitBtn: "Send to Organizers",
      successMsg: "Message delivered to the organizers' inbox. Thank you for your feedback and support!",
      okBtn: "OK",
    },
    privacyPage: {
      title: "Privacy & Withdrawal",
      subtitle: "In short: how your data is protected, and how to withdraw your signature anytime.",
      sections: [
        {
          num: "01",
          title: "Information We Collect",
          body: "We only collect the name, email, title/affiliation, role category, optional academic stage, and message you submit. Your email is used solely for deduplication and withdrawal verification, and is never made public.",
        },
        {
          num: "02",
          title: "Public Display Scope",
          body: "Your name and title appear in the public directory only if you check 'Display my name and title'; your message appears only if you also check 'Display my message publicly'.",
        },
        {
          num: "03",
          title: "Private Withdrawal Code",
          body: "Each submission generates a unique one-time private withdrawal code (e.g., SCC-XXXX-XXXX-XXXX). With this code and your email, you can permanently delete your signature anytime.",
        },
        {
          num: "04",
          title: "Irreversible Deletion",
          body: "Once you enter your email and withdrawal code below and confirm, your signature, title, message, and related data are immediately and permanently deleted from the database, and the public count is decremented.",
        },
      ],
      withdrawTitle: "Withdraw My Signature",
      withdrawSubtitle:
        "Enter the email address used when signing and your private withdrawal code to permanently remove your signature.",
      emailLabel: "Email Used When Signing",
      codeLabel: "Private Withdrawal Code",
      withdrawBtn: "Withdraw & Delete Signature",
      withdrawSuccess: "Your signature has been withdrawn and permanently deleted from the database.",
      unsubscribeTitle: "Unsubscribe from Updates",
      unsubscribeSubtitle:
        "Enter the email address you used to subscribe to remove it from our updates mailing list.",
      unsubscribeEmailLabel: "Subscribed Email Address",
      unsubscribeBtn: "Unsubscribe",
      unsubscribeSuccess: "You have been unsubscribed and your email has been removed.",
      localLoadedNotice:
        "Automatically loaded your previously saved email and withdrawal code from this browser's localStorage.",
      downloadCode: "Download Code",
      clearLocalCode: "Clear Local Cache",
      localClearedNotice: "Withdrawal code cleared from this browser's localStorage.",
      manageTitle: "Update Signature Info & Visibility",
      manageSubtitle:
        "Use your signing email and private withdrawal code to update your display name, role, title/affiliation, and visibility options (editing or adding a message is not permitted).",
      loadBtn: "Load Current Info",
      loadingBtn: "Loading…",
      saveBtn: "Save Changes",
      savingBtn: "Saving…",
      saveSuccess: "Your signature info and visibility settings have been updated.",
      loadFailed: "No matching signature found. Please check your email and withdrawal code.",
      saveFailed: "Failed to save changes. Please check your entries and try again.",
    },
  },
  errors: {
    sendFailed: "Failed to send message. Please try again later.",
    networkError: "Network error. Please check your connection and try again.",
    withdrawFailed: "Withdrawal failed. Please verify your email and withdrawal code.",
    subscribeFailed: "Subscription failed. Please try again later.",
    submitFailed: "Submission failed. Please check your entries and try again.",
    unsubscribeFailed: "Unsubscribe failed. No subscription found for that email.",
  },
  admin: {
    kicker: "ADMIN CONSOLE",
    title: "Signature Moderation & Admin",
    subscribersCountPrefix: "Subscribers: ",
    clearSeeds: "Clear Seed Data",
    logout: "Log Out",
    checkingAuth: "Verifying admin session…",
    loginTitle: "Admin GitHub Login",
    loginDesc: "Sign in with an authorized GitHub account to manage signatures and the inbox.",
    notConfiguredTitle: "GitHub OAuth Not Configured",
    notConfiguredDesc: "Please configure GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in your environment.",
    callbackHint: "Ensure the callback URL matches your GitHub OAuth App settings.",
    loginBtn: "Sign in with GitHub",
    statusFilterLabel: "Filter by Status",
    allStatus: "All Statuses",
    statuses: {
      pending: "Pending",
      approved: "Approved",
      rejected: "Rejected",
    },
    roleFilterLabel: "Filter by Role",
    refreshing: "Refreshing…",
    emptySignatures: "No signatures match the current filter.",
    featuredLabel: "Featured",
    seedLabel: "Seed",
    fields: {
      titleOrg: "Title / Affiliation",
      email: "Email",
      withdrawalCode: "Withdrawal Code",
      createdAt: "Submitted At",
      privacy: "Privacy",
      publicName: "Public Name",
      publicMsg: "Public Message",
      showBadge: "Show Role Badge",
      agreed: "Agreed",
      yes: "Yes",
      no: "No",
      social: "Social / Academic Link",
      emptySocial: "Not provided",
      message: "Message",
      emptyMessage: "No message",
    },
    actions: {
      approve: "Approve",
      feature: "Feature / Unfeature",
      reject: "Reject",
      delete: "Delete Permanently",
    },
    inboxTitle: "Contact Inbox",
    inboxEmpty: "No contact messages yet.",
    oauthErrors: {
      oauth_not_configured: "GitHub OAuth is not configured.",
      invalid_state: "Invalid login state. Please try again.",
      token_exchange_failed: "Failed to exchange GitHub OAuth token.",
      forbidden_user: "This GitHub account is not authorized as an admin.",
      fallback: "Login failed. Please try again.",
      currentUserPrefix: "Current user: ",
    },
  },
};

const DICTIONARIES: Record<Locale, Dictionary> = {
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? zhHans;
}
