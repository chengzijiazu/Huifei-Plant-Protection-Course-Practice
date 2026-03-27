const fs = require("fs");
const path = require("path");

const questionsPath = path.join(process.cwd(), "questions.json");
const outputPath = path.join(process.cwd(), "answer-key.json");

const data = JSON.parse(fs.readFileSync(questionsPath, "utf8"));

const source = {
  djiManual: {
    title: "DJI AGRAS T40/T20P 用户手册 v1.8",
    url: "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf",
  },
  djiSafety: {
    title: "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
    url: "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf",
  },
  djiBattery: {
    title: "T40/T20P 智能飞行电池使用说明 v1.0",
    url: "https://dl.djicdn.com/downloads/t40_t20p/20220316/T40T20P%E6%99%BA%E8%83%BD%E9%A3%9E%E8%A1%8C%E7%94%B5%E6%B1%A0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8Ev1.0.pdf",
  },
  djiGeneratorRT: {
    title: "D12000iE 全能变频充电站（RT）使用说明",
    url: "https://dl.djicdn.com/downloads/t40_t20p/20220316/D12000iE%E5%85%A8%E8%83%BD%E5%8F%98%E9%A2%91%E5%85%85%E7%94%B5%E7%AB%99%EF%BC%88RT%EF%BC%89%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E_%E7%AE%80%E4%B8%AD.pdf",
  },
  djiGeneratorZS: {
    title: "D12000iE 全能变频充电站（ZS）使用说明",
    url: "https://dl.djicdn.com/downloads/t40_t20p/20220316/D12000iE%E5%85%A8%E8%83%BD%E5%8F%98%E9%A2%91%E5%85%85%E7%94%B5%E7%AB%99%EF%BC%88ZS%EF%BC%89%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E_%E7%AE%80%E4%B8%AD.pdf",
  },
  djiT25: {
    title: "DJI AGRAS T25 产品页",
    url: "https://ag.dji.com/t25",
  },
  djiNoFly: {
    title: "DJI 大疆创新更新多边形禁飞区策略",
    url: "https://www.dji.com/cn/newsroom/news/new-airport-noflyzone",
  },
  uastcModes: {
    title: "慧飞植保学堂第二期 | 作业模式运用技巧",
    url: "https://m.uastc.com/repository_zhibao/show/136.html",
  },
  uastcSafety: {
    title: "如何提升植保作业安全",
    url: "https://m.uastc.com/repository_zhibao/show/176.html",
  },
  uastcLegal: {
    title: "植保无人机合法飞行",
    url: "https://m.uastc.com/utc_industry/show/448.html",
  },
  caacPilot: {
    title: "民用无人机驾驶员管理规定 PDF",
    url: "https://www.caac.gov.cn/XXGK/XXGK/GFXWJ/201705/P020170527593445127625.pdf",
  },
  caacAlcohol: {
    title: "民用航空器驾驶员和地面教员合格审定规则（涉及酒精或药物的违禁行为）",
    url: "https://www.caac.gov.cn/PHONE/GLJ_PHONE/XNGLJ/XN_XXGK/XNTYHK/201604/P020160428377236626469.pdf",
  },
  govUas: {
    title: "无人驾驶航空器飞行管理暂行条例",
    url: "https://www.gov.cn/zhengce/content/202306/content_6888799.htm",
  },
  govUasExplain: {
    title: "《无人驾驶航空器飞行管理暂行条例》解读",
    url: "https://ga.sz.gov.cn/gkmlpt/content/10/10948/mpost_10948384.html",
  },
  govPoison: {
    title: "有机磷农药中毒",
    url: "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html",
  },
  nhcHeat: {
    title: "《新型冠状病毒肺炎疫情防控人员防暑降温工作指南》解读",
    url: "https://www.nhc.gov.cn/zyjks/c100153/202205/6ad2a3f19ae04d2584072cf823924732.shtml",
  },
};

function refs(...keys) {
  return keys.map((key) => source[key]);
}

function note(explanation, ...referenceKeys) {
  return {
    correctOptionKey: "",
    explanation,
    references: refs(...referenceKeys),
  };
}

