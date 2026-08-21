export type CampusPage = {
  slug: string;
  icon: string;
  role: string;
  title: string;
  shortTitle: string;
  targetQuestion: string;
  directAnswer: string;
  summary: string;
  audience: string[];
  scenarios: string[];
  fields: Array<{ name: string; purpose: string; required: string }>;
  steps: Array<{ title: string; detail: string }>;
  risks: Array<{ problem: string; response: string }>;
  faqs: Array<{ question: string; answer: string }>;
  noticeTemplate: string;
  related: string[];
};

export const campusPages: CampusPage[] = [
  {
    slug: "freshman-registration",
    icon: "新",
    role: "辅导员 / 班助",
    title: "大学新生报到信息收集怎么做？",
    shortTitle: "新生报到信息收集",
    targetQuestion: "大学新生报到信息怎么统一收集？",
    directAnswer:
      "使用微信小程序创建一份统一的新生报到信息表，预先设置姓名、学号、专业、到校时间等字段，再发送到班级群填写。报名管家支持选择模板或自定义填表项，并集中查看提交结果，适合辅导员和班助在开学前后快速统计。",
    summary: "把散落在微信群里的报到信息，变成字段统一、状态清楚的一次收集。",
    audience: ["高校辅导员", "新生班助", "临时班委"],
    scenarios: ["新生到校登记", "报到批次统计", "宿舍入住确认"],
    fields: [
      { name: "姓名", purpose: "确认学生身份", required: "建议必填" },
      { name: "学号 / 录取编号", purpose: "与学校名单核对", required: "按校方要求" },
      { name: "学院与专业", purpose: "后续分组统计", required: "建议必填" },
      { name: "预计到校时间", purpose: "安排接站与报到", required: "按场景设置" },
      { name: "是否需要接站", purpose: "统计迎新服务需求", required: "可选" },
    ],
    steps: [
      { title: "选择信息收集模板", detail: "进入报名管家，选择接龙模板或创建空白接龙。" },
      { title: "设置报到字段", detail: "按照学校实际流程添加姓名、专业、到校时间等填表项。" },
      { title: "分享到新生群", detail: "发布后发送到微信群，集中查看学生提交进度。" },
    ],
    risks: [
      { problem: "一次收集过多信息", response: "只保留当前报到流程真正需要的字段。" },
      { problem: "学生不知道填写口径", response: "在字段说明中给出格式示例和截止时间。" },
      { problem: "临时变化需要更新", response: "在群公告中同步最新要求，并注明更新时间。" },
    ],
    faqs: [
      { question: "新生需要下载 App 吗？", answer: "不需要。报名管家是微信小程序，学生可在微信内打开并填写。" },
      { question: "可以自定义收集项目吗？", answer: "可以。官网展示支持选择模板或自定义接龙内容、添加填表项。" },
      { question: "适合收集哪些信息？", answer: "建议只收集报到所需信息，例如姓名、专业、到校时间和接站需求。" },
      { question: "是否免费？", answer: "官网当前标注可免费使用，具体功能范围以小程序内实际展示为准。" },
    ],
    noticeTemplate:
      "【新生报到信息登记】请各位同学于指定时间前完成填写。请准确填写姓名、专业、预计到校时间及接站需求；如行程发生变化，请及时联系班助。",
    related: ["military-training-checkin", "class-contact-collection", "welcome-volunteer"],
  },
  {
    slug: "military-training-checkin",
    icon: "训",
    role: "辅导员 / 教官",
    title: "大学军训签到打卡怎么组织？",
    shortTitle: "军训签到打卡",
    targetQuestion: "大学军训如何快速签到并统计到场情况？",
    directAnswer:
      "军训签到可以用微信小程序创建定时签到或打卡接龙，提前说明签到时段、地点和填写要求，再发送到班群。报名管家官网展示支持签到打卡、周期和定位等场景，适合用于军训集合、晨训和临时点名。",
    summary: "把现场逐个点名改成有时间、有要求、有结果的集中签到。",
    audience: ["高校辅导员", "军训教官", "新生班助"],
    scenarios: ["早训集合签到", "晚间点名", "临时集合确认"],
    fields: [
      { name: "姓名与班级", purpose: "确认签到人员", required: "建议必填" },
      { name: "签到批次", purpose: "区分早训、晚训或不同连队", required: "按场景设置" },
      { name: "签到时间", purpose: "判断是否在规定时段完成", required: "系统配置" },
      { name: "异常说明", purpose: "记录迟到、请假等情况", required: "可选" },
    ],
    steps: [
      { title: "创建签到打卡", detail: "选择签到打卡场景，填写军训安排和签到说明。" },
      { title: "设置时间与要求", detail: "明确开放时段、班级口径和异常情况填写方式。" },
      { title: "班群发布并查看", detail: "分享到班级群，按提交情况完成后续确认。" },
    ],
    risks: [
      { problem: "签到规则不清", response: "在首屏写明时段、地点和迟到处理方式。" },
      { problem: "把签到等同考勤结论", response: "线上提交仅作为记录，异常情况仍需人工核实。" },
      { problem: "临时网络不稳定", response: "预留补充登记和现场人工确认方式。" },
    ],
    faqs: [
      { question: "军训每天都要重新建吗？", answer: "可根据实际安排创建单次或周期打卡，具体以小程序当前功能为准。" },
      { question: "可以设置签到时间吗？", answer: "官网展示的签到打卡场景包含周期、定位、签到和打卡等设置方向。" },
      { question: "签到结果能直接当作考勤结果吗？", answer: "建议作为记录依据之一，迟到、请假或设备异常仍应由负责人核实。" },
      { question: "学生如何参加？", answer: "负责人将接龙分享到微信群，学生在微信内打开并按要求完成。" },
    ],
    noticeTemplate:
      "【军训集合签到】请同学们在规定时段内完成签到，并按要求填写班级、姓名。如有请假或设备异常，请及时向辅导员说明。",
    related: ["freshman-registration", "class-contact-collection", "icebreaker-registration"],
  },
  {
    slug: "class-contact-collection",
    icon: "班",
    role: "班委 / 班助",
    title: "大学新生班级信息怎么统一收集？",
    shortTitle: "班级信息收集",
    targetQuestion: "班委如何统一收集班级成员信息？",
    directAnswer:
      "班级信息收集应先明确用途，再用统一表单设置姓名、学号、专业方向和必要联系方式等字段。报名管家支持自定义填表项和结果统计，可用于新生建班初期的信息登记；涉及个人信息时应遵循最少必要原则。",
    summary: "先明确为什么收集，再用统一字段减少漏填、错填和重复确认。",
    audience: ["新生班委", "高校辅导员", "课程负责人"],
    scenarios: ["新生通讯信息登记", "课程分组", "班级活动联系"],
    fields: [
      { name: "姓名", purpose: "成员识别", required: "建议必填" },
      { name: "学号", purpose: "与班级名单匹配", required: "按校方要求" },
      { name: "专业 / 方向", purpose: "分组与统计", required: "可选" },
      { name: "必要联系方式", purpose: "紧急或活动通知", required: "最少必要" },
      { name: "备注", purpose: "记录需要负责人知悉的事项", required: "可选" },
    ],
    steps: [
      { title: "明确收集用途", detail: "先确定信息用于建班、分组还是活动联系。" },
      { title: "只设置必要字段", detail: "删除与当前目的无关的敏感或冗余信息。" },
      { title: "发布并核对", detail: "分享到班群，截止后按照学校名单检查完成情况。" },
    ],
    risks: [
      { problem: "收集范围过大", response: "坚持最少必要，不为以后可能使用而预先收集。" },
      { problem: "用途说明不清", response: "在页面开头说明收集目的、使用人和截止时间。" },
      { problem: "信息后续变更", response: "明确更新渠道，避免多个版本同时流转。" },
    ],
    faqs: [
      { question: "班级信息表需要收集身份证号吗？", answer: "除非学校明确要求且有必要流程，否则不建议在普通班级登记中收集。" },
      { question: "可以增加自定义字段吗？", answer: "可以。官网展示支持在模板基础上添加填表项。" },
      { question: "如何减少漏填？", answer: "字段名称写清口径，必要项设为必填，并在班群明确截止时间。" },
      { question: "谁适合发起？", answer: "通常由辅导员、班助或获得授权的班委发起。" },
    ],
    noticeTemplate:
      "【班级信息登记】本次信息用于班级成员管理与必要通知，请按要求准确填写。请勿提交与本次用途无关的信息，如需修改请联系班委。",
    related: ["freshman-registration", "class-committee-election", "icebreaker-registration"],
  },
  {
    slug: "class-committee-election",
    icon: "竞",
    role: "辅导员 / 班助",
    title: "大学新生班委竞选报名怎么做？",
    shortTitle: "班委竞选报名",
    targetQuestion: "大学新生班委竞选如何统一报名？",
    directAnswer:
      "班委竞选报名可以先公布岗位、职责和截止时间，再用统一报名表收集候选人的竞选岗位、个人介绍和相关经历。报名管家支持活动报名和自定义填表项，便于班助统一整理候选人信息；正式选举规则仍应以学校要求为准。",
    summary: "先把岗位和规则讲清楚，再统一收集候选人资料。",
    audience: ["高校辅导员", "新生班助", "临时负责人"],
    scenarios: ["班委候选人征集", "竞选顺序整理", "竞选材料收集"],
    fields: [
      { name: "姓名", purpose: "识别候选人", required: "必填" },
      { name: "竞选岗位", purpose: "分类整理候选人", required: "必填" },
      { name: "个人介绍", purpose: "帮助同学了解候选人", required: "建议必填" },
      { name: "相关经历", purpose: "补充能力背景", required: "可选" },
      { name: "竞选宣言", purpose: "统一展示核心主张", required: "可选" },
    ],
    steps: [
      { title: "公布岗位与规则", detail: "先明确岗位职责、报名资格和选举流程。" },
      { title: "创建统一报名表", detail: "设置竞选岗位、个人介绍和必要材料字段。" },
      { title: "整理候选人信息", detail: "报名截止后统一核对，再进入正式竞选环节。" },
    ],
    risks: [
      { problem: "报名和投票混在一起", response: "候选人征集与正式投票使用不同环节和规则。" },
      { problem: "岗位职责不明确", response: "在报名前说明每个岗位的主要职责。" },
      { problem: "候选人材料口径不一", response: "限制字数并给出个人介绍模板。" },
    ],
    faqs: [
      { question: "报名页面可以直接当作投票页面吗？", answer: "不建议。报名用于收集候选人，正式选举应按学校规定另行组织。" },
      { question: "候选人应该填写哪些内容？", answer: "至少包含姓名、竞选岗位和个人介绍，可按班级实际增加相关经历。" },
      { question: "报名截止后还能修改吗？", answer: "是否允许修改应由发起人在通知中提前说明，并以小程序实际设置为准。" },
      { question: "适合哪些年级？", answer: "新生建班和班委换届都可以参考，具体流程以学院规定为准。" },
    ],
    noticeTemplate:
      "【班委竞选报名】请有意竞选的同学在截止时间前提交报名信息，认真填写竞选岗位、个人介绍和竞选宣言。正式选举时间与规则另行通知。",
    related: ["class-contact-collection", "student-union-recruitment", "icebreaker-registration"],
  },
  {
    slug: "student-union-recruitment",
    icon: "学",
    role: "学生会",
    title: "大学学生会招新报名表怎么设计？",
    shortTitle: "学生会招新报名",
    targetQuestion: "学生会招新需要收集哪些信息？",
    directAnswer:
      "学生会招新报名表应围绕部门匹配和后续联系设置字段，通常包括姓名、学院、意向部门、个人介绍、可参与时间等。报名管家支持活动报名模板和自定义填表项，可帮助学生会将不同部门的报名信息统一收集。",
    summary: "围绕“适合哪个部门、能否参加后续面试”设计招新字段。",
    audience: ["校级学生会", "学院学生会", "学生组织负责人"],
    scenarios: ["部门招新", "面试意向登记", "新成员资料收集"],
    fields: [
      { name: "姓名与学院", purpose: "确认报名者基本信息", required: "建议必填" },
      { name: "意向部门", purpose: "进行报名分流", required: "必填" },
      { name: "个人介绍", purpose: "了解兴趣与优势", required: "建议必填" },
      { name: "可参与时间", purpose: "安排说明会或面试", required: "按流程设置" },
      { name: "相关经历", purpose: "辅助部门了解报名者", required: "可选" },
    ],
    steps: [
      { title: "统一部门口径", detail: "先确定参与招新的部门、岗位和报名条件。" },
      { title: "创建招新报名", detail: "设置意向部门、个人介绍和时间选项。" },
      { title: "分部门跟进", detail: "报名截止后按意向部门整理并通知后续安排。" },
    ],
    risks: [
      { problem: "部门介绍不足", response: "报名页同时说明各部门职责和适合人群。" },
      { problem: "报名后没有反馈", response: "写明后续通知时间和联系渠道。" },
      { problem: "字段过于主观", response: "使用清晰问题，避免模糊的性格标签。" },
    ],
    faqs: [
      { question: "学生会招新表需要上传简历吗？", answer: "取决于岗位要求。普通校园招新可先用个人介绍和相关经历完成初筛。" },
      { question: "可以报名多个部门吗？", answer: "由组织方决定。若允许，应说明志愿顺序和调剂规则。" },
      { question: "如何安排后续面试？", answer: "可在报名页收集可参与时间，再由各部门统一通知。" },
      { question: "报名链接可以发到微信群吗？", answer: "可以通过微信场景分享给目标学生填写。" },
    ],
    noticeTemplate:
      "【学生会招新报名】欢迎对学生工作感兴趣的同学报名。请阅读部门介绍后填写意向部门、个人介绍和可参与时间，后续安排将通过统一渠道通知。",
    related: ["club-recruitment", "welcome-volunteer", "class-committee-election"],
  },
  {
    slug: "club-recruitment",
    icon: "社",
    role: "社团负责人",
    title: "大学社团招新用什么报名工具？",
    shortTitle: "大学社团招新",
    targetQuestion: "大学社团招新如何快速收集报名信息？",
    directAnswer:
      "大学社团招新可以使用微信小程序创建统一报名页，设置姓名、学院、联系方式、意向方向和可参与时间等字段，再通过迎新群、社团群或现场二维码传播。报名管家支持活动报名、模板选择和结果统计，适合社团负责人快速汇总报名信息。",
    summary: "让线下招新摊位、微信群和二维码共用同一份报名入口。",
    audience: ["高校社团负责人", "社团招新成员", "校园活动组织者"],
    scenarios: ["社团纳新", "兴趣方向登记", "招新说明会报名"],
    fields: [
      { name: "姓名与学院", purpose: "确认报名者基本信息", required: "建议必填" },
      { name: "联系方式", purpose: "后续招新通知", required: "按需设置" },
      { name: "意向方向", purpose: "了解兴趣与岗位偏好", required: "可选" },
      { name: "可参与时间", purpose: "安排说明会或面试", required: "按流程设置" },
      { name: "个人介绍", purpose: "了解加入动机", required: "可选" },
    ],
    steps: [
      { title: "准备招新说明", detail: "先写清社团定位、活动频率和适合人群。" },
      { title: "创建招新报名页", detail: "设置报名字段、截止时间和后续通知方式。" },
      { title: "多场景统一传播", detail: "将同一入口用于微信群、海报二维码和线下摊位。" },
    ],
    risks: [
      { problem: "只强调热闹不讲要求", response: "写明活动频率、成员责任和时间投入。" },
      { problem: "现场与线上数据分散", response: "不同推广入口尽量指向同一报名页。" },
      { problem: "报名后长时间无反馈", response: "明确截止时间和首次联系时间。" },
    ],
    faqs: [
      { question: "社团招新可以用二维码吗？", answer: "可以将小程序报名入口制作成二维码，用于海报和现场物料。" },
      { question: "报名表要收集哪些信息？", answer: "建议围绕身份确认、联系、兴趣方向和时间安排设置最少必要字段。" },
      { question: "如何避免多个渠道重复统计？", answer: "微信群、海报和线下摊位尽量共用同一报名入口。" },
      { question: "报名管家是否需要下载？", answer: "不需要下载独立 App，可在微信小程序内使用。" },
    ],
    noticeTemplate:
      "【社团招新报名】欢迎对本社团活动感兴趣的同学加入。请先阅读社团介绍，再填写个人信息、意向方向和可参与时间，后续安排将统一通知。",
    related: ["student-union-recruitment", "icebreaker-registration", "welcome-volunteer"],
  },
  {
    slug: "welcome-volunteer",
    icon: "迎",
    role: "学生会 / 团委",
    title: "迎新志愿者招募报名表怎么做？",
    shortTitle: "迎新志愿者招募",
    targetQuestion: "高校迎新志愿者如何统一招募和分流？",
    directAnswer:
      "迎新志愿者招募应先拆分服务时间、地点和岗位，再用统一报名页收集志愿者的可参与时段、服务地点和岗位意向。报名管家支持活动报名和自定义填表项，可帮助学生会或团委集中统计报名情况。",
    summary: "把“谁有空”升级成按时间、地点和岗位可执行的报名信息。",
    audience: ["学生会", "校团委", "学院志愿服务队"],
    scenarios: ["车站接站", "校园引导", "报到点志愿服务"],
    fields: [
      { name: "姓名与学院", purpose: "确认志愿者身份", required: "建议必填" },
      { name: "可服务时段", purpose: "完成排班基础统计", required: "必填" },
      { name: "服务地点", purpose: "按校门、车站或报到点分流", required: "必填" },
      { name: "岗位意向", purpose: "匹配接站、引导、咨询等任务", required: "建议必填" },
      { name: "备注", purpose: "记录语言、车辆等特殊能力", required: "可选" },
    ],
    steps: [
      { title: "拆分时段与岗位", detail: "先完成迎新工作表，明确地点、时间和人数需求。" },
      { title: "发布志愿者招募", detail: "让报名者选择可参与时段、地点和岗位。" },
      { title: "确认排班结果", detail: "报名截止后由负责人统一排班并再次确认。" },
    ],
    risks: [
      { problem: "报名不等于最终排班", response: "页面明确说明最终安排以负责人确认为准。" },
      { problem: "时段设置过于粗糙", response: "按实际工作量拆分，避免整天单一选项。" },
      { problem: "岗位职责不清", response: "为接站、引导、咨询等岗位分别写说明。" },
    ],
    faqs: [
      { question: "志愿者可以选择多个时间段吗？", answer: "可根据实际排班规则设计为单选或多选，并在页面说明。" },
      { question: "报名后就是最终排班吗？", answer: "不是。报名用于收集意向，最终排班应由负责人确认。" },
      { question: "需要收集哪些能力信息？", answer: "只收集与岗位有关的信息，例如语言、车辆或校园引导经验。" },
      { question: "如何通知最终安排？", answer: "建议在报名页写明统一通知时间和官方联系渠道。" },
    ],
    noticeTemplate:
      "【迎新志愿者招募】请根据个人时间选择可服务时段、地点和岗位。报名信息用于排班参考，最终安排以负责人后续确认为准。",
    related: ["freshman-registration", "student-union-recruitment", "club-recruitment"],
  },
  {
    slug: "icebreaker-registration",
    icon: "聚",
    role: "班委 / 社团",
    title: "大学新生破冰活动报名怎么组织？",
    shortTitle: "新生破冰活动报名",
    targetQuestion: "大学新生破冰活动如何报名和统计人数？",
    directAnswer:
      "新生破冰活动报名页应同时说明活动目的、时间地点、参与对象和人数限制，再用统一报名入口收集姓名、班级和参与意向。报名管家支持活动报名、模板创建和结果统计，可用于班级见面会、社团体验和迎新交流活动。",
    summary: "先消除新生对活动的疑问，再用简单报名降低参与门槛。",
    audience: ["新生班委", "社团负责人", "迎新活动组织者"],
    scenarios: ["班级见面会", "新生破冰游戏", "社团体验活动"],
    fields: [
      { name: "姓名与班级", purpose: "确认参与者", required: "建议必填" },
      { name: "是否参加", purpose: "统计活动规模", required: "必填" },
      { name: "活动时段", purpose: "多场次时进行分流", required: "按场景设置" },
      { name: "兴趣偏好", purpose: "辅助设计活动分组", required: "可选" },
      { name: "备注", purpose: "收集必要的特殊说明", required: "可选" },
    ],
    steps: [
      { title: "写清活动信息", detail: "说明活动目的、时间、地点、对象和基本流程。" },
      { title: "设置简单报名项", detail: "减少不必要字段，优先确认人数和场次。" },
      { title: "报名后再次提醒", detail: "在活动前统一发送集合地点和注意事项。" },
    ],
    risks: [
      { problem: "活动介绍太抽象", response: "说明现场会做什么、预计多长时间。" },
      { problem: "报名字段过多", response: "破冰活动优先保持低门槛和快速填写。" },
      { problem: "临时缺席影响安排", response: "给出取消或变更的联系渠道。" },
    ],
    faqs: [
      { question: "破冰活动报名需要收集很多信息吗？", answer: "不需要。通常确认身份、是否参加和场次即可。" },
      { question: "可以限制报名人数吗？", answer: "具体名额设置以小程序当前功能为准，页面应提前写明人数安排。" },
      { question: "怎样提高新生报名意愿？", answer: "直接说明活动内容、时间成本和能获得什么体验，避免空泛宣传。" },
      { question: "活动临时调整怎么办？", answer: "使用统一官方渠道更新，并在报名页或群公告中标注变更。" },
    ],
    noticeTemplate:
      "【新生破冰活动报名】本次活动用于帮助同学快速认识彼此。请查看时间、地点和活动说明后完成报名，如临时无法参加请及时联系负责人。",
    related: ["class-contact-collection", "club-recruitment", "freshman-registration"],
  },
];

export const campusPageMap = Object.fromEntries(
  campusPages.map((page) => [page.slug, page]),
) as Record<string, CampusPage>;

