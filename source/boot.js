// 启动。网页版请求 core.json，离线版解压页面内的数据，然后依次启动界面代码。
(async function () {
  const web = window.__WEB, v = window.__V ? "?v=" + window.__V : "", root = document.getElementById("root");
  const inflate = async (id) => {
    const el = document.getElementById(id), b = Uint8Array.from(atob(el.textContent), (c) => c.charCodeAt(0));
    el.remove();
    return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
  };
  const fail = (title, text) => {
    root.innerHTML = '<div class="load9 tall9" role="alert"><b></b><p></p><button class="btn main">重新加载</button></div>';
    root.querySelector("b").textContent = title; root.querySelector("p").textContent = text;
    root.querySelector("button").onclick = () => location.reload();
  };
  try {
    if (web) {
      const names = (dir, ext) => new Proxy({}, { get: (_, n) => typeof n === "string" ? "assets/" + dir + "/" + n + (ext ? ext(n) : "") + v : undefined });
      window.__ART = names("art", () => ".jpg");
      window.__PICS = names("pics");
      window.__SHOTS = new Proxy({}, { get: (_, n) => typeof n !== "string" ? undefined : n === "metwave" ? window.__ART[45434] : "assets/shots/" + n + (n.startsWith("clip_") ? ".mp4" : ".avif") + v });
      async function core(retry) {
        const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 20000);
        try {
          const r = await fetch("web/core.json" + v, { signal:ctrl.signal,cache:retry?"reload":"default" });
          if (!r.ok) throw Error("HTTP "+r.status);
          const data=await r.json();
          if (!data?.d?.content?.course?.tracks || !data?.i?.units) throw Error("目录不完整");
          return data;
        } finally { clearTimeout(timer); }
      }
      const c = await core(false).catch((e) => { if(navigator.onLine===false) throw e; return core(true); });
      window.__D = c.d; window.__I8 = c.i;
    } else {
      if (!window.DecompressionStream) return fail("浏览器版本太旧", "请更新到最新版的 Chrome、Edge、Firefox 或 Safari。");
      [window.__D, window.__I8] = await Promise.all([inflate("zip"), inflate("zip8")]);
    }
  } catch (e) {
    console.error(e);
    return fail("课程目录没有加载出来", web ? "可能是网络中断。已保存在浏览器里的记录不受影响。" : "文件可能没有下载完整，请重新下载 offline.html。");
  }
  try { window.__ed(); window.__go(); } catch (e) { console.error(e); fail("页面没有启动", "请更新浏览器后再试。如果仍然出现，请把控制台里的报错发给维护者。"); }
})();
