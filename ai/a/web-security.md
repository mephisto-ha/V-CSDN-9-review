# Web 安全基础：六类漏洞的原理和防法

- 课号：sec.29
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-sec.29
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

本文只讲防护。只在自己拥有、或得到书面授权的系统上做安全测试。练习可以用 OWASP Juice Shop，在本地运行。

## 一、一条总原则

外面来的东西都不能相信，包括网址参数、表单、请求头、文件名、别的接口返回的数据，以及 AI 读到的网页。大多数漏洞都是同一个错误：把数据当成了命令。

## 二、SQL 注入

```python
# 错误：用户输入变成了命令的一部分
db.execute(f"select * from users where email = '{email}'")

# 正确：参数化查询，数据永远只是数据
db.execute("select * from users where email = %s", (email,))
```

表名和排序字段不能用参数，要用允许名单：

```python
ALLOWED = {"price": "price_cents", "time": "created_at"}
column = ALLOWED.get(sort, "created_at")
```

**怎样检查**：在代码里搜索拼接字符串的查询。用了 ORM 也要查其中的原生查询部分。

## 三、跨站脚本（XSS）

别人写的内容在你的页面上变成代码执行，就能以用户的身份做任何事。

- 默认使用框架的自动转义。React 里不要用 `dangerouslySetInnerHTML` 显示用户内容

- 必须显示富文本时，用 DOMPurify 这类专门的库过滤，不要自己写正则

- 链接只允许 `https:` 和 `http:` 开头，拦住 `javascript:`

- 加上内容安全策略作为第二道防线

**怎样检查**：把昵称改成 `<b>测试</b>`，页面上应该原样显示这几个字符，而不是变粗。

## 四、越权访问

这是最常见、也最容易被 AI 漏掉的一类。确认了“已登录”，没确认“这是不是他的”。

```python
# 错误：换个编号就能看别人的订单
order = db.get(Order, order_id)

# 正确：查询条件里带上当前用户
order = db.exec(select(Order).where(Order.id == order_id, Order.user_id == user.id)).first()
if order is None:
    raise HTTPException(404)
```

**怎样检查**：准备甲乙两个账号，用甲的身份请求乙的每一种数据。特别注意导出、批量操作、搜索和文件下载，这几处最容易漏。

## 五、跨站请求伪造（CSRF）

用户登录了你的网站，又打开了恶意网页。恶意网页让浏览器向你的网站发请求，浏览器会自动带上登录凭证。

- 修改数据的操作不用 GET

- 登录 Cookie 设置 `SameSite=Lax` 或 `Strict`，同时加上 `HttpOnly` 和 `Secure`

- 使用框架自带的 CSRF 令牌

- 记住：有 XSS 漏洞时，CSRF 防护会全部失效，所以先修 XSS

## 六、密码存储

不能明文，也不能用 MD5、SHA-256 这类快速算法，因为快就意味着容易被大量猜测。要用专门的慢算法，每个密码自动加不同的盐。

```python
from argon2 import PasswordHasher

ph = PasswordHasher(memory_cost=19456, time_cost=2, parallelism=1)
stored = ph.hash(password)
ph.verify(stored, password)   # 不匹配会抛出异常
```

OWASP 建议 Argon2id 至少用 19 MiB 内存、迭代 2 次、并行度 1，上面就是这组参数。老系统使用 bcrypt 时，工作因子不低于 10，注意它只处理前 72 个字节。

更省心的办法是用成熟的登录服务，或者支持通行密钥，根本不存密码。

## 七、服务端请求伪造（SSRF）

功能里有“输入网址，服务器去抓取”，就有这个风险。攻击者会填内网地址，让你的服务器替他访问内部系统。

- 能用允许名单就用，只允许特定的域名

- 解析出 IP 后再检查，拒绝内网、本机和云平台的元数据地址

- 不自动跟随跳转，或者每跳一次重新检查

- 把抓取服务放在单独的网络里

## 八、深入：再加几道防线

单一防护总有失手的时候，下面这些在别处出错时能减少损失。

### 内容安全策略

告诉浏览器只运行来自指定地方的脚本，即使有 XSS 漏洞，外来脚本也跑不起来：

```
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none';
  base-uri 'none'; frame-ancestors 'none'
```

先用 `Content-Security-Policy-Report-Only` 观察一段时间，确认没有误伤再正式启用。为了省事加上 `'unsafe-inline'`，这道防线就基本失效了。

### 会话

- 登录成功后换一个新的会话编号，防止有人提前塞进一个已知的编号

- 退出时在服务器端删除会话，只清浏览器的 Cookie 不够

- 改密码后让其他设备全部退出

- 会话编号用安全的随机数生成，长度至少 128 位

### 限流

登录要同时按账号和按 IP 限制。只按 IP，攻击者会换 IP；只按账号，攻击者可以故意锁住别人的账号。所以锁定时间要短，并提示用户用其他方式验证。

登录失败时统一说“账号或密码不对”，不要说“账号不存在”，否则别人能试出谁注册过。找回密码同理。

### 上传文件

```python
import secrets
from pathlib import Path

LIMIT = 5 * 1024 * 1024
KINDS = {b"\x89PNG\r\n\x1a\n": ".png", b"\xff\xd8\xff": ".jpg"}

 
def save_image(data: bytes, folder: Path) -> str:
    if len(data) > LIMIT:
        raise ValueError("文件不能超过 5 MB")
    ext = next((e for head, e in KINDS.items() if data.startswith(head)), None)
    if ext is None:
        raise ValueError("只支持 PNG 和 JPEG")
    name = secrets.token_hex(16) + ext      # 不使用用户给的文件名
    (folder / name).write_bytes(data)
    return name
```

看内容开头的几个字节，不看扩展名；自己起文件名，防止路径被操纵；存放的目录不允许执行代码。更稳妥的做法是用图片库重新编码一遍，藏在图片里的内容会被去掉。

## 九、上线前检查表

- ☐ 所有查询都是参数化的

- ☐ 每个接口都测过未登录、普通用户、别人的数据三种情况

- ☐ Cookie 设置了 HttpOnly、Secure、SameSite

- ☐ 登录和发验证码有频率限制

- ☐ 错误页面不显示堆栈和内部路径

- ☐ 依赖扫描没有高危漏洞

- ☐ 密钥不在代码、镜像和前端文件里

- ☐ 知道发现泄露后第一步做什么

## 十、交给 AI 的提示词

```
只从防守角度审查这个项目。
按这六类逐项检查：注入、XSS、越权、CSRF、密码与会话、SSRF。
每个问题给出文件和行号、可能的影响、修改方法、验证方法。
没有把握的单独列出，说明还需要看什么。不要编写攻击代码。
```

## 来源

- OWASP Cheat Sheet Series　https://cheatsheetseries.owasp.org/　CC BY-SA 4.0　用于：各类漏洞的首选防护措施与密码哈希参数
