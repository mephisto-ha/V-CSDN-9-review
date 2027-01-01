const entries = (rows) =>
  rows
    .trim()
    .split("\n")
    .map((line) => line.split("|"));
const firms = [
  ["Pentagram", "www.pentagram.com"],
  ["Wolff Olins", "www.wolffolins.com"],
  ["Further（原 DesignStudio）", "www.design.studio"],
];
export const designs = entries(`
0|the-public-theater|The Public Theater|海报|同一行里的字宽能相差很大。剧名、剧院名和演员表依靠边缘对齐形成连续的黑色字块。|把某场演出的剧名换成长一倍的中文。保留演出日期的阅读级别。只压窄汉字会损伤字腔，分行和改变字重都值得优先考虑。
0|here-journal|H.E.R.E. Journal|出版|刊名中的句点提供固定的节奏。档案材料与当代摄影放在同一本杂志里时，重复的刊头承担了辨认刊物的工作。|核对封面缩图、跨页与目录中的刊名。确保图片更换后句点仍能和图像中的高光区分。
0|la-jolla-playhouse|La Jolla Playhouse|海报|剧院的长期识别与每部戏各自的语气需要共存。并排看不同演出物料的字形变化和署名位置。|比较同一套模板下的喜剧和严肃戏剧。机构署名能否固定，剧名又能有多大变化余地？
0|moss|Moss|品牌|手绘字标底下的墨迹给精细的笔画加了一处意外的重量。它也改变了字标的视觉中心。|在门面与小尺寸会员卡上分别检查下缘墨迹。光学居中要看黑色面积分布。
0|esika|Ésika|摄影|人像的视线、肤色高光与包装的反射都在争夺注意力。比较近景肖像和货品陈列各自的用光。|限定同组照片里的肤色变化范围。将背景色替换后复查包装文字的对比度。
0|philharmonia|Philharmonia|海报|乐团名称、曲目与表演者频繁交换信息优先级。观察横排长名称怎样与纵向人像共用一个边界。|选取最长的曲目与最多的演出人名来检查换行。保留日期和售票信息的稳定位置。
0|poetry-identity|Poetry Foundation|出版|诗句自身提供图形材料。读者看到的长短行已经包含了作者对停顿的安排。飞马图形承担独立署名。|让排版模型标出每处主动换行和自动折行。改稿要能还原原诗行分隔。
0|firaxis-games|Firaxis Games|动效|观察定制字标中的轴向特征和开场动画的运动中心。静帧里已经能找到动势的来源。|对比片头第一帧、中间帧和末帧。抽掉发光特效后观察方向是否依然明确。
0|st-louis-symphony-orchestra|St. Louis Symphony Orchestra|品牌|全称与缩写 SLSO 的字数悬殊。节目册封面与面向街道的宣传物需要不同程度的信息压缩。|给两种观看距离分别确定保留字段。远处先辨认演出者和日期，近处才需要完整曲目。
0|bfi-london-film-festival|BFI London Film Festival|海报|电影节物料的难处在于影片剧照的明度与色相无法统一。比较节庆识别在明暗照片上的边界。|让设计稿同时容纳竖幅人像和宽银幕剧照。逐张确认字幕与人脸没有被版心截断。
0|mta-arts-design-40th|MTA Arts & Design 40 周年|空间|明亮紫色承担周年识别。公共交通空间已有大量线路色与导向文字，活动信息必须有独立范围。|比较站台的远视效果与手持物料的近视效果。检查看似醒目的标记会不会被读成方向指示。
0|kyoto-youme-triennale|Kyoto YouMe Triennale|品牌|观察文化活动的识别系统如何伴随不同质感的工艺作品。照片中的材质细节和字标的笔画密度可以分开评估。|对照纹样密集的作品图和单色背景。检查活动名与作品署名之间有没有明确的等级差。
1|blank-street|Blank Street|空间|门店外立面、纸杯和手机应用对应三种不同的观看距离。重点比较主色占比和字标四周的空白。|把外带杯转过四分之一圈。若名称被弧面遮挡，品牌还能靠什么被认出？
1|decathlon|Decathlon|品牌|轨道形符号与完整字标能分别出现在装备和建筑上。曲面与织物限制了线条的最小尺寸。|对照一件小型运动装备与大门头。检查负形开口在压印、刺绣后是否仍能分辨。
1|lloyds|Lloyds|品牌|马的轮廓是识别对象。轮廓内部的细节能否保留取决于它在页面或招牌中的尺寸。|缩到应用图标大小后核对前腿、腹部与尾巴之间的负形。不要单纯加粗整条轮廓。
1|patreon|Patreon|动效|柔软的三维形态可以接受不同创作者的材质和运动方式。形体变化也增加了小图标的识别负担。|分别检查单色轮廓和运动中的高光。若只有高光能够说明体积，静态回退需要独立处理。
1|hyundai-card|Hyundai Card|品牌|卡面是长期持有的小尺寸介质。产品分级和共同的品牌身份要在相同外框里同时成立。|对比两张相近等级的卡片。遮住颜色后核对名称、数字和几何关系能否支撑区分。
1|lg-electronics|LG Electronics|动效|标志本来就能读作面孔。这让眨眼等短动作有了可识别的基准位置。|暂停在动作幅度最大处。检查字母关系还能否辨认，并保留关闭动效时的完整静帧。
1|nybg|New York Botanical Garden|摄影|植物照片包含很多细碎且方向不同的边缘。对照花卉特写和园区尺度的照片，检查标题的清晰度。|标出每个字下方最亮与最暗的区域。只测背景平均亮度会漏掉局部笔画消失的问题。
1|uber|Uber|数字产品|移动界面的空间要同时容纳地点、路线、车辆和操作。黑白字标能减少与路线信息争抢的颜色。|在深色与浅色地图上分别定位下一步操作。核对路线强调色是否也被无关的装饰使用。
1|instacart|Instacart|数字产品|胡萝卜图形把生鲜零售的联想留在很小的面积内。其余空间要应对各家商店的商品图。|将标志放在不同色相的商品阵列旁。检查商品折扣、品牌符号和操作按钮的阅读顺序。
1|gsk|GSK|品牌|橙色形体在纯色、渐变和立体环境里呈现不同边界。检查负形如何保持字母可读。|对比屏幕和单色印刷的轮廓。失去渐变后，字母之间的区分还应由形状维持。
1|the-economist|The Economist Group|出版|出版物的刊头已有稳定的辨识度。观察集团级传播怎样处理集团名与各条业务的从属关系。|比较出版封面、集团介绍和活动页面的署名次序。读者需要分辨内容来源和主办方。
1|the-met|The Met|空间|紧密相接的衬线字母构成接近方形的字块。它在入口旗帜与藏品照片旁的视觉重量不同。|将标志与一幅暗调油画并置。若标志始终先被看到，应当调整面积、边距和对比度。
2|eurostar|Eurostar|动效|星形与线性的变化能在列车、站牌和数字界面间延续。形态在极宽的车身上尤其容易被拉散。|检查运动的首尾帧和车票上的小图标。方向感之外还要保留轮廓识别。
2|airbnb|Airbnb|品牌|连续曲线同时形成外围轮廓和内部孔洞。标记叠在人物与室内照片上时，内部空间直接暴露背景细节。|把标志放到窗格、墙面和织物上。查看内部孔洞与底图边缘相碰的位置。
2|panasonic|Panasonic|摄影|个人护理产品既要展示材料和曲面，也要解释它与使用者的身体关系。产品特写和情境人像承担不同证据。|检查精修后的产品高光是否掩盖了握持区和接缝。对照使用照片确认尺度。
2|borussia-dortmund|Borussia Dortmund|品牌|黄黑配色在看台与比赛日海报上都有很强的存在感。大面积黄色使黑色文字承担了多数层级差异。|把比赛双方、比分和开球时间分开排。比较胜负结果海报与赛前预告需要突出哪些字段。
2|depop|Depop|数字产品|卖家上传的照片在清晰度、构图和光线方面都不可控。平台的字标和排版提供稳定的结构。|用留白最少的用户照片检查模板。卖家主体与平台宣传语应有各自明确的阅读范围。
2|deliveroo|Deliveroo|数字产品|袋鼠的简化轮廓适配应用图标和外送箱。鲜明的底色给识别留出整块区域。|远看配送装备与近看菜单时分别检查识别顺序。菜单里应优先保证菜名、价格和选项清晰。
2|getyourguide|GetYourGuide|摄影|一张旅行图可能要交代地点、参与者和体验方式。观察标题所在区域与人物运动方向的关系。|分别裁出竖屏和横幅。若地标被保留却看不出参与方式，应重新选择叙事中心。`).map(
  ([i, slug, name, group, analysis, review]) => ({
    slug,
    name,
    group,
    analysis,
    review,
    firm: firms[i][0],
    url: "https://" + firms[i][1] + "/work/" + slug,
  }),
);