function assign(question) {
  const p = question.prompt;

  if (question.number === 4) {
    return note(
      "这道题涉及的是经营主体合规而不是单次飞行操纵。慧飞 2020 年的法规梳理提到，2018 年 6 月 1 日起经营性活动曾对应“经营许可证”框架；而当前正式施行的是 2023 年 6 月 28 日发布、2024 年 1 月 1 日施行的《无人驾驶航空器飞行管理暂行条例》，学习时要把旧版“经营许可证”表述和现行“运营合格证/实名登记/飞行活动申请”框架区分开。",
      "uastcLegal",
      "govUas"
    );
  }

  if (question.number === 17) {
    return note(
      "这类题考的是航空安全领域长期沿用的保守底线，而不是厂商习惯。民航规则对驾驶员的通用要求一直强调“饮用含酒精饮料后 8 小时内不得履职”，DJI 的安全操作指引也明确要求飞行时不得处于酒精或药物影响之下。",
      "caacAlcohol",
      "djiSafety"
    );
  }

  if (question.number === 57) {
    return note(
      "如果题干明确写的是《民用无人机驾驶员管理规定》，那就应按该文件本身的分类表来判断。民航局这份规定在分类表中单列了“Ⅴ 植保类无人机”，所以这类题本质上是法规记忆题，不是按重量区间反推。",
      "caacPilot",
      "uastcLegal"
    );
  }

  if (question.number === 92) {
    return note(
      "这题的关键词是“征求意见稿”。需要注意，题库里引用的是旧版征求意见表述，而当前正式生效的是国务院、中央军委于 2023 年 6 月 28 日发布、2024 年 1 月 1 日施行的《无人驾驶航空器飞行管理暂行条例》；复习时要把旧草案和现行正式法规分开。",
      "govUas",
      "govUasExplain"
    );
  }

  if (/实名登记/.test(p)) {
    return note(
      "实名登记题要抓“谁要登记、在哪登记、信息变化后要不要变更”三件事。慧飞对民航要求的梳理写得很清楚：250 克以上无人机要在实名登记系统登记，并在信息变化、遗失、报废时及时变更或注销。",
      "uastcLegal",
      "govUas"
    );
  }

  if (/含酒精|酒精/.test(p)) {
    return note(
      "酒精与药物影响题属于飞行安全底线题。民航规则强调饮酒后 8 小时内、酒精作用下或受药物影响损及工作能力时不得履职；DJI 也要求飞行时不得处于酒精或药物影响之下。",
      "caacAlcohol",
      "djiSafety"
    );
  }

  if (/经营许可证|经营性飞行|运营合格证/.test(p)) {
    return note(
      "这里考的是经营合规和飞行审批的区分。旧版行业管理中，经营性无人机活动需要经营许可证；现行法规则把运营合格证、实名登记、适飞空域和飞行活动申请等要求拆分管理，不能把“能飞”与“能经营”混为一体。",
      "uastcLegal",
      "govUas"
    );
  }

  if (/禁飞区|机场周边|北京及各地机场|军事相关设施|适飞区域|正常飞行|条例/.test(p)) {
    return note(
      "空域题不要只记厂商限飞圈，而要同时看法律和厂商 geofencing。现行《无人驾驶航空器飞行管理暂行条例》对适飞空域、常规农用作业和需申请飞行的情形作了正式规定；慧飞对植保相关禁限飞区域也有汇总，DJI 机场限飞策略则是基于航空安全的产品级限制，但不替代地方临时管制和正式法规。",
      "govUas",
      "uastcLegal",
      "djiNoFly"
    );
  }

  if (/返航/.test(p)) {
    return note(
      "返航题重点看三个动作：如何触发、返航中还能否人工干预、以及返航高度是否提前设置。DJI 手册写明长按返航键可启动智能返航、短按一次可取消，返航过程中仍可通过遥控器控制高度与速度；同时若视觉或雷达工作条件不满足，返航并不等于一定会自动绕障。",
      "djiManual",
      "djiSafety"
    );
  }

  if (/RTK|卫星定位/.test(p)) {
    return note(
      "RTK 题最容易把三件事混在一起：网络 RTK/移动站提供厘米级定位，机载双天线负责测向定向，而遥控器外接 RTK 模块主要用于更精准地打点规划。DJI 手册明确区分了这几种用途，所以判断时要先分清题干讨论的是“飞行器定位/定向”还是“遥控器打点”。",
      "djiManual",
      "djiT25"
    );
  }

  if (/摇杆模式|摇杆向前|左侧摇杆|右边摇杆/.test(p)) {
    return note(
      "摇杆题先确定模式，再映射到俯仰、横滚、偏航和油门四个通道。DJI RC Plus 支持美国手、日本手和中国手，用户手册以美国手（Mode 2）为例：右杆前后控制前后飞行，左杆上下控制升降，左杆左右控制偏航。",
      "djiManual",
      "uastcSafety"
    );
  }

  if (/遥控器发出“滴滴滴”报警音|遥控器开机按钮|对频/.test(p)) {
    return note(
      "遥控器题优先看官方状态说明，不要靠经验猜。DJI 手册列出了开机方法、对频流程和提示音含义，例如低电量、摇杆不在中位、摇杆校准异常都会触发不同告警；出厂时遥控器与飞行器一般已对频，更换遥控器时才需要重新对频。",
      "djiManual"
    );
  }

  if (/AB点作业模式与航线规划作业模式/.test(p)) {
    return note(
      "慧飞把这两类模式的差别讲得很直接：AB 点模式简单、高效，但更适合规则田块；航线规划模式适应绝大多数地形、飞手强度更低，但作业前要完整测量并规划，所以准备时间更长。做题时先比较“适用地块”和“准备成本”这两个维度。",
      "uastcModes",
      "djiManual"
    );
  }

  if (/AB点作业模式/.test(p)) {
    return note(
      "AB 点模式的关键词是“规则田块、快速生成航线、飞手强度低”。慧飞指出，AB 点更适合长方形或正方形地块，航线要和田埂平行；而对于不规则地块，需要切割后与手动作业配合使用。",
      "uastcModes",
      "djiManual"
    );
  }

  if (/航线规划作业模式|航线作业|规划地块|主界面|作业参数|作业方式/.test(p)) {
    return note(
      "这一类题的核心是“自动规划能力”和“作业前准备”。DJI 手册写到，航线模式可自动执行任务、实时调节喷洒用量、飞行速度、返航高度等参数；慧飞则强调航线规划适应复杂地形、强度更低，但需要提前测量、标定并规避障碍物。",
      "djiManual",
      "uastcModes"
    );
  }

  if (/升力/.test(p)) {
    return note(
      "多旋翼最终产生升力的部件仍然是螺旋桨/桨叶，其他部件负责供能、控制或支撑。做这种题时，先区分“直接产生气动力”的部件和“提供能源、控制姿态、承力支撑”的部件。",
      "djiManual"
    );
  }

  if (/螺旋桨|桨叶/.test(p)) {
    return note(
      "桨叶题属于高风险安全题。DJI 要求每次飞行前检查桨叶是否变形、裂纹、破损、是否有异物以及安装是否牢固；变形或破损要及时更换，调参和部分检修前还要求先拆桨，避免误转造成伤害。",
      "djiManual",
      "djiSafety"
    );
  }

  if (/电机维护|动力系统维护|动力系统|电机与螺旋桨|电机/.test(p)) {
    return note(
      "动力系统的判断标准是“能否安全稳定输出”，而不是“还能不能勉强转”。官方飞前清单要求电机清洁无损、无异物卡滞、桨叶安装正确；出现过载、堵转、过温、异常震动或明显损伤时，都应优先排查并停止继续带病作业。",
      "djiManual",
      "djiSafety"
    );
  }

  if (/部件描述|各项部件|异常状态|农业无人机部件/.test(p)) {
    return note(
      "部件类题最好按照飞前检查清单来做。DJI 官方要求螺旋桨无破损且安装牢固，电机清洁无损，视觉系统清洁完好，喷洒系统无堵塞；凡是裂纹、松动、异物、腐蚀或明显变形，都应按异常状态处理。",
      "djiManual",
      "djiSafety"
    );
  }

  if (/雷达/.test(p)) {
    return note(
      "T 系列的雷达并不是“万能传感器”，它主要服务于定高、地形跟随、障碍物感知和辅助平稳降落。DJI 手册明确写到，双目视觉与有源相控阵雷达共同组成空间感知系统，用于避障和仿地飞行；凡是与喷洒流量、实名登记这类无关概念混在一起的表述，都要警惕。",
      "djiManual",
      "djiT25"
    );
  }

  if (/智能飞行电池|电池存储|电池维护|电池使用|T系列智能飞行电池/.test(p)) {
    return note(
      "电池题的高频规则有三条：充电用官方设备、存放保持干燥并避免暴晒/过放、长期存放要定期维护。DJI 电池说明明确写到，超过 7 天会自动放电到约 60% 便于存储，长期存放建议保持在 40%-60%，并且每隔约 3 个月做一次充放电以保持活性。",
      "djiBattery",
      "djiManual"
    );
  }

  if (/燃油充电站|充电站/.test(p)) {
    return note(
      "充电站题优先抓“通风、加油、机油、长期存放”四个关键词。D12000iE 说明书要求在开阔通风环境使用，严禁室内或密闭空间、潮湿环境和运行中加油；首次使用前要先加 SJ 10W-40 机油，长期存放还要按说明排空燃油并做保养。",
      "djiGeneratorRT",
      "djiGeneratorZS"
    );
  }

  if (/喷洒系统|喷洒作业|喷头|药液|配药|加药箱|流量计/.test(p)) {
    return note(
      "喷洒题先记三条：配药后过滤再入箱、首次喷洒前校准流量计、作业后及时清洁系统。DJI 手册还特别提醒尽量避免粉剂类农药，配药使用清水并关注药液浓度、喷洒流量、风向风速、温湿度等条件，这些都直接影响喷效和药害风险。",
      "djiManual",
      "djiSafety",
      "govPoison"
    );
  }

  if (/播撒系统作业后维护|播撒作业|播撒系统|播撒/.test(p)) {
    return note(
      "播撒题要把“支持播撒”与“什么都能随便撒”区分开。DJI AGRAS 系列支持播撒系统并可用于种子、肥料等物料，但具体要看设备配置、物料粒径和校准；作业后应及时清理残留物料、检查传动和甩盘状态，避免残留导致腐蚀、卡滞和下次作业误差。",
      "djiT25",
      "djiManual"
    );
  }

  if (/飞行前检查|起飞前/.test(p)) {
    return note(
      "飞前检查题本质上是在比较不同隐患对可控性的影响。DJI 官方清单要求检查电池电量、遥控链路、螺旋桨与电机、喷洒系统、视觉系统、GNSS/RTK 状态等；凡是会直接影响起飞、悬停、返航或喷洒系统安全的项目，都不能轻视。",
      "djiManual",
      "djiSafety"
    );
  }

  if (/伤人事故|伤人|围观群众|人群|站在什么位置|位置比较合适|起飞时有围观群众/.test(p)) {
    return note(
      "人身伤害题要抓“清空人群、保持距离、选开阔起降点、不要在机头前方操作”几个原则。慧飞安全文章要求与植保无人机保持 5 米以上安全距离、起降点选择空旷少人的地方、作业前清空区域；DJI 手册也要求面朝机尾操作并远离旋转桨叶与人群。",
      "uastcSafety",
      "djiManual"
    );
  }

  if (/中毒|防护|配戴|佩戴|防护眼镜|口罩|转运|内循环/.test(p)) {
    return note(
      "农药安全题优先看“人要在上风向、防护装备要齐、沾染后及时清洗、运输要人货分离”。DJI 安全指引明确要求用药时人员处于上风向并佩戴防护用具；慧飞还特别强调植保车辆应优先人货分离，未清洗设备放入同车厢并开启内循环会放大暴露风险。",
      "djiSafety",
      "uastcSafety",
      "govPoison"
    );
  }

  if (/中暑/.test(p)) {
    return note(
      "中暑处置要点是“迅速脱离高温环境、降温、补液、重症尽快送医”。国家卫生健康委关于高温作业的解读强调要识别先兆与热射病等严重情形，处理上优先转移到阴凉通风处并进行降温，不应继续暴晒或延误就医。",
      "nhcHeat"
    );
  }

  if (/农药中毒/.test(p)) {
    return note(
      "农药中毒急救题不要只记一个动作，而要成套记忆：迅速脱离现场到空气新鲜处、处理皮肤或眼部污染、保持呼吸道通畅、尽快送医并携带农药信息。政府应急科普也特别提醒，意识不清者不能机械套用催吐这类做法。",
      "govPoison"
    );
  }

  if (/为什么要远离军事|军事相关设施|北京及各地机场/.test(p)) {
    return note(
      "这类题的核心不是“地磁异常”之类技术枝节，而是法律与公共安全。法律法规和 DJI 限飞策略都把机场、军事设施、边境和重要敏感区域视为重点限制区，其目的在于保护航空安全、国防安全和关键基础设施安全。",
      "uastcLegal",
      "djiNoFly",
      "djiSafety"
    );
  }

  if (/禁止行为|安全操作|安全规范|以下行为当中|哪一项是安全的|哪一项符合无人机安全操作|植保作业时/.test(p)) {
    return note(
      "行为判断题尽量回到官方安全底线：远离人群和障碍物、保持视距内控制、不要在道路和广场起降、不要飞越人群上空、不要在酒精或疲劳状态下作业。凡是违反这些底线的做法，即使短时看起来“能完成任务”，也不属于合规安全操作。",
      "djiSafety",
      "uastcSafety",
      "govUas"
    );
  }

  if (/适飞区域|正确的用途|正常飞行|作业区域/.test(p)) {
    return note(
      "农业无人机的正确应用场景是农田、果园等农业作业环境，而不是广场、道路、人群密集区或敏感设施附近。现行条例对常规农用无人驾驶航空器作业飞行给了专门安排，但前提仍然是适飞空域、清空人员并遵守禁限飞要求。",
      "govUas",
      "uastcLegal",
      "djiSafety"
    );
  }

  if (/遥控器.*先开启|先关闭飞行器电源再关闭遥控器|开机操作流程/.test(p)) {
    return note(
      "电源顺序题要记住“先遥控器、后飞行器；先飞行器、后遥控器”。DJI 手册明确说明这样做是为了避免遥控信号丢失导致飞行器误触发返航或进入不必要的保护逻辑；停机时也要先等电机停止，再按顺序断电。",
      "djiManual",
      "djiSafety"
    );
  }

  if (/农业无人机存储/.test(p)) {
    return note(
      "机体存储题要同时看飞行器本体和残余药液。DJI 手册指出，飞行器适合存放于 -20℃ 至 40℃ 的环境中，而且作业箱、流量计、液泵和软管中不应残留液体；电池则要额外满足干燥、避潮和防过放要求。",
      "djiManual",
      "djiBattery"
    );
  }

  if (/农业无人机描述错误|农业无人机.*说法错误|农业无人机.*描述错误/.test(p)) {
    return note(
      "概念题不要把“效率高、自动化程度高”理解成“任何场景都能脱离人操作”。DJI 农业无人机确实具备自动规划、喷洒和播撒能力，但仍要求飞手保持监控、预留返航和绕障高度、在异常情况下人工接管，并在适合的农业场景中使用。",
      "djiManual",
      "djiT25",
      "govUas"
    );
  }

  if (/药液调配/.test(p)) {
    return note(
      "药液调配题的稳定原则是“合规药剂、清水配制、充分过滤、做好个人防护”。DJI 明确提醒尽量避免粉剂类农药，配药后应过滤再加入作业箱；同时风向、浓度、温度和喷洒流量都会影响药效与药害风险。",
      "djiManual",
      "djiSafety"
    );
  }

  if (/配药时/.test(p)) {
    return note(
      "配药操作要同时考虑系统可靠性和人员暴露。官方建议使用清水配药并过滤后入箱，操作人员佩戴防护装备、避免直接用手接触药液，作业后及时清洁皮肤和器具。",
      "djiManual",
      "djiSafety",
      "govPoison"
    );
  }

  if (/最终产生升力|部件是/.test(p)) {
    return note(
      "这类题本质是飞行原理常识题。多旋翼的升力来自螺旋桨改变空气流动形成的气动力，电池、飞控和机臂都很重要，但不属于“最终产生升力”的部件。",
      "djiManual"
    );
  }

  if (/作业过程中，下列做法正确的是|农业无人机作业过程中，以下做法正确的是/.test(p)) {
    return note(
      "作业过程判断题，优先对照官方安全清单：人员上风向、设备与人保持足够安全距离、严禁飞越围观人群和高压线、异常时先停机再接近设备。只要某个选项违背了这些底线，即使看起来“方便”，也不应视为规范做法。",
      "djiSafety",
      "uastcSafety"
    );
  }

  return note(
    "这题建议回到两套原始资料来复核：一套是 DJI 官方用户手册与安全操作指引，另一套是现行法规或慧飞对法规/作业模式的整理。做题时优先判断题干讨论的是设备能力、操作流程还是法规边界，避免把旧版培训说法、当前法规和厂商功能限制混在一起。",
    "djiManual",
    "govUas",
    "uastcLegal"
  );
}

const output = {
  title: data.title,
  generatedAt: new Date().toISOString(),
  notes: [
    "本文件仅补充知识点解析与权威出处，不写入标准答案键。",
    "如后续拿到官方答案，可在 correctOptionKey 中补录并重新运行 extract_wjx.js。",
  ],
  questions: data.questions.map((question) => ({
    questionId: question.questionId,
    number: question.number,
    prompt: question.prompt,
    ...assign(question),
  })),
};

fs.writeFileSync(outputPath, JSON.stringify(output, null, 2), "utf8");
console.log(`Wrote ${output.questions.length} explanation entries to answer-key.json`);
