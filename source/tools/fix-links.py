"""修正课文里拼错域名的链接，结果写入 link-map.json，由 build.cjs 应用。
来源：上游 Markdown 里的写法与 flutter.cn 的 site.yml；GitHub 上的目标逐个请求确认。
用法：python3 tools/fix-links.py upstream.json gh.json   （两份文件分别是上游原文与 GitHub 链接状态）"""
import json, re, sys, urllib.request, urllib.error, urllib.parse, collections, pathlib, concurrent.futures as cf
here = pathlib.Path(__file__).resolve().parent.parent
D = json.loads((here / "courses.json").read_text("utf8")); up = json.load(open(sys.argv[1], encoding="utf8")); st = json.load(open(sys.argv[2]))
FL = {"android-dev": "https://developer.android.google.cn", "apple-dev": "https://developer.apple.com", "dart-site": "https://dart.cn", "pub": "https://pub-web.flutter-io.cn", "pub-pkg": "https://pub-web.flutter-io.cn/packages", "firebase": "https://firebase.google.cn", "flutter-blog": "https://blog.flutter.dev", "material": "https://m3.material.io"}
norm = lambda u: u.split("#")[0].replace("http://", "https://").replace("&amp;", "&")
def status(u):
    try: return urllib.request.urlopen(urllib.request.Request(urllib.parse.quote(urllib.parse.unquote(u.split("#")[0]), safe=":/%"), method="HEAD", headers={"User-Agent": "Mozilla/5.0 link-check"}), timeout=15).status
    except urllib.error.HTTPError as e: return e.code
    except Exception: return 0
at = {}
for t in D["content"]["course"]["tracks"]:
    n = 0
    for s in t["stages"]:
        for l in s["l"]:
            n += 1
            if l in D["lessons"] and D["lessons"][l].get("o"): at.setdefault(urllib.parse.unquote(norm(D["lessons"][l]["o"])), f'{t["id"]}.{n}')
jobs, out, why = [], collections.defaultdict(dict), collections.Counter()
for k, v in D["lessons"].items():
    for u in set(re.findall(r'<a [^>]*href="(https?://github\.com/[^"]*)"', v.get("html", ""))):
        c = norm(u); frag = ("#" + u.split("#", 1)[1]) if "#" in u else ""
        inside = at.get(urllib.parse.unquote(c)) or at.get(urllib.parse.unquote(re.sub(r"\.html$", ".md", c)))
        if inside: out[k][u] = "/l/" + inside; why["改为站内课程"] += 1; continue
        if st.get(c) == 200: continue
        p = re.sub(r"^https?://github\.com", "", u.replace("&amp;", "&")); q = p.split("#")[0]; s = v["s"]
        m = re.search(r"\]\((https?:/{1,2}[^)]+)\)?$", u.replace("&amp;", "&"))
        if m: out[k][u] = re.sub(r"^(https?):/+", r"\1://", m[1]); why["还原嵌套链接"] += 1
        elif s == "mdn": out[k][u] = "https://developer.mozilla.org" + p; why["MDN"] += 1
        elif s == "fl":
            t = up.get(k, ""); m = re.search(r"\{\{site\.([\w-]+)\}\}" + re.escape(q) + r"(?=[\s)>#\"\]]|$)", t, re.M)
            out[k][u] = (FL[m[1]] if m else "https://docs.flutter.cn") + p; why["Flutter 文档"] += 1
        elif s == "hf" and re.match(r"/(course|Couse)/chapter\d", p): a = re.match(r"/\w+/(chapter\d+)(?:/(\w+))?", p); out[k][u] = f"https://huggingface.co/learn/llm-course/zh-CN/{a[1]}/{a[2] or 1}" + frag; why["Hugging Face 课程"] += 1
        else:
            cand = []
            if c.endswith(".html"): cand.append(re.sub(r"\.html$", ".md", c))
            if s == "hfa": cand.append(c + ".mdx")
            if s == "mla" and p.startswith("/docs/"): cand += [f"https://github.com/Unity-Technologies/ml-agents/blob/{b}{d}{q}" for b, d in [("develop", "/localized_docs/zh-CN"), ("0.5.0", ""), ("0.6.0", ""), ("release_1", "")]]
            if s == "mla" and "localized_docs" in c: cand += ["https://github.com/Unity-Technologies/ml-agents/blob/0.5.0/" + c.split("zh-CN/")[1]]
            jobs.append((k, u, frag, cand))
def solve(j):
    k, u, frag, cand = j
    for c in cand:
        if status(c) == 200: return k, u, c + frag
    return k, u, "" if status(norm(u)) in (404, 410) else None
with cf.ThreadPoolExecutor(6) as x:
    for k, u, r in x.map(solve, jobs):
        if r is None: why["没能确认，未改"] += 1; continue
        out[k][u] = r; why["找到现在的位置" if r else "已失效，改为纯文字"] += 1
(here / "link-map.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), "utf8")
print(sum(len(v) for v in out.values()), dict(why)); print([(k, u) for k, v in out.items() for u, r in v.items() if r == ""][:40])
