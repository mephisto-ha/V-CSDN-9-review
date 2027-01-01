export const repos =
  `penpot/penpot|Penpot|设计|矢量画布|跟踪选中对象后右侧的尺寸字段。多选宽度不同的图形时，混合值与统一数值要分开表示。
excalidraw/excalidraw|Excalidraw|设计|手绘线条|比较拖动中的预览和松手后的线条。查看形状数据与随机种子的关系，解释再次打开文件时轮廓为何能保持稳定。
jgraph/drawio|draw.io|设计|流程连线|移动中间节点后检查相邻连线。区分绑定端点、手动转折点与自动寻路产生的点。
AppFlowy-IO/AppFlowy|AppFlowy|写作|数据库视图|对照看板和表格中同一条记录。追踪字段值与当前视图的排序条件分别保存在哪里。
logseq/logseq|Logseq|写作|段落引用|修改被引用的段落。检查原文、引用与反向链接如何在不同上下文中呈现。
laurent22/joplin|Joplin|写作|离线笔记|观察带附件的笔记在断网后如何显示。区分文字已保存、附件已就绪与远端同步完成三种状态。
Zettlr/Zettlr|Zettlr|写作|学术引文|从文献标识符追到导出格式。作者与年份的显示不应改变底层引用标识。
TryGhost/Ghost|Ghost|写作|文章发布|检查邮件预览和网页正文对同一图片的宽度处理。区分编辑数据与渠道渲染结果。
makeplane/plane|Plane|协作|任务看板|拖动一条跨列任务。追踪状态字段、局部排序与服务端失败后的恢复逻辑。
opf/openproject|OpenProject|协作|项目排期|从甘特图的一条依赖关系入手。核对前置任务日期变更后哪些字段需要重新计算。
immich-app/immich|Immich|影像|相册时间线|观察连拍照片的占位尺寸。快速滚动后核对缩略图替换是否改变当前浏览位置。
photoprism/photoprism|PhotoPrism|影像|照片检索|用带地点和时间的组合条件检索。区分图片自带的标签和系统推导的标签。
darktable-org/darktable|darktable|影像|非破坏性显影|切换历史步骤后观察直方图。区分原始输入、处理参数以及供屏幕预览的结果。
RawTherapee/RawTherapee|RawTherapee|影像|局部放大|对照适应窗口和原尺寸的锐化预览。分析降采样什么时候会让细节判断失真。
blender/blender|Blender|设计|属性面板|只看材质槽的增删与复用。分清对象、槽位和共享材质的生命周期。
KDE/krita|Krita|设计|笔刷交互|对比压感变化与笔尖预览。将间距、透明度和尺寸逐项隔离，检查笔触边缘的来源。
obsproject/obs-studio|OBS Studio|影音|画面合成|在两个场景引用同一个源。比较裁切、变换和源参数的影响范围。
mltframework/shotcut|Shotcut|影音|剪辑时间线|沿一个剪切点追踪输入帧与时间轴位置。检查跨帧率素材如何对齐。
KDE/kdenlive|Kdenlive|影音|代理素材|从代理文件切换到原片。对照预览分辨率、入点和最终输出之间的关系。
godotengine/godot|Godot|设计|场景编辑器|关注检查器里一个属性的修改和撤销。区分继承值、实例覆盖和场景保存。
musescore/MuseScore|MuseScore Studio|影音|乐谱排版|在同一小节逐步增加音符。观察碰撞处理如何调整水平间距而不改变时值。
audacity/audacity|Audacity|影音|波形|比较秒级和采样点级的波形显示。汇总区间的极值与单点读数承担不同的用途。
metabase/metabase|Metabase|数据|图表选择|对照类别、日期和连续数值字段的可用图表。关注缺失日期在横轴上的位置。
apache/superset|Apache Superset|数据|仪表板筛选|追踪一次筛选影响哪些图。核对局部筛选与整页条件的作用范围。
grafana/grafana|Grafana|数据|时间序列|切换查询时间范围。观察采样间隔与屏幕像素之间的关系，区分断点和零值。
usebruno/bruno|Bruno|开发|请求集合|从文件中的一条请求追到界面字段。检查看似简单的格式改动会给版本对比增加多少噪声。
hoppscotch/hoppscotch|Hoppscotch|开发|请求编辑器|对照地址栏参数和键值表。空值、重复键与转义字符可以暴露双向更新的遗漏。
localsend/localsend|LocalSend|协作|文件传输|观察接收方确认前后的状态。进度、落盘完成与重试分别对应哪一次事件？
jellyfin/jellyfin-web|Jellyfin Web|影音|媒体库|比较横向剧照与竖版封面在同一列表中的裁切。检查缺图时标题和播放进度位置。
nextcloud/server|Nextcloud|协作|共享文件|从共享侧栏的一条权限变更切入。区分当前用户、其他成员和链接访问者各自的可见操作。
element-hq/element-web|Element Web|协作|消息时间线|观察回复和原消息被删除后的关联展示。追踪被引用内容缺失时的界面回退。
zulip/zulip|Zulip|协作|主题会话|对照按频道和按主题查看同一条消息。确认未读计数与当前筛选结果的关系。
pomber/didact|Didact|小型工程|组件渲染|沿一个文本节点的更新阅读创建、协调和提交。记录哪些字段只在内存里变化。
jasonlong/isometric-contributions|Isometric Contributions|小型工程|等距投影|追踪贡献日历里的一个格子如何转换成柱子。观察前后遮挡与绘制顺序的关系。
excalidraw/mermaid-to-excalidraw|Mermaid to Excalidraw|小型工程|图形转换|从两个节点和一条边开始。比较输入标识、布局坐标与可编辑箭头的绑定对象。
orhun/git-cliff|git-cliff|小型工程|变更日志|选两条不同类型的提交。观察提交解析、分组与最终模板各自保留了哪些字段。
ajeetdsouza/zoxide|zoxide|小型工程|路径排序|比较最近一次访问和累计访问频率。只改变时间戳后查看候选目录的次序。
sharkdp/pastel|pastel|小型工程|颜色转换|用同一对颜色比较不同色彩空间下的中间色。检查转换时哪一步发生了取整。
made-in-common/ni|ni|小型工程|工具选择|比较不同锁文件对应的命令解析。关注缺少锁文件时如何处理默认选项。
josephg/noisejs|noisejs|小型工程|程序纹理|检查格点梯度、插值和种子。将相邻像素输入连续坐标后观察边界能否自然衔接。`
    .split("\n")
    .map((line) => {
      let [repo, name, group, area, note] = line.split("|");
      return {
        repo,
        name,
        group,
        area,
        note,
        url: "https://github.com/" + repo,
      };
    })
    .reverse();
