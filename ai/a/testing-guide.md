# 测试覆盖与独立校验

- 课号：eng.4
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-eng.4
- 来源：V-CSDN 整理
- 许可：站内整理，来源见文末

---

## 一、为什么用 AI 写代码更需要测试

以前代码是自己写的，心里大概有数。现在一次改几百行，你不可能逐行看懂。测试是唯一不靠信任的办法。它还能让 AI 自己发现错误并改正，质量会明显提高。

## 二、先决定测什么

按“出错的代价”排序，不要追求覆盖率数字。

| 优先级 | 内容 | 例子 |
| --- | --- | --- |
| 必须 | 钱、权限、删除数据 | 金额计算，看不到别人的订单 |
| 应该 | 复杂规则、修过的 bug | 优惠叠加，曾经出错的日期 |
| 可选 | 简单的展示 | 页面标题 |
| 不必 | 框架自带的功能 | 按钮能不能点 |

## 三、三种测试怎么分配

| 类型 | 测什么 | 特点 |
| --- | --- | --- |
| 单元测试 | 一个函数的规则 | 很快，多写 |
| 接口测试 | 请求进来，数据落地，返回正确 | 性价比最高，主要靠它 |
| 端到端测试 | 真的打开浏览器走一遍 | 慢，只测最重要的三五条流程 |

## 四、好测试和坏测试

```python
# 坏：测的是内部怎么实现的，重构一下就失败
def test_checkout_bad(mocker):
    spy = mocker.patch("shop._calc_discount")
    checkout(cart)
    spy.assert_called_once()

# 好：测的是用户能观察到的结果
def test_discount_applies_once():
    order = checkout(cart_of(10000), coupon="满100减20")
    assert order.total_cents == 8000
```

判断方法：把内部实现全部重写，行为不变，测试应该还是通过的。

期望值必须来自独立的地方，比如手算、需求说明里的例子。用同样的代码算一遍再比较，永远不会失败。

## 五、先写测试的节奏

一次只走一小步：

1. **红**：写一条测试，运行，看到它失败，而且失败的原因是功能还没做

2. **绿**：写刚好能通过的代码

3. 提交，再写下一条

不要先把所有测试一口气写完。那时你还没真正理解问题，写出来的多半是想象中的行为。

看到红色这一步不能省。从来没失败过的测试，不能证明它有用。

## 六、分摊账单的完整例子

需求：总金额平均分给几个人，单位是分，除不尽的零头由前面的人各多付一分。

```python
import pytest

 
def split_bill(total_cents: int, people: int) -> list[int]:
    if people < 1:
        raise ValueError("人数至少为 1")
    if total_cents < 0:
        raise ValueError("金额不能为负")
    base, rest = divmod(total_cents, people)
    return [base + (i < rest) for i in range(people)]

 
@pytest.mark.parametrize("total, people, expected", [
    (900, 3, [300, 300, 300]),
    (1000, 3, [334, 333, 333]),
    (2, 3, [1, 1, 0]),
    (0, 2, [0, 0]),
    (500, 1, [500]),
])
def test_split(total, people, expected):
    assert split_bill(total, people) == expected

 
def test_sum_never_changes():
    for total in range(0, 500, 7):
        for people in range(1, 12):
            assert sum(split_bill(total, people)) == total

 
@pytest.mark.parametrize("total, people", [(100, 0), (-1, 2)])
def test_bad_input(total, people):
    with pytest.raises(ValueError):
        split_bill(total, people)
```

第二个测试很有价值。它不关心具体怎么分，只检查一条永远成立的规则：加起来必须等于总额。

## 七、端到端测试怎么写才不脆弱

```ts
import { test, expect } from '@playwright/test';

test('记一笔后刷新还在', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('金额').fill('12.50');
  await page.getByLabel('类别').selectOption('餐饮');
  await page.getByRole('button', { name: '保存' }).click();
  await expect(page.getByText('餐饮 12.50 元')).toBeVisible();

  await page.reload();
  await expect(page.getByText('餐饮 12.50 元')).toBeVisible();
});
```

三条规则能避免大部分“时好时坏”：

- **按用户看到的东西找元素**，用按钮名称和标签文字，不用 `.btn-2 > span` 这种样式路径。后者一改版就全坏

- **不要写固定等待**。`waitForTimeout(3000)` 在快的机器上浪费时间，在慢的机器上不够。`expect(...).toBeVisible()` 会自动等到出现为止

- **每条测试自己准备数据**，不依赖上一条留下的结果

附带的好处是：按名称找不到按钮，往往说明读屏软件也找不到，测试顺便检查了无障碍。

## 八、防止 AI 作弊

AI 有时会为了通过而修改测试。除了在规则文件里写明禁止，还要用机器检查：

```bash
# 只让 AI 改代码，不让它碰测试
git diff --name-only HEAD | grep -E '(^|/)(tests?/|test_)' \
  && echo "测试文件被修改，请人工确认" && exit 1 || true
```

再加一招：测试通过后，自己故意把代码改错一处，比如把加号改成减号。测试没有变红，说明它没在测这个地方。

## 九、常见问题

**测试时好时坏？** 查它是不是依赖当前时间、网络、执行顺序或随机数。把这些固定下来。

**什么都要假的替身吗？** 只替换你控制不了的外部服务，比如支付和短信。自己的数据库尽量用真的，换成假的会漏掉很多问题。

## 来源

- Matt Pocock 工程技能中文版（测试驱动）　https://github.com/vinvcn/mattpocock-skills-zh-CN　MIT　用于：接缝、反模式与红绿循环
- OWASP Secure Coding with AI　https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html　CC BY-SA 4.0　用于：测试造假与删除
