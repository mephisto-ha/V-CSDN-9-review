# 搭建安全练习环境：法律边界、虚拟机、Kali、靶场

- 课号：sec.1
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-sec.1
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、先把线画清楚

**只能对自己的，或对方书面同意的系统动手。** 没有授权，哪怕只是扫一下端口、试一个密码，也可能违反《网络安全法》和刑法。

合法的练习场有三种：自己电脑里的虚拟机，公开的靶场和竞赛平台，企业公布了规则的漏洞奖励计划。

## 二、整体结构

```
你的电脑（Windows 或 macOS）
└── 虚拟机软件
    ├── Kali Linux      练习用的系统，工具都装好了
    └── 靶场网站        故意留了漏洞，只允许 Kali 访问
        两台放在“仅主机”网络里，和外网隔开
```

为什么要隔开：靶场本身有漏洞，放到公网上，几分钟就会被别人利用。

## 三、装虚拟机软件

VirtualBox 免费，够用。要求：内存 8 GB 以上，硬盘留 60 GB。

1. 去 virtualbox.org 下载安装包

2. 安装后能打开主界面，就算成功

3. 报“虚拟化未启用”，重启进 BIOS，打开 Intel VT-x 或 AMD-V

## 四、装 Kali

1. 只从 **kali.org** 下载，选 Virtual Machines 一栏里的 VirtualBox 版本，省去安装过程

2. **核对校验值**。下载页旁边有一串 SHA256，在自己电脑上算一遍，必须一字不差

```bash
# Windows 用 PowerShell
Get-FileHash .\kali-linux-virtualbox-amd64.7z -Algorithm SHA256
# macOS 或 Linux
shasum -a 256 kali-linux-virtualbox-amd64.7z
```

1. 解压，在 VirtualBox 里选“注册”，打开里面的 .vbox 文件

2. 启动。预制镜像的默认用户名和密码写在官方文档里，进去第一件事就是改掉：运行 `passwd`

3. 更新系统

```bash
sudo apt update && sudo apt full-upgrade -y
```

1. 关机，在 VirtualBox 里拍一个**快照**。以后弄坏了，十秒就能回来

## 五、装靶场

推荐 OWASP Juice Shop，一个故意有漏洞的果汁商店，自带提示和进度。

（图：Juice Shop 的首页，看起来就是一个普通商店）

在 Kali 里运行：

```bash
sudo apt install -y docker.io
sudo docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop
```

`127.0.0.1` 这几个字很重要，表示只有本机能访问。浏览器打开 http://127.0.0.1:3000 看到商店，就成功了。

（图：搜索页。它怎样处理你输入的文字，就是第一个可以研究的地方）

它自带一块计分板，按难度列出所有挑战，找到计分板本身就是第一题。

另一个常用的是 DVWA，适合对着源码看漏洞，每个漏洞都有低、中、高、安全四个版本，**重点看安全版本是怎么写的**。

## 六、Kali 里先认识这几个工具

| 工具 | 用来看什么 | 本站在哪里用到 |
| --- | --- | --- |
| Wireshark | 网络上真正传输的内容 | 协议到底是什么 |
| Nmap | 自己的机器开了哪些端口 | 检查有没有多开了端口 |
| Burp Suite 社区版 | 浏览器和网站之间的每个请求 | 看清表单提交了什么 |
| CyberChef | 编码、哈希、加密的转换 | 配合密码学那一阶段 |

工具只是放大镜。不懂 HTTP 和数据库，看到结果也不知道什么意思，所以先学完第二、第三阶段再回来。

## 七、练习的正确姿势

每个漏洞做四件事，**后两件才是重点**：

1. 说出它发生在哪一步，违反了什么前提

2. 在靶场里确认它存在

3. 看源码，找到出问题的那一行

4. 改好，再写一个测试证明修好了

## 八、检查

- ☐ Kali 能启动，默认密码已改，有快照

- ☐ 靶场只能从本机访问

- ☐ 用手机连同一个 Wi-Fi，打不开靶场

- ☐ 说得出自己接下来三天只碰哪几台机器

## 来源

- OWASP Juice Shop　https://github.com/juice-shop/juice-shop　MIT　用于：靶场与截图
- DVWA　https://github.com/digininja/DVWA　GPL-3.0　用于：靶场的安全提醒
- Kali Linux 官方文档　https://www.kali.org/docs/　见官网　用于：下载与安装入口
