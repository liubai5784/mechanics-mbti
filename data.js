/* 编辑课程、图片路径与题目只需修改本文件。每道题的两个字母须属于同一维度。 */
window.MECHANICS = {
  dimensions: [
    {pair:'EI', left:'E 外向', right:'I 内向', note:'交流与独处'},
    {pair:'SN', left:'S 实感', right:'N 直觉', note:'细节与可能'},
    {pair:'TF', left:'T 思考', right:'F 情感', note:'逻辑与感受'},
    {pair:'JP', left:'J 判断', right:'P 知觉', note:'计划与灵活'}
  ],
  questions: [
    {scene:'课间十分钟', text:'刚听完一堂信息量很大的课，你更想……', options:[['E','拉上同学聊一聊，越交流越有思路。'],['I','先自己安静消化，整理好想法再交流。']]},
    {scene:'遇见新知识', text:'老师开始讲一个陌生的力学概念，你更期待……', options:[['N','先看看它背后的整体图景，还能用在哪里。'],['S','先看具体例子和已知条件，一步步理解。']]},
    {scene:'方案二选一', text:'小组的两个方案各有优点，你通常更看重……', options:[['T','哪一个论证更严密、标准更一致。'],['F','哪一个更照顾成员的感受与共同期待。']]},
    {scene:'作业倒计时', text:'一项作业还有一周截止，你更习惯……', options:[['J','列好步骤和时间，按节奏逐项完成。'],['P','先留出探索空间，随进展灵活调整。']]},
    {scene:'新学期组队', text:'来到一群不太熟悉的同学中，你往往……', options:[['I','先观察和倾听，找到合适时机再加入。'],['E','主动打个招呼，在互动中熟悉大家。']]},
    {scene:'实验记录本', text:'回顾一次实验时，什么更容易先吸引你？', options:[['S','具体的读数、操作细节和真实现象。'],['N','数据之间的联系，以及可能的新解释。']]},
    {scene:'朋友来求助', text:'朋友因为一次失误很沮丧，你的第一反应更接近……', options:[['F','先听听他的心情，让他感到被理解。'],['T','一起理清原因，找到能解决问题的办法。']]},
    {scene:'周末小出游', text:'和同学安排周末出行，你更喜欢……', options:[['P','定个大致方向，现场发现有趣的地方。'],['J','提前确定路线和时间，心里更踏实。']]},
    {scene:'灵感卡住了', text:'面对一道开放题没有思路时，你倾向于……', options:[['E','找人碰一碰想法，边说边形成思路。'],['I','自己想一阵，形成思路后再找人讨论。']]},
    {scene:'学习新方法', text:'接触一种新的解题方法，你通常先想……', options:[['N','它为什么成立，能否推广到别的问题？'],['S','它怎么操作，按例题做一遍会怎样？']]},
    {scene:'给出建议', text:'同学请你评价他做的展示，你更自然地……', options:[['T','用明确标准指出优点与问题，帮助改进。'],['F','留意表达方式，让建议也传达支持。']]},
    {scene:'计划有变', text:'原定的学习安排突然改变，你更接近……', options:[['J','尽快重新排好顺序，恢复确定的节奏。'],['P','顺势看看新机会，接受安排边走边变。']]}
  ],
  courses: [
    {"id":"theoretical","name":"理论力学","types":["INTP"],"color":"#193f72","tag":"追问原理，在复杂现象里寻找规律。","desc":"你喜欢把问题拆开，弄清各部分为什么连在一起。比起记住答案，你往往更想知道它是怎么来的。","image":"assets/personality/intp.webp","imageWidth":1280,"imageHeight":720},
    {"id":"aircraft-structures","name":"飞行器结构力学","types":["ENTJ"],"color":"#334e70","tag":"先搭起全局，再把方案往前推。","desc":"你擅长抓住任务的主线，协调不同环节，把一个复杂目标变成可以推进的方案。","image":"assets/personality/entj.webp","imageWidth":1280,"imageHeight":720},
    {"id":"materials","name":"材料力学","types":["ISFJ"],"color":"#365f48","tag":"把可靠写进每一个细节。","desc":"你留意那些容易被忽略的地方，愿意把准备做到位。别人安心的背后，常有你默默补上的一环。","image":"assets/personality/isfj.webp","imageWidth":1280,"imageHeight":720},
    {"id":"aerodynamics","name":"空气动力学基础","types":["ENTP"],"color":"#246685","tag":"换一个角度，让假设接受检验。","desc":"你喜欢追问有没有别的解释，也爱把新点子拿出来讨论。对你来说，好的争论常常能打开新的思路。","image":"assets/personality/entp.webp","imageWidth":1280,"imageHeight":720},
    {"id":"structural","name":"结构力学","types":["ESTJ"],"color":"#954438","tag":"分工清楚，整体才稳。","desc":"你擅长定标准、理顺分工，再把计划落实到具体的人和事上。团队卡住时，你往往最先把秩序重新搭起来。","image":"assets/personality/estj.webp","imageWidth":1280,"imageHeight":853},
    {"id":"control","name":"自动控制理论基础","types":["INTJ"],"color":"#434d80","tag":"看清目标，再设计抵达目标的路径。","desc":"你喜欢先理解系统怎么运转，再规划调整的顺序。眼前的变化会影响计划，但不必改变你想去的方向。","image":"assets/personality/intj.webp","imageWidth":1280,"imageHeight":853},
    {"id":"fluid","name":"流体力学","types":["ENFP"],"color":"#23649a","tag":"变化不必挡路，也可以带来灵感。","desc":"你常从看似无关的细节里发现联系，也愿意试试未走过的路。遇见变化，你往往先看到新的可能。","image":"assets/personality/enfp.webp","imageWidth":1280,"imageHeight":853},
    {"id":"thermodynamics","name":"工程热力学","types":["ISTJ"],"color":"#79543d","tag":"把条件记清楚，把账算明白。","desc":"你乐意核对事实、厘清边界，再一步步推进。别人只看到结论，你还会检查它赖以成立的条件。","image":"assets/personality/istj.webp","imageWidth":1280,"imageHeight":720},
    {"id":"elasticity","name":"弹性力学","types":["INFP"],"color":"#89516d","tag":"能顺势改变，也不丢掉自己的形状。","desc":"你对变化和感受很敏锐，愿意给不同的想法留空间，也会守住真正重要的东西。","image":"assets/personality/infp.webp","imageWidth":1280,"imageHeight":853},
    {"id":"spacecraft-dynamics","name":"空间飞行器动力学","types":["INFJ"],"color":"#505785","tag":"眼前的一小步，连着更长的轨迹。","desc":"你常把一个决定放到更长的时间里看，也在意它对别人的意义。你愿意为认定的方向持续投入。","image":"assets/personality/infj.webp","imageWidth":1280,"imageHeight":721},
    {"id":"computational","name":"计算结构力学","types":["ISTP"],"color":"#805637","tag":"先动手，把猜想变成看得见的结果。","desc":"碰到抽象问题，你更愿意做一次试算、看一眼结果，再沿着证据调整。实实在在的反馈最能帮你找到下一步。","image":"assets/personality/istp.webp","imageWidth":1280,"imageHeight":720},
    {"id":"flight-mechanics","name":"飞行力学","types":["ESTP"],"color":"#386c74","tag":"边看现场，边把握时机。","desc":"你在变化里反应很快，能从眼前的反馈判断该坚持还是转向。你更愿意先迈出一步，再根据实际情况调整。","image":"assets/personality/estp.webp","imageWidth":1280,"imageHeight":720},
    {"id":"fracture","name":"断裂与损伤力学","types":["ESFJ"],"color":"#93443d","tag":"小变化值得留意，连接值得守护。","desc":"你擅长察觉哪里需要支持，也愿意主动把人和资源拉到一起。你在意的不只是事情有没有完成，还有大家能不能一起走下去。","image":"assets/personality/esfj.webp","imageWidth":1280,"imageHeight":721},
    {"id":"machine-design","name":"机械设计基础","types":["ISFP"],"color":"#3c705c","tag":"让想法长成好用、也顺眼的东西。","desc":"你对形状、手感和使用体验很敏锐，喜欢在亲手试做时慢慢找到合适的样子。","image":"assets/personality/isfp.webp","imageWidth":1280,"imageHeight":720},
    {"id":"vibration","name":"振动与波动力学","types":["ESFP"],"color":"#435b93","tag":"捕捉现场的节奏，和身边的人同频。","desc":"你容易感受到现场气氛的变化，也愿意用行动回应。和大家一起投入时，你的感染力尤其明显。","image":"assets/personality/esfp.webp","imageWidth":1280,"imageHeight":720},
    {"id":"propulsion","name":"航空航天推进","types":["ENFJ"],"color":"#8c4c55","tag":"找准共同方向，让整个团队向前。","desc":"你善于把不同人的目标连在一起，也乐于给伙伴鼓劲。你在意的不只是谁先到，还在意能不能一起往前走。","image":"assets/personality/enfj.webp","imageWidth":1280,"imageHeight":721}
  ],
  profiles: {
    INTJ:['建筑师','独立思考 · 着眼全局 · 有序推进'], INTP:['逻辑学家','追问原理 · 乐于分析 · 开放探索'],
    ENTJ:['指挥官','组织协作 · 统筹全局 · 推动行动'], ESTJ:['总经理','讲求实际 · 重视规范 · 有序落实'],
    ISFJ:['守护者','细心可靠 · 关照他人 · 默默支持'], ISTJ:['物流师','注重事实 · 做事稳妥 · 坚守原则'],
    ENFP:['竞选者','联想丰富 · 热情投入 · 探索可能'], ENTP:['辩论家','思维活跃 · 乐于讨论 · 尝试新解'],
    INFJ:['提倡者','洞察联系 · 关注意义 · 细腻共情'], INFP:['调停者','珍视内心 · 富于想象 · 温柔坚定'],
    ISTP:['鉴赏家','冷静观察 · 动手实践 · 灵活求解'], ISFP:['探险家','细致感受 · 珍视体验 · 自在探索'],
    ENFJ:['主人公','理解他人 · 凝聚伙伴 · 关注成长'], ESFJ:['执政官','体贴周到 · 重视合作 · 积极支持'],
    ESFP:['表演者','热情活跃 · 感受当下 · 善于互动'], ESTP:['企业家','行动敏捷 · 贴近现实 · 应变灵活']
  }
};
