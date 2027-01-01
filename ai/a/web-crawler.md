# 网页采集规范与请求频率

- 课号：pyweb.14
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-pyweb.14
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、先问要不要爬

按这个顺序找，前面有就不要往后走：

1. 官方开放数据或下载包

2. 官方接口

3. 别人整理好的、许可清楚的数据集

4. 自己爬

## 二、四道检查

- **robots.txt**：网站写明了哪些地方不希望机器访问，照做

- **用户协议**：有没有禁止自动采集

- **内容**：个人信息、付费内容、要登录才能看的，不碰

- **用途**：公开转载别人的文章和图片，需要授权

不要绕过验证码、登录和封禁。在中国，非法获取个人信息、破坏系统正常运行，可能构成犯罪。拿不准时发邮件问网站。

## 三、一个有礼貌的爬虫

只用标准库，可以直接运行。默认抓取你自己电脑上的练习网站。

```python
import json, pathlib, re, time, urllib.error, urllib.parse, urllib.request, urllib.robotparser

START = "http://127.0.0.1:8000/"                       # 换成你有权访问的网站
AGENT = "study-bot/1.0 (contact: me@example.com)"      # 说明你是谁、怎么联系你
GAP, LIMIT = 2.0, 50                                   # 每次至少隔 2 秒，最多 50 页
SAVE = pathlib.Path("pages.jsonl")

robots = urllib.robotparser.RobotFileParser(urllib.parse.urljoin(START, "/robots.txt"))
try:
    robots.read()
except OSError:
    robots.parse([])                                   # 没有 robots.txt

 
def get(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": AGENT})
            with urllib.request.urlopen(req, timeout=15) as r:
                if "text/html" not in r.headers.get("Content-Type", ""):
                    return None
                return r.read(2_000_000).decode(r.headers.get_content_charset() or "utf-8", "replace")
        except urllib.error.HTTPError as e:
            if e.code in (401, 403, 404):
                return None                            # 不让看或不存在，不要硬试
            time.sleep(GAP * 2 ** i)                   # 429 和 5xx：越等越久
        except OSError:
            time.sleep(GAP * 2 ** i)

 
rows = [json.loads(x) for x in SAVE.open(encoding="utf-8")] if SAVE.exists() else []
done = {r["url"] for r in rows}                        # 上次爬过的
todo = [u for u in dict.fromkeys([START, *(x for r in rows for x in r["links"])]) if u not in done]
seen = done | set(todo)
while todo and len(done) < LIMIT:
    url = todo.pop(0)
    if url in done or not robots.can_fetch(AGENT, url):
        continue
    page = get(url)
    time.sleep(GAP)
    if not page:
        continue
    title = re.search(r"<title>(.*?)</title>", page, re.S | re.I)
    links = [urllib.parse.urljoin(url, urllib.parse.quote(x, safe="/:?=&%~+,;@")) for x in re.findall(r'href="([^"#]+)"', page)]
    links = [x for x in links if x.startswith(START)]    # 不出这个网站
    with SAVE.open("a", encoding="utf-8") as f:          # 爬一页存一页，连同发现的链接，中断后能接着来
        f.write(json.dumps({"url": url, "title": title[1].strip() if title else "", "links": links}, ensure_ascii=False) + "\n")
    done.add(url)
    todo += [x for x in dict.fromkeys(links) if x not in seen]
    seen |= set(links)
print(f"完成 {len(done)} 页")
```

找练习对象：把自己的网页放进一个文件夹，运行 `python -m http.server 8000`。

## 四、正式一点怎么写

- 解析网页用 Beautiful Soup 或 lxml，不要用正则去抠复杂结构

- 网址里有中文要先转码，上面的 `quote` 就是干这个的，不转会直接报错

- 量大用 Scrapy，它自带限速、去重、遵守 robots.txt 的开关（`ROBOTSTXT_OBEY = True`）

- 内容由 JavaScript 生成的页面，先在开发者工具的网络面板里找它调用的接口，常常比打开浏览器抓更简单

## 五、代价和风险

- 网站一改版就要跟着修，维护时间常常比写的时间长

- 爬到的数据可能过期或有错，用之前要抽查

- 频率控制不好会拖慢对方的服务器，这是很多纠纷的起点

## 六、检查

- ☐ 说得清为什么不能用官方接口

- ☐ User-Agent 里有联系方式

- ☐ 有间隔、有上限、能中断

- ☐ 没有存个人信息

## 来源

- Python 官方文档　https://docs.python.org/zh-cn/3/library/urllib.robotparser.html　PSF License　用于：标准库用法