export const papers = entries(`
codesync|CodeSync|库升级后生成的代码还可靠吗？|ICML 2025|王臣龙 · 华中科技大学本科生|把 API 随时间发生的变化引入代码生成评测。论文涵盖 6 个 Python 库中的 220 个 API 和 3300 个测试用例。|选一个改名参数。在两个隔离环境里各保留一份可通过的调用。交换运行环境后记录异常、返回类型与数值差异。|同一条需求要在两个版本上使用同一组输入。只把报错消除可能隐藏返回值含义的变化。|https://qiming.hust.edu.cn/info/1421/3923.htm|https://proceedings.mlr.press/v267/wang25t.html|https://github.com/Lucky-voyage/Code-Sync
cluecart|ClueCart|游戏线索怎样支撑玩家的推断？|CHI 2025|王希元 · 上海科技大学硕士生|系统记录玩家遇到的事件，并对碎片线索提取摘要和语义关联。团队邀请 40 名专业内容创作者与 Miro 进行对照研究。|用同一段剧情建立两张表。第一张只写玩家能直接看到的物证，第二张写每条假设依赖的物证编号。|请 AI 只读第一张表。对照它的推断与作者设定，寻找必须借助作者知识才能成立的步骤。|https://shanghaitech.edu.cn/2025/0515/c1001a1110934/page.psp|https://arxiv.org/abs/2503.06098|https://cluecart.github.io/ClueCart/
mask|Mask-Adapter|开放词汇分割的区域表征|CVPR 2025|李永康 · 华中科技大学本科生|分割区域与可用于识别物体的区域未必重合。作者从掩码提取语义激活图后聚合图像特征，保留掩码之外的上下文信息。|固定候选掩码和类别文本。对比区域内均值与不同边缘权重下的类别排序。|单独保存轮廓准确却命名错误的样本。不要用整体得分代替对定位和分类错误的区分。|https://news.hust.edu.cn/info/1004/54680.htm|https://openaccess.thecvf.com/content/CVPR2025/papers/Li_Mask-Adapter_The_Devil_is_in_the_Masks_for_Open-Vocabulary_Segmentation_CVPR_2025_paper.pdf
uninet|UniNet|异常检测中的特征选择|CVPR 2025|魏顺 · 南京信息工程大学硕士生|研究多类异常检测中的特征选择与对比学习。局部划痕和物体结构错位对特征尺度的要求并不相同。|选择公开工业图像中的一个类别。保存不同特征层对同一组正常样本和缺陷样本的响应热图。|锁定数据划分与阈值选择规则。图像判别和像素定位分开统计，避免用测试集选层。|https://webs.nuist.edu.cn/_s17/2025/0228/c1147a282700/page.psp|https://openaccess.thecvf.com/content/CVPR2025/papers/Wei_UniNet_A_Contrastive_Learning-guided_Unified_Framework_with_Feature_Selection_for_CVPR_2025_paper.pdf
woven|Neural Woven Fabric|织物远近景的实时渲染|SIGGRAPH 2024|陈翔 · 山东大学硕士生|交织方向改变了纱线的反光。实时渲染需要同时考虑视角和尺度变化。项目页提供动态结果。|固定光源与经纬排列。相机从掠射角转向正面并逐渐拉远。对照渲染序列中的高光宽度和远处闪烁。|保持分辨率与曝光一致。请 AI 分别列出静帧细节和连续帧稳定性，逐项回看原片。|https://ercdm.sdu.edu.cn/info/1026/1732.htm|https://chenxiang0810.github.io/neural_woven_fabric/index.html
font|DreamFont3D|艺术字的造型与可读性|SIGGRAPH 2024|李祥 · 山东大学博士生|作者用多视图蒙版约束立体字的结构。布局条件控制材质和图形出现的局部区域。项目页适合比较相同主题下不同字形的结果。|选取两组容易混淆的字形。保留正视、侧视与黑色剪影三套输出。逐个标记内孔封闭和笔画粘连。|让不知原词的读者辨认。将字形误读与材质偏好分开记录，防止纹理掩盖几何缺陷。|https://ercdm.sdu.edu.cn/info/1026/1732.htm|https://moonlight03.github.io/DreamFont3D/
transport|Sparse-Plus-Low-Rank Quasi-Newton|熵正则最优传输的计算开销|ICML 2025|王晨瑞 · 上海财经大学本科生|用稀疏结构与低秩信息近似曲率。比较方法时要考虑近似矩阵的构建成本以及每轮运算量。|先用小型离散分布验证边缘约束。固定停止容差后记录初始化、单步耗时、总轮数和峰值内存。|让 AI 说明每种方法的停止条件。若误差口径不同，运行时间的比较就缺少共同基准。|https://ssds.sufe.edu.cn/ad/9a/c721a241050/page.htm|https://proceedings.mlr.press/v267/wang25ck.html`).map(
  ([
    slug,
    name,
    title,
    venue,
    student,
    analysis,
    review,
    audit,
    school,
    url,
    repo,
  ]) => ({
    slug,
    name,
    title,
    venue,
    student,
    analysis,
    review,
    audit,
    school,
    url,
    repo,
  }),
);
