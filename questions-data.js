window.QUIZ_DATA = {
  "title": "慧飞植保课程模拟试卷-23年",
  "sourceUrl": "https://ks.wjx.top/vm/YhxLmZB.aspx",
  "generatedAt": "2026-03-27T13:05:35.389Z",
  "questionCount": 100,
  "notes": [
    "题目与选项来自公开问卷页面源码提取。",
    "如存在 answer-key.json，将自动合并 correctOptionKey、explanation 与 references 字段。"
  ],
  "questions": [
    {
      "number": 1,
      "topicId": 67,
      "questionId": "q2",
      "type": "single-choice",
      "prompt": "关于农业无人机存储，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q2_4",
          "text": "避免存储在潮湿的环境下"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q2_3",
          "text": "应存放室外，温度范围-10-35℃"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q2_2",
          "text": "存储环境无虫害、鼠害，无化肥、农药等"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q2_1",
          "text": "应存放在通风、干燥及避免阳光直射的室内"
        }
      ],
      "correctOptionKey": null,
      "explanation": "机体存储题要同时看飞行器本体和残余药液。DJI 手册指出，飞行器适合存放于 -20℃ 至 40℃ 的环境中，而且作业箱、流量计、液泵和软管中不应残留液体；电池则要额外满足干燥、避潮和防过放要求。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "T40/T20P 智能飞行电池使用说明 v1.0",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/T40T20P%E6%99%BA%E8%83%BD%E9%A3%9E%E8%A1%8C%E7%94%B5%E6%B1%A0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8Ev1.0.pdf"
        }
      ]
    },
    {
      "number": 2,
      "topicId": 45,
      "questionId": "q3",
      "type": "single-choice",
      "prompt": "关于返航描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q3_2",
          "text": "返航高度可以设置为3-30米，建议在平整无障碍物地带选择5米左右返航高度"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q3_4",
          "text": "起降地点若存在安全风险，不建议开启自动返航"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q3_1",
          "text": "返航降落过程中，可切换飞行模式按钮取消返航"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q3_3",
          "text": "农业无人机自动返航，将不可取消返航动作"
        }
      ],
      "correctOptionKey": null,
      "explanation": "返航题重点看三个动作：如何触发、返航中还能否人工干预、以及返航高度是否提前设置。DJI 手册写明长按返航键可启动智能返航、短按一次可取消，返航过程中仍可通过遥控器控制高度与速度；同时若视觉或雷达工作条件不满足，返航并不等于一定会自动绕障。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 3,
      "topicId": 16,
      "questionId": "q4",
      "type": "single-choice",
      "prompt": "农业无人机最终产生升力的部件是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q4_1",
          "text": "电池"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q4_3",
          "text": "电调"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q4_2",
          "text": "螺旋桨"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q4_4",
          "text": "电机"
        }
      ],
      "correctOptionKey": null,
      "explanation": "多旋翼最终产生升力的部件仍然是螺旋桨/桨叶，其他部件负责供能、控制或支撑。做这种题时，先区分“直接产生气动力”的部件和“提供能源、控制姿态、承力支撑”的部件。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 4,
      "topicId": 93,
      "questionId": "q5",
      "type": "single-choice",
      "prompt": "以下需要取得经营许可证的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q5_4",
          "text": "操作小型玩具飞机"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q5_3",
          "text": "操作250克以下无人机进行娱乐"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q5_1",
          "text": "个人操作航拍机拍风景"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q5_2",
          "text": "植保公司对农户农田进行喷洒作业"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这道题涉及的是经营主体合规而不是单次飞行操纵。慧飞 2020 年的法规梳理提到，2018 年 6 月 1 日起经营性活动曾对应“经营许可证”框架；而当前正式施行的是 2023 年 6 月 28 日发布、2024 年 1 月 1 日施行的《无人驾驶航空器飞行管理暂行条例》，学习时要把旧版“经营许可证”表述和现行“运营合格证/实名登记/飞行活动申请”框架区分开。",
      "references": [
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 5,
      "topicId": 30,
      "questionId": "q6",
      "type": "single-choice",
      "prompt": "美国手摇杆模式，右边摇杆向前打时，无人机将会（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q6_2",
          "text": "前进"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q6_4",
          "text": "逆时针偏航"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q6_3",
          "text": "顺时针偏航"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q6_1",
          "text": "后退"
        }
      ],
      "correctOptionKey": null,
      "explanation": "摇杆题先确定模式，再映射到俯仰、横滚、偏航和油门四个通道。DJI RC Plus 支持美国手、日本手和中国手，用户手册以美国手（Mode 2）为例：右杆前后控制前后飞行，左杆上下控制升降，左杆左右控制偏航。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        }
      ]
    },
    {
      "number": 6,
      "topicId": 43,
      "questionId": "q7",
      "type": "single-choice",
      "prompt": "T系列农业无人机规划地块描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q7_1",
          "text": "高清地图十字准星打点，厘米级定位精度"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q7_3",
          "text": "飞行规划，需在遥控器上安装RTK高精度定位模块"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q7_2",
          "text": "遥控器RTK规划，需在遥控器上安装RTK高精度定位模块"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q7_4",
          "text": "飞行规划，工作强度低，对操作人员有较高要求"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这一类题的核心是“自动规划能力”和“作业前准备”。DJI 手册写到，航线模式可自动执行任务、实时调节喷洒用量、飞行速度、返航高度等参数；慧飞则强调航线规划适应复杂地形、强度更低，但需要提前测量、标定并规避障碍物。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "慧飞植保学堂第二期 | 作业模式运用技巧",
          "url": "https://m.uastc.com/repository_zhibao/show/136.html"
        }
      ]
    },
    {
      "number": 7,
      "topicId": 15,
      "questionId": "q8",
      "type": "single-choice",
      "prompt": "关于农业无人机部件描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q8_1",
          "text": "雷达负责探测高度、仿地及避障功能"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q8_2",
          "text": "照明灯是夜间照明设备"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q8_3",
          "text": "摄像头负责观察飞行环境以及飞行打点使用"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q8_4",
          "text": "RTK双天线负责定高及避障"
        }
      ],
      "correctOptionKey": null,
      "explanation": "部件类题最好按照飞前检查清单来做。DJI 官方要求螺旋桨无破损且安装牢固，电机清洁无损，视觉系统清洁完好，喷洒系统无堵塞；凡是裂纹、松动、异物、腐蚀或明显变形，都应按异常状态处理。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 8,
      "topicId": 81,
      "questionId": "q9",
      "type": "single-choice",
      "prompt": "关于螺旋桨的问题及其处理方法，错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q9_2",
          "text": "出现水平方向的晃动，需更换垫片"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q9_3",
          "text": "无法夹紧出现垂直方向的晃动，应及时锁紧螺丝或更换螺旋桨"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q9_4",
          "text": "螺旋桨表面存在异物，无须处理"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q9_1",
          "text": "破损或断裂，应成对及时更换"
        }
      ],
      "correctOptionKey": null,
      "explanation": "桨叶题属于高风险安全题。DJI 要求每次飞行前检查桨叶是否变形、裂纹、破损、是否有异物以及安装是否牢固；变形或破损要及时更换，调参和部分检修前还要求先拆桨，避免误转造成伤害。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 9,
      "topicId": 22,
      "questionId": "q10",
      "type": "single-choice",
      "prompt": "飞行前检查，哪一项对飞行安全影响较小()",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q10_2",
          "text": "飞行器周围有薄膜、化肥袋等杂物"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q10_3",
          "text": "遥控器表面是否有污渍"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q10_1",
          "text": "围观人员与飞行器距离较近"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q10_4",
          "text": "套筒未旋紧或卡扣未卡紧"
        }
      ],
      "correctOptionKey": null,
      "explanation": "飞前检查题本质上是在比较不同隐患对可控性的影响。DJI 官方清单要求检查电池电量、遥控链路、螺旋桨与电机、喷洒系统、视觉系统、GNSS/RTK 状态等；凡是会直接影响起飞、悬停、返航或喷洒系统安全的项目，都不能轻视。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 10,
      "topicId": 40,
      "questionId": "q11",
      "type": "single-choice",
      "prompt": "关于AB点作业模式与航线规划作业模式，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q11_4",
          "text": "航线规划模式不适用三角形地块"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q11_2",
          "text": "航线规划模式适应地块类型较多"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q11_1",
          "text": "AB点作业迅速，飞手劳动强度较低，喷洒均匀"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q11_3",
          "text": "AB点模式，无需提前规划地块"
        }
      ],
      "correctOptionKey": null,
      "explanation": "慧飞把这两类模式的差别讲得很直接：AB 点模式简单、高效，但更适合规则田块；航线规划模式适应绝大多数地形、飞手强度更低，但作业前要完整测量并规划，所以准备时间更长。做题时先比较“适用地块”和“准备成本”这两个维度。",
      "references": [
        {
          "title": "慧飞植保学堂第二期 | 作业模式运用技巧",
          "url": "https://m.uastc.com/repository_zhibao/show/136.html"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 11,
      "topicId": 41,
      "questionId": "q12",
      "type": "single-choice",
      "prompt": "关于AB点作业模式，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q12_4",
          "text": "飞手须全程操作遥控器，以完成作业"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q12_3",
          "text": "B点形成的直线必须与作业区域边缘平行"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q12_2",
          "text": "飞手工作强度低"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q12_1",
          "text": "需要手动飞行首条航线并设置B点"
        }
      ],
      "correctOptionKey": null,
      "explanation": "AB 点模式的关键词是“规则田块、快速生成航线、飞手强度低”。慧飞指出，AB 点更适合长方形或正方形地块，航线要和田埂平行；而对于不规则地块，需要切割后与手动作业配合使用。",
      "references": [
        {
          "title": "慧飞植保学堂第二期 | 作业模式运用技巧",
          "url": "https://m.uastc.com/repository_zhibao/show/136.html"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 12,
      "topicId": 28,
      "questionId": "q13",
      "type": "single-choice",
      "prompt": "关于作业参数，说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q13_3",
          "text": "作业常用飞行速度一般在3-6米/秒左右"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q13_1",
          "text": "喷洒亩用量是指每亩施药水量"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q13_4",
          "text": "行距设置应充分考虑到机型的设计喷幅"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q13_2",
          "text": "作业高度是指雷达至地面的距离"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这一类题的核心是“自动规划能力”和“作业前准备”。DJI 手册写到，航线模式可自动执行任务、实时调节喷洒用量、飞行速度、返航高度等参数；慧飞则强调航线规划适应复杂地形、强度更低，但需要提前测量、标定并规避障碍物。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "慧飞植保学堂第二期 | 作业模式运用技巧",
          "url": "https://m.uastc.com/repository_zhibao/show/136.html"
        }
      ]
    },
    {
      "number": 13,
      "topicId": 68,
      "questionId": "q14",
      "type": "single-choice",
      "prompt": "智能飞行电池注意事项，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q14_2",
          "text": "外形严重变形不能使用，更不能放在车辆内运输"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q14_1",
          "text": "可放在暴晒下的封闭车厢内"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q14_4",
          "text": "严重变形及早处理，避免与其他电池存放在一起"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q14_3",
          "text": "运输时，放置箱内有序存放"
        }
      ],
      "correctOptionKey": null,
      "explanation": "电池题的高频规则有三条：充电用官方设备、存放保持干燥并避免暴晒/过放、长期存放要定期维护。DJI 电池说明明确写到，超过 7 天会自动放电到约 60% 便于存储，长期存放建议保持在 40%-60%，并且每隔约 3 个月做一次充放电以保持活性。",
      "references": [
        {
          "title": "T40/T20P 智能飞行电池使用说明 v1.0",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/T40T20P%E6%99%BA%E8%83%BD%E9%A3%9E%E8%A1%8C%E7%94%B5%E6%B1%A0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8Ev1.0.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 14,
      "topicId": 75,
      "questionId": "q15",
      "type": "single-choice",
      "prompt": "关于喷洒系统的日常维护工作，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q15_1",
          "text": "作业完毕后可装入清水重复喷洒2-3次"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q15_4",
          "text": "离心喷头质量较好无需清洗"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q15_2",
          "text": "应及时拆下过滤网清洗保障畅通"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q15_3",
          "text": "药箱应及时清洗农药残留"
        }
      ],
      "correctOptionKey": null,
      "explanation": "喷洒题先记三条：配药后过滤再入箱、首次喷洒前校准流量计、作业后及时清洁系统。DJI 手册还特别提醒尽量避免粉剂类农药，配药使用清水并关注药液浓度、喷洒流量、风向风速、温湿度等条件，这些都直接影响喷效和药害风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 15,
      "topicId": 7,
      "questionId": "q16",
      "type": "single-choice",
      "prompt": "关于T系列农业无人机，下列说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q16_4",
          "text": "CCW桨叶和CW桨叶可以替换使用"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q16_3",
          "text": "动力系统由电池、电子调速器、无刷电机、桨叶组成"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q16_1",
          "text": "航电板集中各种传感器"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q16_2",
          "text": "喷洒系统则由药箱、水泵、滤网、水管、喷头等共同构成"
        }
      ],
      "correctOptionKey": null,
      "explanation": "概念题不要把“效率高、自动化程度高”理解成“任何场景都能脱离人操作”。DJI 农业无人机确实具备自动规划、喷洒和播撒能力，但仍要求飞手保持监控、预留返航和绕障高度、在异常情况下人工接管，并在适合的农业场景中使用。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 16,
      "topicId": 39,
      "questionId": "q17",
      "type": "single-choice",
      "prompt": "下列关于作业方式描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q17_4",
          "text": "果树模式，主要在果树区域使用"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q17_3",
          "text": "航线模式，需要提前规划地块，大部分地块都可使用"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q17_1",
          "text": "手动作业适合小型不规则地块"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q17_2",
          "text": "AB点作业，需要前期圈地，不规则地块也适用"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这一类题的核心是“自动规划能力”和“作业前准备”。DJI 手册写到，航线模式可自动执行任务、实时调节喷洒用量、飞行速度、返航高度等参数；慧飞则强调航线规划适应复杂地形、强度更低，但需要提前测量、标定并规避障碍物。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "慧飞植保学堂第二期 | 作业模式运用技巧",
          "url": "https://m.uastc.com/repository_zhibao/show/136.html"
        }
      ]
    },
    {
      "number": 17,
      "topicId": 91,
      "questionId": "q18",
      "type": "single-choice",
      "prompt": "民用无人机驾驶员在饮用任何含酒精的液体之后的（）小时之内或处于酒精作用下或者受到任何药物影响及其工作能力对飞行安全造成影响的情况下，不得驾驶无人机",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q18_4",
          "text": "8"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q18_1",
          "text": "24"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q18_2",
          "text": "15"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q18_3",
          "text": "12"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这类题考的是航空安全领域长期沿用的保守底线，而不是厂商习惯。民航规则对驾驶员的通用要求一直强调“饮用含酒精饮料后 8 小时内不得履职”，DJI 的安全操作指引也明确要求飞行时不得处于酒精或药物影响之下。",
      "references": [
        {
          "title": "民用航空器驾驶员和地面教员合格审定规则（涉及酒精或药物的违禁行为）",
          "url": "https://www.caac.gov.cn/PHONE/GLJ_PHONE/XNGLJ/XN_XXGK/XNTYHK/201604/P020160428377236626469.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 18,
      "topicId": 12,
      "questionId": "q19",
      "type": "single-choice",
      "prompt": "关于RTK定位下面说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q19_1",
          "text": "RTK定位比卫星定位更精准"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q19_4",
          "text": "遥控器需要插入RTK高精度定位模块才能实现厘米级规划地块"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q19_3",
          "text": "RTK定位，主要有网络RTK和移动RTK基站两种"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q19_2",
          "text": "网络RTK在无网络情况也能实现厘米级定位"
        }
      ],
      "correctOptionKey": null,
      "explanation": "RTK 题最容易把三件事混在一起：网络 RTK/移动站提供厘米级定位，机载双天线负责测向定向，而遥控器外接 RTK 模块主要用于更精准地打点规划。DJI 手册明确区分了这几种用途，所以判断时要先分清题干讨论的是“飞行器定位/定向”还是“遥控器打点”。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        }
      ]
    },
    {
      "number": 19,
      "topicId": 61,
      "questionId": "q20",
      "type": "single-choice",
      "prompt": "关于农业无人机桨叶相关操作，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q20_2",
          "text": "要先将桨叶展开后再解锁起飞"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q20_4",
          "text": "定期检查桨叶状态"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q20_3",
          "text": "当发现桨叶破损，应及时进行更换"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q20_1",
          "text": "所有桨叶都相同，所以不用区分"
        }
      ],
      "correctOptionKey": null,
      "explanation": "桨叶题属于高风险安全题。DJI 要求每次飞行前检查桨叶是否变形、裂纹、破损、是否有异物以及安装是否牢固；变形或破损要及时更换，调参和部分检修前还要求先拆桨，避免误转造成伤害。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 20,
      "topicId": 100,
      "questionId": "q21",
      "type": "single-choice",
      "prompt": "下面哪一项是农业无人机正确的用途（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q21_1",
          "text": "给小麦打杀虫剂"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q21_3",
          "text": "航拍摄影"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q21_2",
          "text": "进行电力巡线"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q21_4",
          "text": "载人过河"
        }
      ],
      "correctOptionKey": null,
      "explanation": "农业无人机的正确应用场景是农田、果园等农业作业环境，而不是广场、道路、人群密集区或敏感设施附近。现行条例对常规农用无人驾驶航空器作业飞行给了专门安排，但前提仍然是适飞空域、清空人员并遵守禁限飞要求。",
      "references": [
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 21,
      "topicId": 2,
      "questionId": "q22",
      "type": "single-choice",
      "prompt": "下列关于农业无人机描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q22_2",
          "text": "由飞行平台与喷洒系统或播撒系统组成"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q22_1",
          "text": "可用于农林植保作业"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q22_3",
          "text": "地面人员可通过遥控器控制飞行器实现农药喷洒"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q22_4",
          "text": "可以喷洒农药，但不能进行种子与肥料播撒作业"
        }
      ],
      "correctOptionKey": null,
      "explanation": "概念题不要把“效率高、自动化程度高”理解成“任何场景都能脱离人操作”。DJI 农业无人机确实具备自动规划、喷洒和播撒能力，但仍要求飞手保持监控、预留返航和绕障高度、在异常情况下人工接管，并在适合的农业场景中使用。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 22,
      "topicId": 18,
      "questionId": "q23",
      "type": "single-choice",
      "prompt": "关于T系列农业无人机的动力系统，下面描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q23_3",
          "text": "1号电机为CCW"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q23_2",
          "text": "2号电机为逆时针旋转方向"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q23_4",
          "text": "电调防护等级较高，但不建议长时间水洗"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q23_1",
          "text": "有两种旋转属性，逆时针CCW与顺时针CW"
        }
      ],
      "correctOptionKey": null,
      "explanation": "动力系统的判断标准是“能否安全稳定输出”，而不是“还能不能勉强转”。官方飞前清单要求电机清洁无损、无异物卡滞、桨叶安装正确；出现过载、堵转、过温、异常震动或明显损伤时，都应优先排查并停止继续带病作业。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 23,
      "topicId": 21,
      "questionId": "q24",
      "type": "single-choice",
      "prompt": "开启遥控器之后，遥控器发出“滴滴滴”报警音，下列做法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q24_2",
          "text": "可能是开启遥控器时摇杆未居中，请居中摇杆"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q24_3",
          "text": "可能是摇杆未在中立点，进入APP校准遥控器摇杆"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q24_4",
          "text": "摇杆模式错误，进入APP选择合适摇杆模式"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q24_1",
          "text": "有可能是遥控器电量不足，请充电"
        }
      ],
      "correctOptionKey": null,
      "explanation": "遥控器题优先看官方状态说明，不要靠经验猜。DJI 手册列出了开机方法、对频流程和提示音含义，例如低电量、摇杆不在中位、摇杆校准异常都会触发不同告警；出厂时遥控器与飞行器一般已对频，更换遥控器时才需要重新对频。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 24,
      "topicId": 35,
      "questionId": "q25",
      "type": "single-choice",
      "prompt": "燃油充电站使用过程中，下列哪项操作是错误的（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q25_1",
          "text": "排气孔周围无易燃物"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q25_2",
          "text": "放置在阴凉干燥处工作"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q25_3",
          "text": "正确安装配件，并保持安全平坦地面使用"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q25_4",
          "text": "工作过程中加注燃油"
        }
      ],
      "correctOptionKey": null,
      "explanation": "充电站题优先抓“通风、加油、机油、长期存放”四个关键词。D12000iE 说明书要求在开阔通风环境使用，严禁室内或密闭空间、潮湿环境和运行中加油；首次使用前要先加 SJ 10W-40 机油，长期存放还要按说明排空燃油并做保养。",
      "references": [
        {
          "title": "D12000iE 全能变频充电站（RT）使用说明",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/D12000iE%E5%85%A8%E8%83%BD%E5%8F%98%E9%A2%91%E5%85%85%E7%94%B5%E7%AB%99%EF%BC%88RT%EF%BC%89%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E_%E7%AE%80%E4%B8%AD.pdf"
        },
        {
          "title": "D12000iE 全能变频充电站（ZS）使用说明",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/D12000iE%E5%85%A8%E8%83%BD%E5%8F%98%E9%A2%91%E5%85%85%E7%94%B5%E7%AB%99%EF%BC%88ZS%EF%BC%89%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E_%E7%AE%80%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 25,
      "topicId": 3,
      "questionId": "q26",
      "type": "single-choice",
      "prompt": "下列关于农业无人机作业描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q26_3",
          "text": "自动作业时操作人员不能手动干预"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q26_1",
          "text": "能够自动作业，实现农药喷洒"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q26_2",
          "text": "作业效率比人工高，而且施药更安全"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q26_4",
          "text": "较人工作业，地形适应能力强、作业效率高"
        }
      ],
      "correctOptionKey": null,
      "explanation": "概念题不要把“效率高、自动化程度高”理解成“任何场景都能脱离人操作”。DJI 农业无人机确实具备自动规划、喷洒和播撒能力，但仍要求飞手保持监控、预留返航和绕障高度、在异常情况下人工接管，并在适合的农业场景中使用。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 26,
      "topicId": 54,
      "questionId": "q27",
      "type": "single-choice",
      "prompt": "农业无人机不得在同一个地点长时间停留喷洒，原因不包含的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q27_4",
          "text": "飞行器电量浪费"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q27_2",
          "text": "会造成飞行不稳定"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q27_3",
          "text": "易产生药害"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q27_1",
          "text": "可能会造成作物倒伏"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这题建议回到两套原始资料来复核：一套是 DJI 官方用户手册与安全操作指引，另一套是现行法规或慧飞对法规/作业模式的整理。做题时优先判断题干讨论的是设备能力、操作流程还是法规边界，避免把旧版培训说法、当前法规和厂商功能限制混在一起。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        }
      ]
    },
    {
      "number": 27,
      "topicId": 62,
      "questionId": "q28",
      "type": "single-choice",
      "prompt": "下列哪种情况可能造成无人机伤人事故（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q28_1",
          "text": "在无人机脚架上挂横幅飞行"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q28_3",
          "text": "手接无人机降落"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q28_2",
          "text": "将玩偶粘在无人机上解锁起飞"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q28_4",
          "text": "其他选项皆是"
        }
      ],
      "correctOptionKey": null,
      "explanation": "人身伤害题要抓“清空人群、保持距离、选开阔起降点、不要在机头前方操作”几个原则。慧飞安全文章要求与植保无人机保持 5 米以上安全距离、起降点选择空旷少人的地方、作业前清空区域；DJI 手册也要求面朝机尾操作并远离旋转桨叶与人群。",
      "references": [
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 28,
      "topicId": 31,
      "questionId": "q29",
      "type": "single-choice",
      "prompt": "关于摇杆模式，下列描述正确的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q29_1",
          "text": "摇杆模式主要分为美国手与日本手，摇杆操作方式相同"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q29_4",
          "text": "美国手摇杆模式，偏航摇杆在遥控器右侧左右方向"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q29_2",
          "text": "大疆无人机出厂时默认的是美国手摇杆模式"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q29_3",
          "text": "美国手摇杆模式，左侧摇杆上下方向控制前后飞行"
        }
      ],
      "correctOptionKey": null,
      "explanation": "摇杆题先确定模式，再映射到俯仰、横滚、偏航和油门四个通道。DJI RC Plus 支持美国手、日本手和中国手，用户手册以美国手（Mode 2）为例：右杆前后控制前后飞行，左杆上下控制升降，左杆左右控制偏航。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        }
      ]
    },
    {
      "number": 29,
      "topicId": 17,
      "questionId": "q30",
      "type": "single-choice",
      "prompt": "关于T系列农业无人机电机与螺旋桨，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q30_3",
          "text": "CW电机可搭配CCW或CW螺旋桨"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q30_4",
          "text": "CW螺旋桨是顺时针旋转"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q30_1",
          "text": "CW电机搭配CW螺旋桨"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q30_2",
          "text": "CCW电机搭配CCW螺旋桨"
        }
      ],
      "correctOptionKey": null,
      "explanation": "桨叶题属于高风险安全题。DJI 要求每次飞行前检查桨叶是否变形、裂纹、破损、是否有异物以及安装是否牢固；变形或破损要及时更换，调参和部分检修前还要求先拆桨，避免误转造成伤害。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 30,
      "topicId": 48,
      "questionId": "q31",
      "type": "single-choice",
      "prompt": "下列关于RTK知识，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q31_3",
          "text": "关闭RTK定向，无人机依旧具备抗电磁干扰能力"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q31_4",
          "text": "遥控器RTK规划，适合新手操作，简单易上手"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q31_1",
          "text": "飞行器开启RTK后，飞行规划航线为高精度定位（厘米级定位）"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q31_2",
          "text": "开启RTK后，飞行将更稳定，更耐电磁干扰"
        }
      ],
      "correctOptionKey": null,
      "explanation": "RTK 题最容易把三件事混在一起：网络 RTK/移动站提供厘米级定位，机载双天线负责测向定向，而遥控器外接 RTK 模块主要用于更精准地打点规划。DJI 手册明确区分了这几种用途，所以判断时要先分清题干讨论的是“飞行器定位/定向”还是“遥控器打点”。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        }
      ]
    },
    {
      "number": 31,
      "topicId": 52,
      "questionId": "q32",
      "type": "single-choice",
      "prompt": "无人机准备降落，发现降落点围满群众，以下操作错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q32_4",
          "text": "直接降落，无需理会围观人员"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q32_1",
          "text": "地勤用隔离带圈出安全区域供降落"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q32_2",
          "text": "寻找空旷人少的地区作为新的起降点"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q32_3",
          "text": "先疏散群众再降落，不抢一时之快"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这题建议回到两套原始资料来复核：一套是 DJI 官方用户手册与安全操作指引，另一套是现行法规或慧飞对法规/作业模式的整理。做题时优先判断题干讨论的是设备能力、操作流程还是法规边界，避免把旧版培训说法、当前法规和厂商功能限制混在一起。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        }
      ]
    },
    {
      "number": 32,
      "topicId": 34,
      "questionId": "q33",
      "type": "single-choice",
      "prompt": "关于智能飞行电池使用，说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q33_1",
          "text": "具有自放电、充电保护等功能"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q33_2",
          "text": "飞行器在开机状态下，长按电池开关5秒可进入对频状态"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q33_4",
          "text": "避免在阳光暴晒下进行充电"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q33_3",
          "text": "可放入水中直接清洗"
        }
      ],
      "correctOptionKey": null,
      "explanation": "电池题的高频规则有三条：充电用官方设备、存放保持干燥并避免暴晒/过放、长期存放要定期维护。DJI 电池说明明确写到，超过 7 天会自动放电到约 60% 便于存储，长期存放建议保持在 40%-60%，并且每隔约 3 个月做一次充放电以保持活性。",
      "references": [
        {
          "title": "T40/T20P 智能飞行电池使用说明 v1.0",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/T40T20P%E6%99%BA%E8%83%BD%E9%A3%9E%E8%A1%8C%E7%94%B5%E6%B1%A0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8Ev1.0.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 33,
      "topicId": 64,
      "questionId": "q34",
      "type": "single-choice",
      "prompt": "关于卫星定位设备的使用，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q34_1",
          "text": "越开阔卫星定位信号越好"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q34_3",
          "text": "室内飞行，无其他辅助模块也可精准悬停"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q34_4",
          "text": "在高楼大厦之间信号较差"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q34_2",
          "text": "卫星定位天线不能有金属遮挡"
        }
      ],
      "correctOptionKey": null,
      "explanation": "RTK 题最容易把三件事混在一起：网络 RTK/移动站提供厘米级定位，机载双天线负责测向定向，而遥控器外接 RTK 模块主要用于更精准地打点规划。DJI 手册明确区分了这几种用途，所以判断时要先分清题干讨论的是“飞行器定位/定向”还是“遥控器打点”。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        }
      ]
    },
    {
      "number": 34,
      "topicId": 66,
      "questionId": "q35",
      "type": "single-choice",
      "prompt": "将未清洗的农业无人机装入车内并开启内循环，可能会发生下列哪些情况（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q35_2",
          "text": "可能造成无人机喷洒系统被腐蚀，从而降低使用寿命"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q35_3",
          "text": "电机、桨叶、脚架可能会被农药腐蚀"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q35_1",
          "text": "无人机可能散发有毒气体，造成车内人员中毒"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q35_4",
          "text": "其他选项都可能发生"
        }
      ],
      "correctOptionKey": null,
      "explanation": "农药安全题优先看“人要在上风向、防护装备要齐、沾染后及时清洗、运输要人货分离”。DJI 安全指引明确要求用药时人员处于上风向并佩戴防护用具；慧飞还特别强调植保车辆应优先人货分离，未清洗设备放入同车厢并开启内循环会放大暴露风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 35,
      "topicId": 8,
      "questionId": "q36",
      "type": "single-choice",
      "prompt": "关于农业无人机，下列说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q36_2",
          "text": "由飞控系统、动力系统、链路系统等共同构成"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q36_4",
          "text": "无飞控系统，无人机也能实现稳定悬停、自动飞行等功能"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q36_1",
          "text": "由飞行平台与负载系统共同构成"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q36_3",
          "text": "喷洒系统由药箱、水泵、滤网、水管、喷头等共同构成"
        }
      ],
      "correctOptionKey": null,
      "explanation": "概念题不要把“效率高、自动化程度高”理解成“任何场景都能脱离人操作”。DJI 农业无人机确实具备自动规划、喷洒和播撒能力，但仍要求飞手保持监控、预留返航和绕障高度、在异常情况下人工接管，并在适合的农业场景中使用。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 36,
      "topicId": 25,
      "questionId": "q37",
      "type": "single-choice",
      "prompt": "飞行器开启返航，正确操作是()返航按钮",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q37_3",
          "text": "短按一下"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q37_2",
          "text": "短按再长按"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q37_1",
          "text": "长按2秒"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q37_4",
          "text": "长按再短按"
        }
      ],
      "correctOptionKey": null,
      "explanation": "返航题重点看三个动作：如何触发、返航中还能否人工干预、以及返航高度是否提前设置。DJI 手册写明长按返航键可启动智能返航、短按一次可取消，返航过程中仍可通过遥控器控制高度与速度；同时若视觉或雷达工作条件不满足，返航并不等于一定会自动绕障。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 37,
      "topicId": 23,
      "questionId": "q38",
      "type": "single-choice",
      "prompt": "飞行前检查操作描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q38_3",
          "text": "短按遥控器开机键与外置电池按键，确认电量充足"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q38_4",
          "text": "在遥控器状态栏为红色或黄色状态下，执行作业"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q38_1",
          "text": "电池应完整插入，听到明显的“哒”一声，同时轻拉电池，确认电池完全插入"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q38_2",
          "text": "操作员起飞前再确认一遍，机臂套筒或卡扣是否到位"
        }
      ],
      "correctOptionKey": null,
      "explanation": "飞前检查题本质上是在比较不同隐患对可控性的影响。DJI 官方清单要求检查电池电量、遥控链路、螺旋桨与电机、喷洒系统、视觉系统、GNSS/RTK 状态等；凡是会直接影响起飞、悬停、返航或喷洒系统安全的项目，都不能轻视。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 38,
      "topicId": 92,
      "questionId": "q39",
      "type": "single-choice",
      "prompt": "关于无人机实名登记的操作要求，错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q39_2",
          "text": "实名认证后的信息贴牌，如果丢失无须重新粘贴"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q39_1",
          "text": "要将实名认证后的信息打印成不干胶贴牌，贴在无人机明显处"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q39_3",
          "text": "民用无人机拥有者必须确保无人机每次运行期间均保持登记标志附着其上"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q39_4",
          "text": "民用无人机登记号和二维码信息不得涂改、伪造或转让"
        }
      ],
      "correctOptionKey": null,
      "explanation": "实名登记题要抓“谁要登记、在哪登记、信息变化后要不要变更”三件事。慧飞对民航要求的梳理写得很清楚：250 克以上无人机要在实名登记系统登记，并在信息变化、遗失、报废时及时变更或注销。",
      "references": [
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 39,
      "topicId": 53,
      "questionId": "q40",
      "type": "single-choice",
      "prompt": "航线作业时，做法正确的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q40_1",
          "text": "操作人员持遥控器时刻关注飞行器状态"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q40_4",
          "text": "坐到车里面去休息"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q40_2",
          "text": "与朋友喝茶聊天"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q40_3",
          "text": "打牌消磨时间"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这一类题的核心是“自动规划能力”和“作业前准备”。DJI 手册写到，航线模式可自动执行任务、实时调节喷洒用量、飞行速度、返航高度等参数；慧飞则强调航线规划适应复杂地形、强度更低，但需要提前测量、标定并规避障碍物。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "慧飞植保学堂第二期 | 作业模式运用技巧",
          "url": "https://m.uastc.com/repository_zhibao/show/136.html"
        }
      ]
    },
    {
      "number": 40,
      "topicId": 42,
      "questionId": "q41",
      "type": "single-choice",
      "prompt": "关于航线规划作业模式，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q41_4",
          "text": "作业过程中，操作人员无法手动干预避开障碍物"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q41_2",
          "text": "大部分地块都可使用，全自动作业喷洒均匀"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q41_3",
          "text": "操作人员工作强度低"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q41_1",
          "text": "提前规划作业区域内的障碍物，避免飞行器撞上造成损坏"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这一类题的核心是“自动规划能力”和“作业前准备”。DJI 手册写到，航线模式可自动执行任务、实时调节喷洒用量、飞行速度、返航高度等参数；慧飞则强调航线规划适应复杂地形、强度更低，但需要提前测量、标定并规避障碍物。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "慧飞植保学堂第二期 | 作业模式运用技巧",
          "url": "https://m.uastc.com/repository_zhibao/show/136.html"
        }
      ]
    },
    {
      "number": 41,
      "topicId": 27,
      "questionId": "q42",
      "type": "single-choice",
      "prompt": "遥控器（美国手）左侧摇杆向前推，飞行器会做怎样动作（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q42_3",
          "text": "向上飞行"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q42_4",
          "text": "逆时针旋转"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q42_1",
          "text": "向前飞行"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q42_2",
          "text": "向左飞行"
        }
      ],
      "correctOptionKey": null,
      "explanation": "摇杆题先确定模式，再映射到俯仰、横滚、偏航和油门四个通道。DJI RC Plus 支持美国手、日本手和中国手，用户手册以美国手（Mode 2）为例：右杆前后控制前后飞行，左杆上下控制升降，左杆左右控制偏航。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        }
      ]
    },
    {
      "number": 42,
      "topicId": 24,
      "questionId": "q43",
      "type": "single-choice",
      "prompt": "遥控器开机按钮正确操作是()",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q43_2",
          "text": "短按再长按"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q43_3",
          "text": "短按一下"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q43_1",
          "text": "长按"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q43_4",
          "text": "长按再短按"
        }
      ],
      "correctOptionKey": null,
      "explanation": "遥控器题优先看官方状态说明，不要靠经验猜。DJI 手册列出了开机方法、对频流程和提示音含义，例如低电量、摇杆不在中位、摇杆校准异常都会触发不同告警；出厂时遥控器与飞行器一般已对频，更换遥控器时才需要重新对频。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 43,
      "topicId": 74,
      "questionId": "q44",
      "type": "single-choice",
      "prompt": "每天作业完维护工作正确的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q44_4",
          "text": "每天拆除桨叶检查动平衡是否良好"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q44_2",
          "text": "喷头及滤网无需清理"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q44_1",
          "text": "每天清洁机身、机臂、电机、螺旋桨、脚架"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q44_3",
          "text": "每天拆下脚架进行清理"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这题建议回到两套原始资料来复核：一套是 DJI 官方用户手册与安全操作指引，另一套是现行法规或慧飞对法规/作业模式的整理。做题时优先判断题干讨论的是设备能力、操作流程还是法规边界，避免把旧版培训说法、当前法规和厂商功能限制混在一起。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        }
      ]
    },
    {
      "number": 44,
      "topicId": 69,
      "questionId": "q45",
      "type": "single-choice",
      "prompt": "电池存储注意事项，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q45_3",
          "text": "应在干燥通风环境中，避免潮湿环境"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q45_4",
          "text": "若长时间存储，建议一格电量或更少"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q45_2",
          "text": "损坏的电池应单独存放，避免混放"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q45_1",
          "text": "电量应保持在40-60%（电池指示灯两格或两格半）"
        }
      ],
      "correctOptionKey": null,
      "explanation": "电池题的高频规则有三条：充电用官方设备、存放保持干燥并避免暴晒/过放、长期存放要定期维护。DJI 电池说明明确写到，超过 7 天会自动放电到约 60% 便于存储，长期存放建议保持在 40%-60%，并且每隔约 3 个月做一次充放电以保持活性。",
      "references": [
        {
          "title": "T40/T20P 智能飞行电池使用说明 v1.0",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/T40T20P%E6%99%BA%E8%83%BD%E9%A3%9E%E8%A1%8C%E7%94%B5%E6%B1%A0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8Ev1.0.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 45,
      "topicId": 89,
      "questionId": "q46",
      "type": "single-choice",
      "prompt": "作业过程中发生中毒，以下哪项不是潜在原因（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q46_1",
          "text": "顶风作业"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q46_3",
          "text": "没有口罩眼镜等防护用品"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q46_4",
          "text": "自己身处作业区域上风向"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q46_2",
          "text": "用手搅拌农药"
        }
      ],
      "correctOptionKey": null,
      "explanation": "农药安全题优先看“人要在上风向、防护装备要齐、沾染后及时清洗、运输要人货分离”。DJI 安全指引明确要求用药时人员处于上风向并佩戴防护用具；慧飞还特别强调植保车辆应优先人货分离，未清洗设备放入同车厢并开启内循环会放大暴露风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 46,
      "topicId": 94,
      "questionId": "q47",
      "type": "single-choice",
      "prompt": "关于无人机为什么要远离军事相关设施与活动，描述最准确的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q47_2",
          "text": "从气象安全方面考虑"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q47_1",
          "text": "从电磁安全方面考虑"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q47_4",
          "text": "因为军事设施附近禁飞"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q47_3",
          "text": "从国家军队安全方面考虑"
        }
      ],
      "correctOptionKey": null,
      "explanation": "空域题不要只记厂商限飞圈，而要同时看法律和厂商 geofencing。现行《无人驾驶航空器飞行管理暂行条例》对适飞空域、常规农用作业和需申请飞行的情形作了正式规定；慧飞对植保相关禁限飞区域也有汇总，DJI 机场限飞策略则是基于航空安全的产品级限制，但不替代地方临时管制和正式法规。",
      "references": [
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        },
        {
          "title": "DJI 大疆创新更新多边形禁飞区策略",
          "url": "https://www.dji.com/cn/newsroom/news/new-airport-noflyzone"
        }
      ]
    },
    {
      "number": 47,
      "topicId": 60,
      "questionId": "q48",
      "type": "single-choice",
      "prompt": "以下农业无人机飞行操作符合安全规范的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q48_1",
          "text": "在下方吹风乘凉"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q48_4",
          "text": "在密集人群上方飞行"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q48_2",
          "text": "在空旷地区操作，并保持安全距离"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q48_3",
          "text": "靠近旋转中的螺旋桨"
        }
      ],
      "correctOptionKey": null,
      "explanation": "行为判断题尽量回到官方安全底线：远离人群和障碍物、保持视距内控制、不要在道路和广场起降、不要飞越人群上空、不要在酒精或疲劳状态下作业。凡是违反这些底线的做法，即使短时看起来“能完成任务”，也不属于合规安全操作。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 48,
      "topicId": 13,
      "questionId": "q49",
      "type": "single-choice",
      "prompt": "关于RTK双天线作用说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q49_2",
          "text": "定向功能"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q49_3",
          "text": "RTK定向功能，不依赖网络"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q49_4",
          "text": "仿地功能"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q49_1",
          "text": "精准定位"
        }
      ],
      "correctOptionKey": null,
      "explanation": "RTK 题最容易把三件事混在一起：网络 RTK/移动站提供厘米级定位，机载双天线负责测向定向，而遥控器外接 RTK 模块主要用于更精准地打点规划。DJI 手册明确区分了这几种用途，所以判断时要先分清题干讨论的是“飞行器定位/定向”还是“遥控器打点”。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        }
      ]
    },
    {
      "number": 49,
      "topicId": 4,
      "questionId": "q50",
      "type": "single-choice",
      "prompt": "下列关于农业无人机喷洒作业描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q50_4",
          "text": "喷洒作业不建议使用水剂、水乳剂农药"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q50_2",
          "text": "能够进行棉花脱叶剂作业"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q50_1",
          "text": "可用于病虫害防治"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q50_3",
          "text": "可对梨树进行授粉"
        }
      ],
      "correctOptionKey": null,
      "explanation": "喷洒题先记三条：配药后过滤再入箱、首次喷洒前校准流量计、作业后及时清洁系统。DJI 手册还特别提醒尽量避免粉剂类农药，配药使用清水并关注药液浓度、喷洒流量、风向风速、温湿度等条件，这些都直接影响喷效和药害风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 50,
      "topicId": 50,
      "questionId": "q51",
      "type": "single-choice",
      "prompt": "下列哪一项符合无人机安全操作（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q51_3",
          "text": "对树木杀虫作业"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q51_1",
          "text": "坐在车里操作无人机"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q51_2",
          "text": "操作无人机从15米高压线上方飞越"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q51_4",
          "text": "在闹市上空操作无人机低空飞行"
        }
      ],
      "correctOptionKey": null,
      "explanation": "行为判断题尽量回到官方安全底线：远离人群和障碍物、保持视距内控制、不要在道路和广场起降、不要飞越人群上空、不要在酒精或疲劳状态下作业。凡是违反这些底线的做法，即使短时看起来“能完成任务”，也不属于合规安全操作。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 51,
      "topicId": 46,
      "questionId": "q52",
      "type": "single-choice",
      "prompt": "关于喷洒系统设置，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q52_3",
          "text": "关闭喷洒和播撒系统开关，在全自动作业依旧可以喷洒药液"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q52_4",
          "text": "当更换水泵、喷洒流量不准，需进行水泵流量校准"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q52_1",
          "text": "喷洒系统实时数据开启后，可看到喷洒系统信息"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q52_2",
          "text": "开启显示无药点，可以协助飞手预估无药点位置"
        }
      ],
      "correctOptionKey": null,
      "explanation": "喷洒题先记三条：配药后过滤再入箱、首次喷洒前校准流量计、作业后及时清洁系统。DJI 手册还特别提醒尽量避免粉剂类农药，配药使用清水并关注药液浓度、喷洒流量、风向风速、温湿度等条件，这些都直接影响喷效和药害风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 52,
      "topicId": 71,
      "questionId": "q53",
      "type": "single-choice",
      "prompt": "关于农业无人机各项部件，下列属于异常状态的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q53_4",
          "text": "遥控器屏幕显示，指南针异常"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q53_2",
          "text": "遥控器电量显示1格灯闪烁，滴滴滴鸣叫"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q53_3",
          "text": "遥控器屏幕显示电量20%，飞行器状态指示灯红灯闪烁"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q53_1",
          "text": "智能飞行电池充满电10天后，发现电池有轻微发热现象"
        }
      ],
      "correctOptionKey": null,
      "explanation": "部件类题最好按照飞前检查清单来做。DJI 官方要求螺旋桨无破损且安装牢固，电机清洁无损，视觉系统清洁完好，喷洒系统无堵塞；凡是裂纹、松动、异物、腐蚀或明显变形，都应按异常状态处理。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 53,
      "topicId": 32,
      "questionId": "q54",
      "type": "single-choice",
      "prompt": "关于智能飞行电池使用描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q54_3",
          "text": "当电池压差较大时，应谨慎使用"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q54_1",
          "text": "不可长时间低电量存放"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q54_2",
          "text": "当电池即将严重低电量时，继续执行作业"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q54_4",
          "text": "应使用满电且健康状态良好的电池"
        }
      ],
      "correctOptionKey": null,
      "explanation": "电池题的高频规则有三条：充电用官方设备、存放保持干燥并避免暴晒/过放、长期存放要定期维护。DJI 电池说明明确写到，超过 7 天会自动放电到约 60% 便于存储，长期存放建议保持在 40%-60%，并且每隔约 3 个月做一次充放电以保持活性。",
      "references": [
        {
          "title": "T40/T20P 智能飞行电池使用说明 v1.0",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/T40T20P%E6%99%BA%E8%83%BD%E9%A3%9E%E8%A1%8C%E7%94%B5%E6%B1%A0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8Ev1.0.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 54,
      "topicId": 58,
      "questionId": "q55",
      "type": "single-choice",
      "prompt": "下列关于操作农业无人机禁止行为描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q55_2",
          "text": "禁止靠近及抓握飞行当中的无人机"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q55_1",
          "text": "禁止任何形式的载人操作"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q55_3",
          "text": "禁止飞行至密集人群上空"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q55_4",
          "text": "失控时可手接降落"
        }
      ],
      "correctOptionKey": null,
      "explanation": "行为判断题尽量回到官方安全底线：远离人群和障碍物、保持视距内控制、不要在道路和广场起降、不要飞越人群上空、不要在酒精或疲劳状态下作业。凡是违反这些底线的做法，即使短时看起来“能完成任务”，也不属于合规安全操作。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 55,
      "topicId": 26,
      "questionId": "q56",
      "type": "single-choice",
      "prompt": "起飞前须先开启遥控器再接通飞行器电源；结束飞行后，须先关闭飞行器电源再关闭遥控器，解释错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q56_3",
          "text": "主要是从不浪费电量角度考虑"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q56_2",
          "text": "若先关闭遥控器，飞行器将处于失控状态"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q56_4",
          "text": "主要是从飞行安全角度考虑"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q56_1",
          "text": "若先接通飞行器电源，飞行器将处于失控状态"
        }
      ],
      "correctOptionKey": null,
      "explanation": "飞前检查题本质上是在比较不同隐患对可控性的影响。DJI 官方清单要求检查电池电量、遥控链路、螺旋桨与电机、喷洒系统、视觉系统、GNSS/RTK 状态等；凡是会直接影响起飞、悬停、返航或喷洒系统安全的项目，都不能轻视。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 56,
      "topicId": 83,
      "questionId": "q57",
      "type": "single-choice",
      "prompt": "农业无人机操作人员安全防护注意事项，下面描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q57_3",
          "text": "作业结束后应洗脸、洗手、擦拭接触农药部位"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q57_2",
          "text": "作业时，应尽量处于下风向"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q57_4",
          "text": "作业时应注意休息，避免过于疲惫发生事故"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q57_1",
          "text": "应佩戴口罩，并经常更换"
        }
      ],
      "correctOptionKey": null,
      "explanation": "农药安全题优先看“人要在上风向、防护装备要齐、沾染后及时清洗、运输要人货分离”。DJI 安全指引明确要求用药时人员处于上风向并佩戴防护用具；慧飞还特别强调植保车辆应优先人货分离，未清洗设备放入同车厢并开启内循环会放大暴露风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 57,
      "topicId": 90,
      "questionId": "q58",
      "type": "single-choice",
      "prompt": "根据《民用无人机驾驶员管理规定》，植保类无人机属于哪一个分类（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q58_2",
          "text": "Ⅴ类（5）"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q58_1",
          "text": "Ⅵ类（6）"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q58_3",
          "text": "Ⅳ类（4）"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q58_4",
          "text": "Ⅲ类（3）"
        }
      ],
      "correctOptionKey": null,
      "explanation": "如果题干明确写的是《民用无人机驾驶员管理规定》，那就应按该文件本身的分类表来判断。民航局这份规定在分类表中单列了“Ⅴ 植保类无人机”，所以这类题本质上是法规记忆题，不是按重量区间反推。",
      "references": [
        {
          "title": "民用无人机驾驶员管理规定 PDF",
          "url": "https://www.caac.gov.cn/XXGK/XXGK/GFXWJ/201705/P020170527593445127625.pdf"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        }
      ]
    },
    {
      "number": 58,
      "topicId": 14,
      "questionId": "q59",
      "type": "single-choice",
      "prompt": "关于T系列农业无人机RTK定向功能描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q59_3",
          "text": "打开定向，遥控器不提示校准指南针，就无需操作"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q59_1",
          "text": "关闭定位，不影响定向功能"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q59_2",
          "text": "关闭定向，RTK双天线依旧可以提供定向功能"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q59_4",
          "text": "关闭定向，飞行器由指南针来确定方向"
        }
      ],
      "correctOptionKey": null,
      "explanation": "RTK 题最容易把三件事混在一起：网络 RTK/移动站提供厘米级定位，机载双天线负责测向定向，而遥控器外接 RTK 模块主要用于更精准地打点规划。DJI 手册明确区分了这几种用途，所以判断时要先分清题干讨论的是“飞行器定位/定向”还是“遥控器打点”。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        }
      ]
    },
    {
      "number": 59,
      "topicId": 44,
      "questionId": "q60",
      "type": "single-choice",
      "prompt": "关于T系列农业无人机主界面描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q60_1",
          "text": "在主界面-任务管理，查看地块"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q60_4",
          "text": "可在主界面解锁飞行器进行作业"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q60_3",
          "text": "在主界面-设备管理，查看遥控器、飞行器等固件信息"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q60_2",
          "text": "在主界面-日志上传，可以上传日志"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这一类题的核心是“自动规划能力”和“作业前准备”。DJI 手册写到，航线模式可自动执行任务、实时调节喷洒用量、飞行速度、返航高度等参数；慧飞则强调航线规划适应复杂地形、强度更低，但需要提前测量、标定并规避障碍物。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "慧飞植保学堂第二期 | 作业模式运用技巧",
          "url": "https://m.uastc.com/repository_zhibao/show/136.html"
        }
      ]
    },
    {
      "number": 60,
      "topicId": 38,
      "questionId": "q61",
      "type": "single-choice",
      "prompt": "关于智能飞行电池使用方式，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q61_1",
          "text": "充电时应尽量放置在通风、不受阳光直射、干燥的环境当中"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q61_2",
          "text": "尽量在15%以上电量降落，长期严重低电量降落将缩短电池寿命"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q61_4",
          "text": "因充电功率较大，应避免多台充电器在同一负载线路上充电"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q61_3",
          "text": "使用非官方充电器或充电站充电"
        }
      ],
      "correctOptionKey": null,
      "explanation": "电池题的高频规则有三条：充电用官方设备、存放保持干燥并避免暴晒/过放、长期存放要定期维护。DJI 电池说明明确写到，超过 7 天会自动放电到约 60% 便于存储，长期存放建议保持在 40%-60%，并且每隔约 3 个月做一次充放电以保持活性。",
      "references": [
        {
          "title": "T40/T20P 智能飞行电池使用说明 v1.0",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/T40T20P%E6%99%BA%E8%83%BD%E9%A3%9E%E8%A1%8C%E7%94%B5%E6%B1%A0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8Ev1.0.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 61,
      "topicId": 57,
      "questionId": "q62",
      "type": "single-choice",
      "prompt": "下列关于农业无人机操作要求，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q62_4",
          "text": "作业区域有农户在除草，依然继续作业"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q62_1",
          "text": "与飞行中的无人机保持6米以上安全距离"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q62_2",
          "text": "提示需指南针校准时，第一时间进行校准"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q62_3",
          "text": "飞行前8小时禁止饮酒"
        }
      ],
      "correctOptionKey": null,
      "explanation": "概念题不要把“效率高、自动化程度高”理解成“任何场景都能脱离人操作”。DJI 农业无人机确实具备自动规划、喷洒和播撒能力，但仍要求飞手保持监控、预留返航和绕障高度、在异常情况下人工接管，并在适合的农业场景中使用。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 62,
      "topicId": 77,
      "questionId": "q63",
      "type": "single-choice",
      "prompt": "每天作业后对农业无人机的清洁，做法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q63_3",
          "text": "药箱倒入清水并开启喷洒清洁"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q63_4",
          "text": "分电板有水的情况下直接通电"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q63_1",
          "text": "清洁机身农药附着"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q63_2",
          "text": "用拧干的湿抹布清洁机臂、电机、螺旋桨异物"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这题建议回到两套原始资料来复核：一套是 DJI 官方用户手册与安全操作指引，另一套是现行法规或慧飞对法规/作业模式的整理。做题时优先判断题干讨论的是设备能力、操作流程还是法规边界，避免把旧版培训说法、当前法规和厂商功能限制混在一起。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        }
      ]
    },
    {
      "number": 63,
      "topicId": 78,
      "questionId": "q64",
      "type": "single-choice",
      "prompt": "下列关于农业无人机作业后，做法错误的是()",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q64_3",
          "text": "及时整理清点作业工具，避免物品遗漏"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q64_4",
          "text": "未做清洁就装车运输"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q64_1",
          "text": "清洁表面农药残留和喷水清洁喷洒系统并将滤网清理干净"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q64_2",
          "text": "清洁加药箱，配药桶等工具"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这题建议回到两套原始资料来复核：一套是 DJI 官方用户手册与安全操作指引，另一套是现行法规或慧飞对法规/作业模式的整理。做题时优先判断题干讨论的是设备能力、操作流程还是法规边界，避免把旧版培训说法、当前法规和厂商功能限制混在一起。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        }
      ]
    },
    {
      "number": 64,
      "topicId": 84,
      "questionId": "q65",
      "type": "single-choice",
      "prompt": "农业无人机操作人员防护，以下说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q65_1",
          "text": "应戴防护眼镜"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q65_4",
          "text": "作业完毕应洗脸、洗手、漱口，擦洗着药处"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q65_2",
          "text": "应佩戴口罩"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q65_3",
          "text": "配药时用手搅拌"
        }
      ],
      "correctOptionKey": null,
      "explanation": "农药安全题优先看“人要在上风向、防护装备要齐、沾染后及时清洗、运输要人货分离”。DJI 安全指引明确要求用药时人员处于上风向并佩戴防护用具；慧飞还特别强调植保车辆应优先人货分离，未清洗设备放入同车厢并开启内循环会放大暴露风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 65,
      "topicId": 11,
      "questionId": "q66",
      "type": "single-choice",
      "prompt": "雷达的主要功能，不包括的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q66_2",
          "text": "定高"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q66_1",
          "text": "避障"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q66_4",
          "text": "照明"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q66_3",
          "text": "提前预判障碍物"
        }
      ],
      "correctOptionKey": null,
      "explanation": "T 系列的雷达并不是“万能传感器”，它主要服务于定高、地形跟随、障碍物感知和辅助平稳降落。DJI 手册明确写到，双目视觉与有源相控阵雷达共同组成空间感知系统，用于避障和仿地飞行；凡是与喷洒流量、实名登记这类无关概念混在一起的表述，都要警惕。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        }
      ]
    },
    {
      "number": 66,
      "topicId": 95,
      "questionId": "q67",
      "type": "single-choice",
      "prompt": "关于大疆为什么要在北京及各地机场周边设立禁飞区说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q67_1",
          "text": "北京是政治中心，属于敏感区域"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q67_4",
          "text": "因为这些区域地磁异常，无法进行正常飞行"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q67_3",
          "text": "在这些区域飞行，有可能造成不良后果"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q67_2",
          "text": "机场是民航客机起降区域，设立禁飞区防止干扰客机飞行"
        }
      ],
      "correctOptionKey": null,
      "explanation": "空域题不要只记厂商限飞圈，而要同时看法律和厂商 geofencing。现行《无人驾驶航空器飞行管理暂行条例》对适飞空域、常规农用作业和需申请飞行的情形作了正式规定；慧飞对植保相关禁限飞区域也有汇总，DJI 机场限飞策略则是基于航空安全的产品级限制，但不替代地方临时管制和正式法规。",
      "references": [
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        },
        {
          "title": "DJI 大疆创新更新多边形禁飞区策略",
          "url": "https://www.dji.com/cn/newsroom/news/new-airport-noflyzone"
        }
      ]
    },
    {
      "number": 67,
      "topicId": 76,
      "questionId": "q68",
      "type": "single-choice",
      "prompt": "下列关于农业无人机作业后维护保养错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q68_3",
          "text": "可用湿布擦拭电机、电调、桨叶，清理干净后，使用干布擦干"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q68_4",
          "text": "智能飞行电池可以直接用水直接冲洗或泡水清洗"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q68_2",
          "text": "可用湿布擦拭机身，清理干净后，使用干布擦干"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q68_1",
          "text": "遥控器不使用时天线折叠收纳，避免折断天线"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这题建议回到两套原始资料来复核：一套是 DJI 官方用户手册与安全操作指引，另一套是现行法规或慧飞对法规/作业模式的整理。做题时优先判断题干讨论的是设备能力、操作流程还是法规边界，避免把旧版培训说法、当前法规和厂商功能限制混在一起。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        }
      ]
    },
    {
      "number": 68,
      "topicId": 47,
      "questionId": "q69",
      "type": "single-choice",
      "prompt": "下列关于农业无人机对频操作说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q69_4",
          "text": "在调参软件进行对频操作"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q69_2",
          "text": "飞行器开启后长按电源键5秒对频"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q69_1",
          "text": "在遥控器设置中点击“对频”"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q69_3",
          "text": "对频过程需要数秒时间"
        }
      ],
      "correctOptionKey": null,
      "explanation": "遥控器题优先看官方状态说明，不要靠经验猜。DJI 手册列出了开机方法、对频流程和提示音含义，例如低电量、摇杆不在中位、摇杆校准异常都会触发不同告警；出厂时遥控器与飞行器一般已对频，更换遥控器时才需要重新对频。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 69,
      "topicId": 70,
      "questionId": "q70",
      "type": "single-choice",
      "prompt": "关于智能飞行电池维护与保养，做法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q70_2",
          "text": "定期检查电池口是否有脏污，及时清理"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q70_3",
          "text": "当飞行器分电板腐蚀严重时，应立即更换"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q70_4",
          "text": "将外形严重变形的电池自行拆开维修"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q70_1",
          "text": "每隔3个月进行一次充放电以保持电池活性"
        }
      ],
      "correctOptionKey": null,
      "explanation": "电池题的高频规则有三条：充电用官方设备、存放保持干燥并避免暴晒/过放、长期存放要定期维护。DJI 电池说明明确写到，超过 7 天会自动放电到约 60% 便于存储，长期存放建议保持在 40%-60%，并且每隔约 3 个月做一次充放电以保持活性。",
      "references": [
        {
          "title": "T40/T20P 智能飞行电池使用说明 v1.0",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/T40T20P%E6%99%BA%E8%83%BD%E9%A3%9E%E8%A1%8C%E7%94%B5%E6%B1%A0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8Ev1.0.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 70,
      "topicId": 29,
      "questionId": "q71",
      "type": "single-choice",
      "prompt": "T系列无人机飞行器开机操作流程描述正确的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q71_3",
          "text": "短按一下"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q71_2",
          "text": "短按再长按"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q71_4",
          "text": "长按再短按"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q71_1",
          "text": "长按"
        }
      ],
      "correctOptionKey": null,
      "explanation": "电源顺序题要记住“先遥控器、后飞行器；先飞行器、后遥控器”。DJI 手册明确说明这样做是为了避免遥控信号丢失导致飞行器误触发返航或进入不必要的保护逻辑；停机时也要先等电机停止，再按顺序断电。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 71,
      "topicId": 20,
      "questionId": "q72",
      "type": "single-choice",
      "prompt": "关于喷洒系统作用及使用，说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q72_2",
          "text": "流量计主要用于保障流量稳定和准确"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q72_1",
          "text": "水泵的作用是泵出药液"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q72_3",
          "text": "药箱滤网，是重要的过滤部件"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q72_4",
          "text": "双重雾化离心喷嘴转速越快雾滴越粗"
        }
      ],
      "correctOptionKey": null,
      "explanation": "喷洒题先记三条：配药后过滤再入箱、首次喷洒前校准流量计、作业后及时清洁系统。DJI 手册还特别提醒尽量避免粉剂类农药，配药使用清水并关注药液浓度、喷洒流量、风向风速、温湿度等条件，这些都直接影响喷效和药害风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 72,
      "topicId": 37,
      "questionId": "q73",
      "type": "single-choice",
      "prompt": "下列关于燃油充电站描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q73_1",
          "text": "电池需要开机给充电站提供启动电源"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q73_3",
          "text": "首次使用应该加注机油"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q73_2",
          "text": "长期存放无需放出所有燃油"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q73_4",
          "text": "电喷设计相对化油器更加省油"
        }
      ],
      "correctOptionKey": null,
      "explanation": "充电站题优先抓“通风、加油、机油、长期存放”四个关键词。D12000iE 说明书要求在开阔通风环境使用，严禁室内或密闭空间、潮湿环境和运行中加油；首次使用前要先加 SJ 10W-40 机油，长期存放还要按说明排空燃油并做保养。",
      "references": [
        {
          "title": "D12000iE 全能变频充电站（RT）使用说明",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/D12000iE%E5%85%A8%E8%83%BD%E5%8F%98%E9%A2%91%E5%85%85%E7%94%B5%E7%AB%99%EF%BC%88RT%EF%BC%89%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E_%E7%AE%80%E4%B8%AD.pdf"
        },
        {
          "title": "D12000iE 全能变频充电站（ZS）使用说明",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/D12000iE%E5%85%A8%E8%83%BD%E5%8F%98%E9%A2%91%E5%85%85%E7%94%B5%E7%AB%99%EF%BC%88ZS%EF%BC%89%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E_%E7%AE%80%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 73,
      "topicId": 10,
      "questionId": "q74",
      "type": "single-choice",
      "prompt": "关于遥控器RTK高精度定位模块描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q74_2",
          "text": "遥控器RTK规划时使用，不参与飞行器定位"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q74_4",
          "text": "不插RTK高精度定位模块，也可以进行高精度地块规划"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q74_3",
          "text": "RTK规划需要遥控器正常连接网络信号才可使用"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q74_1",
          "text": "提供高精度定位，实现遥控器RTK规划"
        }
      ],
      "correctOptionKey": null,
      "explanation": "RTK 题最容易把三件事混在一起：网络 RTK/移动站提供厘米级定位，机载双天线负责测向定向，而遥控器外接 RTK 模块主要用于更精准地打点规划。DJI 手册明确区分了这几种用途，所以判断时要先分清题干讨论的是“飞行器定位/定向”还是“遥控器打点”。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        }
      ]
    },
    {
      "number": 74,
      "topicId": 87,
      "questionId": "q75",
      "type": "single-choice",
      "prompt": "如发生农药中毒，下面哪项措施是错误的（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q75_3",
          "text": "脱掉被污染衣服，清洗被污染皮肤"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q75_4",
          "text": "立即大量饮水"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q75_1",
          "text": "带离作业现场，进入新鲜空气的场所"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q75_2",
          "text": "立即漱口"
        }
      ],
      "correctOptionKey": null,
      "explanation": "农药安全题优先看“人要在上风向、防护装备要齐、沾染后及时清洗、运输要人货分离”。DJI 安全指引明确要求用药时人员处于上风向并佩戴防护用具；慧飞还特别强调植保车辆应优先人货分离，未清洗设备放入同车厢并开启内循环会放大暴露风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 75,
      "topicId": 82,
      "questionId": "q76",
      "type": "single-choice",
      "prompt": "农业无人机作业过程中，以下做法正确的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q76_3",
          "text": "站在下风向配制农药"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q76_1",
          "text": "使用高毒、剧毒农药"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q76_2",
          "text": "直接用手搅拌农药"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q76_4",
          "text": "站在田块上风向作业"
        }
      ],
      "correctOptionKey": null,
      "explanation": "作业过程判断题，优先对照官方安全清单：人员上风向、设备与人保持足够安全距离、严禁飞越围观人群和高压线、异常时先停机再接近设备。只要某个选项违背了这些底线，即使看起来“方便”，也不应视为规范做法。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        }
      ]
    },
    {
      "number": 76,
      "topicId": 88,
      "questionId": "q77",
      "type": "single-choice",
      "prompt": "中暑常见处理方法，错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q77_2",
          "text": "冷毛巾进行湿敷"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q77_4",
          "text": "立即进行热敷"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q77_1",
          "text": "离开高温环境，进入通风阴凉环境"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q77_3",
          "text": "补充含盐水分"
        }
      ],
      "correctOptionKey": null,
      "explanation": "中暑处置要点是“迅速脱离高温环境、降温、补液、重症尽快送医”。国家卫生健康委关于高温作业的解读强调要识别先兆与热射病等严重情形，处理上优先转移到阴凉通风处并进行降温，不应继续暴晒或延误就医。",
      "references": [
        {
          "title": "《新型冠状病毒肺炎疫情防控人员防暑降温工作指南》解读",
          "url": "https://www.nhc.gov.cn/zyjks/c100153/202205/6ad2a3f19ae04d2584072cf823924732.shtml"
        }
      ]
    },
    {
      "number": 77,
      "topicId": 65,
      "questionId": "q78",
      "type": "single-choice",
      "prompt": "非独立车厢车辆，农业无人机设备转运做法正确的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q78_2",
          "text": "关闭车窗开启内循环"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q78_3",
          "text": "机臂不使用桨托固定"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q78_4",
          "text": "清洁干净飞行器并开启车窗"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q78_1",
          "text": "药箱满载药液"
        }
      ],
      "correctOptionKey": null,
      "explanation": "农药安全题优先看“人要在上风向、防护装备要齐、沾染后及时清洗、运输要人货分离”。DJI 安全指引明确要求用药时人员处于上风向并佩戴防护用具；慧飞还特别强调植保车辆应优先人货分离，未清洗设备放入同车厢并开启内循环会放大暴露风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 78,
      "topicId": 55,
      "questionId": "q79",
      "type": "single-choice",
      "prompt": "植保作业时，下列哪项行为是正确的（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q79_1",
          "text": "完毕后立即漱口、洗手"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q79_3",
          "text": "站立于下风向"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q79_4",
          "text": "不穿戴防护装备"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q79_2",
          "text": "进行饮食"
        }
      ],
      "correctOptionKey": null,
      "explanation": "行为判断题尽量回到官方安全底线：远离人群和障碍物、保持视距内控制、不要在道路和广场起降、不要飞越人群上空、不要在酒精或疲劳状态下作业。凡是违反这些底线的做法，即使短时看起来“能完成任务”，也不属于合规安全操作。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 79,
      "topicId": 51,
      "questionId": "q80",
      "type": "single-choice",
      "prompt": "农业无人机作业时，操作员应站在什么位置比较合适（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q80_2",
          "text": "站在下风向，飞行器与人员最近相隔６米"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q80_1",
          "text": "站在上风向，飞行器与人员最近相隔２米"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q80_3",
          "text": "站在上风向，飞行器与人员最近相隔６米"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q80_4",
          "text": "站在下风向，飞行器与人员最近相隔２米"
        }
      ],
      "correctOptionKey": null,
      "explanation": "人身伤害题要抓“清空人群、保持距离、选开阔起降点、不要在机头前方操作”几个原则。慧飞安全文章要求与植保无人机保持 5 米以上安全距离、起降点选择空旷少人的地方、作业前清空区域；DJI 手册也要求面朝机尾操作并远离旋转桨叶与人群。",
      "references": [
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 80,
      "topicId": 63,
      "questionId": "q81",
      "type": "single-choice",
      "prompt": "农业无人机起飞时有围观群众，应当采取以下什么方式起飞（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q81_3",
          "text": "未等地勤将围观群众疏散至安全区域就起飞"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q81_1",
          "text": "飞手站在飞行器机头前起飞"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q81_4",
          "text": "疏散人群至安全距离后，对尾谨慎起飞"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q81_2",
          "text": "围观群众不会干扰信号，无需理会，直接起飞"
        }
      ],
      "correctOptionKey": null,
      "explanation": "人身伤害题要抓“清空人群、保持距离、选开阔起降点、不要在机头前方操作”几个原则。慧飞安全文章要求与植保无人机保持 5 米以上安全距离、起降点选择空旷少人的地方、作业前清空区域；DJI 手册也要求面朝机尾操作并远离旋转桨叶与人群。",
      "references": [
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 81,
      "topicId": 73,
      "questionId": "q82",
      "type": "single-choice",
      "prompt": "关于农业无人机电机维护注意事项，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q82_4",
          "text": "定期检查电机状态"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q82_3",
          "text": "可使用高压水枪冲洗电机，清除异物"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q82_2",
          "text": "高压水枪直接冲洗电机会导致内部进水损坏"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q82_1",
          "text": "作业完毕后清洁电机表面异物"
        }
      ],
      "correctOptionKey": null,
      "explanation": "动力系统的判断标准是“能否安全稳定输出”，而不是“还能不能勉强转”。官方飞前清单要求电机清洁无损、无异物卡滞、桨叶安装正确；出现过载、堵转、过温、异常震动或明显损伤时，都应优先排查并停止继续带病作业。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 82,
      "topicId": 99,
      "questionId": "q83",
      "type": "single-choice",
      "prompt": "以下行为当中，哪一项是安全的（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q83_4",
          "text": "过于靠近围观人员"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q83_2",
          "text": "超近距离靠近高压线铁塔"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q83_1",
          "text": "飞行到人群上空"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q83_3",
          "text": "果树区域作业"
        }
      ],
      "correctOptionKey": null,
      "explanation": "行为判断题尽量回到官方安全底线：远离人群和障碍物、保持视距内控制、不要在道路和广场起降、不要飞越人群上空、不要在酒精或疲劳状态下作业。凡是违反这些底线的做法，即使短时看起来“能完成任务”，也不属于合规安全操作。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 83,
      "topicId": 85,
      "questionId": "q84",
      "type": "single-choice",
      "prompt": "关于药液调配注意事项，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q84_3",
          "text": "酸性农药与碱性农药不可混配"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q84_1",
          "text": "须注意安全，佩戴手套、口罩等防护用具，谨防人体中毒"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q84_2",
          "text": "操作人员应处于上风向，并佩戴口罩与手套"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q84_4",
          "text": "药液配制处于密闭室内"
        }
      ],
      "correctOptionKey": null,
      "explanation": "喷洒题先记三条：配药后过滤再入箱、首次喷洒前校准流量计、作业后及时清洁系统。DJI 手册还特别提醒尽量避免粉剂类农药，配药使用清水并关注药液浓度、喷洒流量、风向风速、温湿度等条件，这些都直接影响喷效和药害风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 84,
      "topicId": 72,
      "questionId": "q85",
      "type": "single-choice",
      "prompt": "关于无人机动力系统维护操作错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q85_4",
          "text": "螺旋桨表面应及时清理异物残留"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q85_3",
          "text": "作业后及时清理电机异物残留"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q85_1",
          "text": "定时用手旋转电机检查，看转动是否顺畅"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q85_2",
          "text": "螺旋桨有缺口继续使用"
        }
      ],
      "correctOptionKey": null,
      "explanation": "动力系统的判断标准是“能否安全稳定输出”，而不是“还能不能勉强转”。官方飞前清单要求电机清洁无损、无异物卡滞、桨叶安装正确；出现过载、堵转、过温、异常震动或明显损伤时，都应优先排查并停止继续带病作业。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 85,
      "topicId": 49,
      "questionId": "q86",
      "type": "single-choice",
      "prompt": "下列关于RTK的特性，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q86_4",
          "text": "网络RTK在无网络情况下也可正常使用"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q86_2",
          "text": "RTK定向功能，具备抗电磁干扰能力"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q86_3",
          "text": "RTK定位服务有期限，到期后需要续费"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q86_1",
          "text": "RTK定位精度高，偏差较小"
        }
      ],
      "correctOptionKey": null,
      "explanation": "RTK 题最容易把三件事混在一起：网络 RTK/移动站提供厘米级定位，机载双天线负责测向定向，而遥控器外接 RTK 模块主要用于更精准地打点规划。DJI 手册明确区分了这几种用途，所以判断时要先分清题干讨论的是“飞行器定位/定向”还是“遥控器打点”。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        }
      ]
    },
    {
      "number": 86,
      "topicId": 33,
      "questionId": "q87",
      "type": "single-choice",
      "prompt": "关于智能飞行电池使用行为，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q87_3",
          "text": "避免在低电压情况下长期存放"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q87_1",
          "text": "应避免阳光暴晒下充电"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q87_2",
          "text": "电池严重低电量报警才拉回降落"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q87_4",
          "text": "电池电量达到20%时降落"
        }
      ],
      "correctOptionKey": null,
      "explanation": "电池题的高频规则有三条：充电用官方设备、存放保持干燥并避免暴晒/过放、长期存放要定期维护。DJI 电池说明明确写到，超过 7 天会自动放电到约 60% 便于存储，长期存放建议保持在 40%-60%，并且每隔约 3 个月做一次充放电以保持活性。",
      "references": [
        {
          "title": "T40/T20P 智能飞行电池使用说明 v1.0",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/T40T20P%E6%99%BA%E8%83%BD%E9%A3%9E%E8%A1%8C%E7%94%B5%E6%B1%A0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8Ev1.0.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 87,
      "topicId": 36,
      "questionId": "q88",
      "type": "single-choice",
      "prompt": "下列关于燃油充电站使用环境注意事项描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q88_2",
          "text": "应在车辆、室内等密闭空间内充电"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q88_1",
          "text": "避免处于阳光暴晒环境下充电"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q88_3",
          "text": "避免处于潮湿环境充电"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q88_4",
          "text": "尽量处于通风常温环境充电"
        }
      ],
      "correctOptionKey": null,
      "explanation": "充电站题优先抓“通风、加油、机油、长期存放”四个关键词。D12000iE 说明书要求在开阔通风环境使用，严禁室内或密闭空间、潮湿环境和运行中加油；首次使用前要先加 SJ 10W-40 机油，长期存放还要按说明排空燃油并做保养。",
      "references": [
        {
          "title": "D12000iE 全能变频充电站（RT）使用说明",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/D12000iE%E5%85%A8%E8%83%BD%E5%8F%98%E9%A2%91%E5%85%85%E7%94%B5%E7%AB%99%EF%BC%88RT%EF%BC%89%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E_%E7%AE%80%E4%B8%AD.pdf"
        },
        {
          "title": "D12000iE 全能变频充电站（ZS）使用说明",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/D12000iE%E5%85%A8%E8%83%BD%E5%8F%98%E9%A2%91%E5%85%85%E7%94%B5%E7%AB%99%EF%BC%88ZS%EF%BC%89%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E_%E7%AE%80%E4%B8%AD.pdf"
        }
      ]
    },
    {
      "number": 88,
      "topicId": 9,
      "questionId": "q89",
      "type": "single-choice",
      "prompt": "关于农业无人机描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q89_2",
          "text": "由飞行平台与喷洒系统或播撒系统共同组成"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q89_3",
          "text": "喷洒系统与播撒系统是用来执行作业的设备"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q89_4",
          "text": "农业无人机不能播撒化肥、种子等颗粒物"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q89_1",
          "text": "遥控器是控制飞行器飞行的设备"
        }
      ],
      "correctOptionKey": null,
      "explanation": "概念题不要把“效率高、自动化程度高”理解成“任何场景都能脱离人操作”。DJI 农业无人机确实具备自动规划、喷洒和播撒能力，但仍要求飞手保持监控、预留返航和绕障高度、在异常情况下人工接管，并在适合的农业场景中使用。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        },
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        }
      ]
    },
    {
      "number": 89,
      "topicId": 86,
      "questionId": "q90",
      "type": "single-choice",
      "prompt": "关于药液调配注意事项，描述正确的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q90_3",
          "text": "酸碱性农药可以混合配制"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q90_2",
          "text": "配制药液可以使用矿物质水"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q90_1",
          "text": "药液可以一次大量配制，留到第二天再使用"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q90_4",
          "text": "须佩戴手套、口罩等防护用具，谨防人体中毒"
        }
      ],
      "correctOptionKey": null,
      "explanation": "喷洒题先记三条：配药后过滤再入箱、首次喷洒前校准流量计、作业后及时清洁系统。DJI 手册还特别提醒尽量避免粉剂类农药，配药使用清水并关注药液浓度、喷洒流量、风向风速、温湿度等条件，这些都直接影响喷效和药害风险。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "有机磷农药中毒",
          "url": "https://www.hunan.gov.cn/hnszf/xxgk/yjgl/yjzs/201301/t20130108_4694785.html"
        }
      ]
    },
    {
      "number": 90,
      "topicId": 19,
      "questionId": "q91",
      "type": "single-choice",
      "prompt": "关于T系列智能飞行电池描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q91_2",
          "text": "自动放电时，表面温度稍高是正常情况，无须担心"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q91_4",
          "text": "智能锂电池在低温情况下，充满电时间会更短"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q91_1",
          "text": "具备自放电功能"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q91_3",
          "text": "电池温度过高，将停止充电，这是充电保护功能"
        }
      ],
      "correctOptionKey": null,
      "explanation": "电池题的高频规则有三条：充电用官方设备、存放保持干燥并避免暴晒/过放、长期存放要定期维护。DJI 电池说明明确写到，超过 7 天会自动放电到约 60% 便于存储，长期存放建议保持在 40%-60%，并且每隔约 3 个月做一次充放电以保持活性。",
      "references": [
        {
          "title": "T40/T20P 智能飞行电池使用说明 v1.0",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220316/T40T20P%E6%99%BA%E8%83%BD%E9%A3%9E%E8%A1%8C%E7%94%B5%E6%B1%A0%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8Ev1.0.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 91,
      "topicId": 96,
      "questionId": "q92",
      "type": "single-choice",
      "prompt": "下面哪些区域可以进行正常飞行（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q92_4",
          "text": "军事管理区"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q92_3",
          "text": "开阔荒地"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q92_2",
          "text": "高铁两侧500米范围"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q92_1",
          "text": "机场"
        }
      ],
      "correctOptionKey": null,
      "explanation": "空域题不要只记厂商限飞圈，而要同时看法律和厂商 geofencing。现行《无人驾驶航空器飞行管理暂行条例》对适飞空域、常规农用作业和需申请飞行的情形作了正式规定；慧飞对植保相关禁限飞区域也有汇总，DJI 机场限飞策略则是基于航空安全的产品级限制，但不替代地方临时管制和正式法规。",
      "references": [
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        },
        {
          "title": "DJI 大疆创新更新多边形禁飞区策略",
          "url": "https://www.dji.com/cn/newsroom/news/new-airport-noflyzone"
        }
      ]
    },
    {
      "number": 92,
      "topicId": 101,
      "questionId": "q93",
      "type": "single-choice",
      "prompt": "下列关于无人驾驶航空器飞行管理暂行条例（征求意见稿）描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q93_3",
          "text": "农业无人机驾驶员应当年满16周岁"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q93_1",
          "text": "使用民用无人机从事商业活动应当取得经营许可证"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q93_4",
          "text": "农业无人机驾驶员应当年满24周岁"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q93_2",
          "text": "民用无人机应当具有唯一身份标识编码"
        }
      ],
      "correctOptionKey": null,
      "explanation": "这题的关键词是“征求意见稿”。需要注意，题库里引用的是旧版征求意见表述，而当前正式生效的是国务院、中央军委于 2023 年 6 月 28 日发布、2024 年 1 月 1 日施行的《无人驾驶航空器飞行管理暂行条例》；复习时要把旧草案和现行正式法规分开。",
      "references": [
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "《无人驾驶航空器飞行管理暂行条例》解读",
          "url": "https://ga.sz.gov.cn/gkmlpt/content/10/10948/mpost_10948384.html"
        }
      ]
    },
    {
      "number": 93,
      "topicId": 59,
      "questionId": "q94",
      "type": "single-choice",
      "prompt": "下列选项有可能造成农业无人机伤人事故的是()",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q94_1",
          "text": "将小孩挂在脚架上飞行"
        },
        {
          "key": "B",
          "value": "2",
          "inputId": "q94_2",
          "text": "骑在无人机上飞行发朋友圈"
        },
        {
          "key": "C",
          "value": "4",
          "inputId": "q94_4",
          "text": "选项皆是"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q94_3",
          "text": "手接降落"
        }
      ],
      "correctOptionKey": null,
      "explanation": "人身伤害题要抓“清空人群、保持距离、选开阔起降点、不要在机头前方操作”几个原则。慧飞安全文章要求与植保无人机保持 5 米以上安全距离、起降点选择空旷少人的地方、作业前清空区域；DJI 手册也要求面朝机尾操作并远离旋转桨叶与人群。",
      "references": [
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 94,
      "topicId": 79,
      "questionId": "q95",
      "type": "single-choice",
      "prompt": "关于农业无人机播撒系统作业后维护，描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q95_4",
          "text": "清理作业箱与播撒盘，切勿直接用水清洗"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q95_1",
          "text": "使用拧干的湿布擦拭作业箱内部与外部，并用干布擦干作业箱"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q95_2",
          "text": "使用软刷清理播撒机，并使用干燥空气吹气清理"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q95_3",
          "text": "使用高压水枪冲洗作业箱与播撒机"
        }
      ],
      "correctOptionKey": null,
      "explanation": "播撒题要把“支持播撒”与“什么都能随便撒”区分开。DJI AGRAS 系列支持播撒系统并可用于种子、肥料等物料，但具体要看设备配置、物料粒径和校准；作业后应及时清理残留物料、检查传动和甩盘状态，避免残留导致腐蚀、卡滞和下次作业误差。",
      "references": [
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 95,
      "topicId": 102,
      "questionId": "q96",
      "type": "single-choice",
      "prompt": "下列哪个选项不是禁飞区（）",
      "options": [
        {
          "key": "A",
          "value": "3",
          "inputId": "q96_3",
          "text": "发电厂、变电站、加油站周边100米范围的上方"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q96_4",
          "text": "广阔农田，遥控器无提示在限飞区域内"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q96_1",
          "text": "机场净空保护区"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q96_2",
          "text": "军事禁区以及周边1000米范围的上方"
        }
      ],
      "correctOptionKey": null,
      "explanation": "空域题不要只记厂商限飞圈，而要同时看法律和厂商 geofencing。现行《无人驾驶航空器飞行管理暂行条例》对适飞空域、常规农用作业和需申请飞行的情形作了正式规定；慧飞对植保相关禁限飞区域也有汇总，DJI 机场限飞策略则是基于航空安全的产品级限制，但不替代地方临时管制和正式法规。",
      "references": [
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        },
        {
          "title": "DJI 大疆创新更新多边形禁飞区策略",
          "url": "https://www.dji.com/cn/newsroom/news/new-airport-noflyzone"
        }
      ]
    },
    {
      "number": 96,
      "topicId": 56,
      "questionId": "q97",
      "type": "single-choice",
      "prompt": "作业过程中，下列做法正确的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q97_4",
          "text": "飞行农业无人机越过20米高压线"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q97_3",
          "text": "与无人机时刻保持6米以上安全距离"
        },
        {
          "key": "C",
          "value": "1",
          "inputId": "q97_1",
          "text": "将无人机飞行到头顶之上乘凉"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q97_2",
          "text": "在螺旋桨转动时靠近农业无人机"
        }
      ],
      "correctOptionKey": null,
      "explanation": "作业过程判断题，优先对照官方安全清单：人员上风向、设备与人保持足够安全距离、严禁飞越围观人群和高压线、异常时先停机再接近设备。只要某个选项违背了这些底线，即使看起来“方便”，也不应视为规范做法。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        },
        {
          "title": "如何提升植保作业安全",
          "url": "https://m.uastc.com/repository_zhibao/show/176.html"
        }
      ]
    },
    {
      "number": 97,
      "topicId": 97,
      "questionId": "q98",
      "type": "single-choice",
      "prompt": "不允许无人机在机场周边飞行，说法错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q98_1",
          "text": "机场是民航客机频繁起降的区域"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q98_4",
          "text": "因为机场周边具有电磁波干扰，对无人机飞行有影响"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q98_2",
          "text": "如果和高速飞行的客机相撞，将造成严重飞行事故"
        },
        {
          "key": "D",
          "value": "3",
          "inputId": "q98_3",
          "text": "如果被客机吸入发动机，客机动力丧失将造成严重飞行事故"
        }
      ],
      "correctOptionKey": null,
      "explanation": "空域题不要只记厂商限飞圈，而要同时看法律和厂商 geofencing。现行《无人驾驶航空器飞行管理暂行条例》对适飞空域、常规农用作业和需申请飞行的情形作了正式规定；慧飞对植保相关禁限飞区域也有汇总，DJI 机场限飞策略则是基于航空安全的产品级限制，但不替代地方临时管制和正式法规。",
      "references": [
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        },
        {
          "title": "DJI 大疆创新更新多边形禁飞区策略",
          "url": "https://www.dji.com/cn/newsroom/news/new-airport-noflyzone"
        }
      ]
    },
    {
      "number": 98,
      "topicId": 5,
      "questionId": "q99",
      "type": "single-choice",
      "prompt": "下列关于农业无人机播撒作业描述错误的是（）",
      "options": [
        {
          "key": "A",
          "value": "4",
          "inputId": "q99_4",
          "text": "播撒系统不能撒油菜籽"
        },
        {
          "key": "B",
          "value": "1",
          "inputId": "q99_1",
          "text": "稻田水稻种子直播作业"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q99_3",
          "text": "在稻田播撒肥料"
        },
        {
          "key": "D",
          "value": "2",
          "inputId": "q99_2",
          "text": "进行小龙虾饲料播撒"
        }
      ],
      "correctOptionKey": null,
      "explanation": "播撒题要把“支持播撒”与“什么都能随便撒”区分开。DJI AGRAS 系列支持播撒系统并可用于种子、肥料等物料，但具体要看设备配置、物料粒径和校准；作业后应及时清理残留物料、检查传动和甩盘状态，避免残留导致腐蚀、卡滞和下次作业误差。",
      "references": [
        {
          "title": "DJI AGRAS T25 产品页",
          "url": "https://ag.dji.com/t25"
        },
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        }
      ]
    },
    {
      "number": 99,
      "topicId": 98,
      "questionId": "q100",
      "type": "single-choice",
      "prompt": "以下哪一项属于农业无人机的适飞区域（）",
      "options": [
        {
          "key": "A",
          "value": "2",
          "inputId": "q100_2",
          "text": "高铁两侧500米范围内"
        },
        {
          "key": "B",
          "value": "4",
          "inputId": "q100_4",
          "text": "集中连块的耕地"
        },
        {
          "key": "C",
          "value": "3",
          "inputId": "q100_3",
          "text": "军队管理区附近"
        },
        {
          "key": "D",
          "value": "1",
          "inputId": "q100_1",
          "text": "民用机场净空保护区"
        }
      ],
      "correctOptionKey": null,
      "explanation": "空域题不要只记厂商限飞圈，而要同时看法律和厂商 geofencing。现行《无人驾驶航空器飞行管理暂行条例》对适飞空域、常规农用作业和需申请飞行的情形作了正式规定；慧飞对植保相关禁限飞区域也有汇总，DJI 机场限飞策略则是基于航空安全的产品级限制，但不替代地方临时管制和正式法规。",
      "references": [
        {
          "title": "无人驾驶航空器飞行管理暂行条例",
          "url": "https://www.gov.cn/zhengce/content/202306/content_6888799.htm"
        },
        {
          "title": "植保无人机合法飞行",
          "url": "https://m.uastc.com/utc_industry/show/448.html"
        },
        {
          "title": "DJI 大疆创新更新多边形禁飞区策略",
          "url": "https://www.dji.com/cn/newsroom/news/new-airport-noflyzone"
        }
      ]
    },
    {
      "number": 100,
      "topicId": 80,
      "questionId": "q101",
      "type": "single-choice",
      "prompt": "作业时发现桨叶出现破损，应如何处理()",
      "options": [
        {
          "key": "A",
          "value": "1",
          "inputId": "q101_1",
          "text": "成对进行更换，避免发生危险"
        },
        {
          "key": "B",
          "value": "3",
          "inputId": "q101_3",
          "text": "全部更换，不管是否破损"
        },
        {
          "key": "C",
          "value": "2",
          "inputId": "q101_2",
          "text": "破损不严重就继续使用，直到彻底损坏"
        },
        {
          "key": "D",
          "value": "4",
          "inputId": "q101_4",
          "text": "选择劣质桨叶更换"
        }
      ],
      "correctOptionKey": null,
      "explanation": "桨叶题属于高风险安全题。DJI 要求每次飞行前检查桨叶是否变形、裂纹、破损、是否有异物以及安装是否牢固；变形或破损要及时更换，调参和部分检修前还要求先拆桨，避免误转造成伤害。",
      "references": [
        {
          "title": "DJI AGRAS T40/T20P 用户手册 v1.8",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20240201/T40_T20P_%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C_%E4%B8%AD_v1.8.pdf"
        },
        {
          "title": "DJI AGRAS T40/T20P 免责声明和安全操作指引 v1.6",
          "url": "https://dl.djicdn.com/downloads/t40_t20p/20220419/T40_T20P_%E5%85%8D%E8%B4%A3%E5%A3%B0%E6%98%8E%E5%92%8C%E5%AE%89%E5%85%A8%E6%93%8D%E4%BD%9C%E6%8C%87%E5%BC%95_v1.6_%E4%B8%AD.pdf"
        }
      ]
    }
  ]
};
