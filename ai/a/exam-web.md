# Web 开发考点：HTTP、JavaScript 原理与框架

- 课号：csbase.11
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-csbase.11
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、HTTP

| 状态码 | 意思 | 容易混的地方 |
| --- | --- | --- |
| 200 / 201 / 204 | 成功 / 已创建 / 成功但没有内容 |  |
| 301 / 302 | 永久 / 临时跳转 | 301 会被浏览器记住 |
| 304 | 没有变化，用缓存 |  |
| 400 / 422 | 请求格式错 / 内容不合规则 |  |
| 401 / 403 | 没登录 / 登录了但没权限 | 最常考 |
| 404 / 405 | 没有 / 方法不对 |  |
| 500 / 502 / 503 | 程序出错 / 上游出错 / 暂时不可用 |  |

**幂等**：执行一次和多次结果相同。GET、PUT、DELETE 是，POST 不是。

**缓存**：`Cache-Control: max-age=3600` 是强缓存，期间不发请求。过期后带上 `If-None-Match` 询问，没变就返回 304。`no-cache` 的意思是每次都要询问，不是不缓存；`no-store` 才是。

**Cookie、localStorage、sessionStorage**：Cookie 每次请求自动带上，约 4 KB；后两个不会自动发送，约 5 MB，sessionStorage 关掉标签页就没了。登录凭证放 HttpOnly 的 Cookie，脚本读不到。

## 二、跨域

协议、域名、端口有一个不同就是跨域。**是浏览器限制的**，请求其实可能已经到了服务器，只是响应不给脚本看。

解决办法是服务器返回 `Access-Control-Allow-Origin`。带自定义头部或使用 PUT、DELETE 时，浏览器会先发一个 OPTIONS 预检。开发时更简单的办法是用代理，让前端和接口同源。

## 三、JavaScript 原理题

### 事件循环

```js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
(async () => { console.log(4); await null; console.log(5); })();
console.log(6);
// 输出：1 4 6 3 5 2
```

规则：先执行完同步代码（1 4 6），再清空微任务（3 5），最后执行宏任务（2）。`await` 后面的代码相当于放进 `then`。

### 闭包

函数记住了它定义时能看到的变量。

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));  // 3 3 3，共用一个 i
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j));  // 0 1 2，每轮各有一个 j
```

### this

看**怎么调用**，不看在哪里定义：

```js
const o = { n: 1, f() { return this?.n; } };
o.f();               // 1，点前面的对象
const f = o.f; f();  // 严格模式下是 undefined，前面没有对象了
```

箭头函数没有自己的 `this`，用的是外层的。`new` 调用时指向新对象，`call`、`bind` 可以指定。

### 相等和类型

`==` 会转换类型，`===` 不会，统一用 `===`。`null == undefined` 为真。`NaN` 不等于自己，用 `Number.isNaN` 判断。`typeof null` 是 `'object'`，是历史遗留问题。

### 手写题：防抖

```js
function debounce(fn, wait) {
  let timer;
  return function (...args) {
    clearTimeout(timer);                          // 每次触发都重新计时
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}
```

防抖是停下来才执行，用于搜索框。节流是每隔一段时间最多执行一次，用于滚动。

## 四、CSS

- **优先级**：行内 > id > 类、属性、伪类 > 标签。同级后写的生效

- **盒模型**：默认 `width` 只算内容；`border-box` 包括内边距和边框

- **垂直居中**：`display: grid; place-items: center`

- **定位**：`relative` 相对自己，`absolute` 相对最近的定位祖先，`fixed` 相对窗口，`sticky` 滚到位置后固定

## 五、浏览器

从 HTML 到画面：解析 HTML 成 DOM，解析 CSS，合并成渲染树，布局，绘制，合成。

改尺寸和位置会触发重新布局，最慢；改颜色只重绘；改 `transform` 和 `opacity` 通常只需要合成，所以动画优先用它们。

`<script>` 会阻塞解析。`defer` 等文档解析完按顺序执行，`async` 下载完立刻执行、不保证顺序。

## 六、框架

**虚拟 DOM 为什么有用**：先在内存里比较新旧两棵树，再一次性更新真正变化的部分。它不一定比手写更快，好处是不用自己维护界面更新。

**key 的作用**：告诉框架哪一项是哪一项。用序号当 key，在中间插入时后面的状态会全部错位。

**服务端渲染与客户端渲染**：前者首屏快、利于搜索；后者交互像应用、服务器压力小。

大作业可以直接参考 [React 工程结构](https://mephisto-ha.github.io/V-CSDN-9-review/#x-react-todo) 和 [Next.js 工程结构](https://mephisto-ha.github.io/V-CSDN-9-review/#x-nextjs-board)。

## 来源

- MDN Web Docs　https://developer.mozilla.org/　CC BY-SA 2.5　用于：HTTP 与 JavaScript 语义
- React 官方文档　https://react.dev/learn　CC BY 4.0　用于：渲染与状态
