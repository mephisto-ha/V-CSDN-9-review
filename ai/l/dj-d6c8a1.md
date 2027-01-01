# 编写你的第一个 Django 应用，第 5 部分

- 课号：pyweb.9
- 网页：https://mephisto-ha.github.io/V-CSDN-9-review/#l-pyweb.9
- 来源：Django 官方教程（中文） https://docs.djangoproject.com/zh-hans/6.0/intro/tutorial05/
- 许可：BSD-3-Clause

---

本教程从 [教程第 4 部分](https://docs.djangoproject.com/zh-hans/6.0/intro/tutorial05/tutorial04.html) 结束的地方开始。我们已经建立了一个网络投票应用程序，现在我们将为它创建一些自动化测试。

**从哪里获得帮助：**

如果你在阅读本教程的过程中有任何疑问，可以前往 FAQ 的 获取帮助 的版块。

## 自动化测试简介

### 自动化测试是什么？

测试代码，是用来检查你的代码能否正常运行的程序。

Testing operates at different levels. Some tests might apply to a tiny detail
(does a particular model method return values as expected?) while others
examine the overall operation of the software (does a sequence of user inputs
on the site produce the desired result?). That's no different from the kind of
testing you did earlier in [Tutorial 2](https://docs.djangoproject.com/zh-hans/6.0/intro/tutorial05/tutorial02.html), using the
:cli:`shell` to examine the behavior of a method, or running the
application and entering data to check how it behaves.

真正不同的地方在于，自动化 测试是由某个系统帮你自动完成的。当你创建好了一系列测试，每次修改应用代码后，就可以自动检查出修改后的代码是否还像你曾经预期的那样正常工作。你不需要花费大量时间来进行手动测试。

### 为什么你需要写测试

但是，为什么需要测试呢？又为什么是现在呢？

你可能觉得学 Python/Django 对你来说已经很满足了，再学一些新东西的话看起来有点负担过重并且没什么必要。毕竟，我们的投票应用看起来已经完美工作了。写一些自动测试并不能让它工作的更好。如果写一个投票应用是你想用 Django 完成的唯一工作，那你确实没必要学写测试。但是如果你还想写更复杂的项目，现在就是学习测试写法的最好时机了。

#### 测试将节约你的时间

在某种程度上，能够「判断出代码是否正常工作」的测试，就称得上是个令人满意的了。在更复杂的应用程序中，组件之间可能会有数十个复杂的交互。

对其中某一组件的改变，也有可能会造成意想不到的结果。判断「代码是否正常工作」意味着你需要用大量的数据来完整的测试全部代码的功能，以确保你的小修改没有对应用整体造成破坏——这太费时间了。

尤其是当你发现自动化测试能在几秒钟之内帮你完成这件事时，就更会觉得手动测试实在是太浪费时间了。当某人写出错误的代码时，自动化测试还能帮助你定位错误代码的位置。

有时候你会觉得，和富有创造性和生产力的业务代码比起来，编写枯燥的测试代码实在是太无聊了，特别是当你知道你的代码完全没有问题的时候。

然而，编写测试还是要比花费几个小时手动测试你的应用，或者为了找到某个小错误而胡乱翻看代码要有意义的多。

#### 测试不仅能发现错误，而且能预防错误

「测试是开发的对立面」，这种思想是不对的。

如果没有测试，整个应用的行为意图会变得更加的不清晰。甚至当你在看自己写的代码时也是这样，有时候你需要仔细研读一段代码才能搞清楚它有什么用。

而测试的出现改变了这种情况。测试就好像是从内部仔细检查你的代码，当有些地方出错时，这些地方将会变得很显眼——就算你自己没有意识到那里写错了。

#### 测试使你的代码更有吸引力

你也许遇到过这种情况：你编写了一个绝赞的软件，但是其他开发者看都不看它一眼，因为它缺少测试。没有测试的代码不值得信任。 Django 最初开发者之一的 Jacob Kaplan-Moss 说过：“项目规划时没有包含测试是不科学的。”

其他的开发者希望在正式使用你的代码前看到它通过了测试，这是你需要写测试的另一个重要原因。

#### 测试有利于团队协作

前面的几点都是从单人开发的角度来说的。复杂的应用可能由团队维护。测试的存在保证了协作者不会不小心破坏了了你的代码（也保证你不会不小心弄坏他们的）。如果你想作为一个 Django 程序员谋生的话，你必须擅长编写测试！

## 基础测试策略

有好几种不同的方法可以写测试。

一些程序员遵循一种称为“ [测试驱动开发](https://en.wikipedia.org/wiki/Test-driven_development) ”的准则；他们实际上在编写代码之前先编写测试。这看起来可能违反直觉，但实际上它与大多数人经常做的事情类似：描述一个问题，然后编写一些代码来解决它。测试驱动开发将问题形式化为 Python 测试用例。

更普遍的情况是，一个刚接触自动化测试的新手更倾向于先写代码，然后再写测试。虽然提前写测试可能更好，但是晚点写起码也比没有强。

有时候很难决定从哪里开始下手写测试。如果你才写了几千行 Python 代码，选择从哪里开始写测试确实不怎么简单。如果是这种情况，那么在你下次修改代码（比如加新功能，或者修复 Bug）之前写个测试是比较合理且有效的。

所以，我们现在就开始写吧。

## 开始写我们的第一个测试

### 首先得有个 Bug

幸运的是，我们的 `polls` 应用现在就有一个小 bug 需要被修复：我们的要求是如果 Question 是在一天之内发布的， `Question.was_published_recently()` 方法将会返回 `True` ，然而现在这个方法在 `Question` 的 `pub_date` 字段比当前时间还晚时也会返回 True（这是个 Bug）。

Confirm the bug by using the :cli:`shell` to check the method on a question
whose date lies in the future:

$ python manage.py shell

```pycon
>>> import datetime
>>> from django.utils import timezone
>>> # create a Question instance with pub_date 30 days in the future
>>> future_question = Question(pub_date=timezone.now() + datetime.timedelta(days=30))
>>> # was it published recently?
>>> future_question.was_published_recently()
True
```

因为将来发生的是肯定不是最近发生的，所以代码明显是错误的。

### 创建一个测试来暴露这个 bug

What we've just done in the :cli:`shell` to test for the problem is exactly
what we can do in an automated test, so let's turn that into an automated test.

按照惯例，Django 应用的测试应该写在应用的 `tests.py` 文件里。测试系统会自动的在所有文件里寻找并执行以 `test` 开头的测试函数。

将下面的代码写入 `polls` 应用里的 `tests.py` 文件内：

`polls/tests.py`

```python
import datetime

from django.test import TestCase
from django.utils import timezone

from .models import Question

 
class QuestionModelTests(TestCase):
    def test_was_published_recently_with_future_question(self):
        """
        was_published_recently() returns False for questions whose pub_date
        is in the future.
        """
        time = timezone.now() + datetime.timedelta(days=30)
        future_question = Question(pub_date=time)
        self.assertIs(future_question.was_published_recently(), False)
```

我们创建了一个 `django.test.TestCase` 的子类，并添加了一个方法，此方法创建一个 `pub_date` 时未来某天的 `Question` 实例。然后检查它的 `was_published_recently()` 方法的返回值——它 应该 是 False。

### 运行测试

在终端中，我们通过输入以下代码运行测试:

$ python manage.py test polls

你将看到类似以下的内容：

```bash
Creating test database for alias 'default'...
System check identified no issues (0 silenced).
F
======================================================================
FAIL: test_was_published_recently_with_future_question (polls.tests.QuestionModelTests)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/path/to/djangotutorial/polls/tests.py", line 16, in test_was_published_recently_with_future_question
    self.assertIs(future_question.was_published_recently(), False)
AssertionError: True is not False

----------------------------------------------------------------------
Ran 1 test in 0.001s

FAILED (failures=1)
Destroying test database for alias 'default'...
```

**不一样的错误？**

若在此处你得到了一个 `NameError` 错误，你可能漏了 [第二步](https://docs.djangoproject.com/zh-hans/6.0/intro/tutorial05/tutorial02.html#tutorial02-import-timezone) 中将 `datetime` 和 `timezone` 导入 `polls/model.py` 的步骤。复制这些语句，然后试着重新运行测试。

发生了什么呢？以下是自动化测试的运行过程：

- `python manage.py test polls`  将会寻找  `polls` 应用里的测试代码

- 它找到了 `django.test.TestCase` 的一个子类

- 它创建一个特殊的数据库供测试使用

- 它在类中寻找测试方法——以 `test` 开头的方法。

- 在  `test_was_published_recently_with_future_question` 方法中，它创建了一个 `pub_date` 值为 30 天后的 `Question` 实例。

- 接着使用 `assertIs()` 方法，发现 `was_published_recently()` 返回了 `True`，而我们期望它返回 `False`。

测试系统通知我们哪些测试样例失败了，和造成测试失败的代码所在的行号。

### 修复这个 bug

我们早已知道，当 `pub_date` 为未来某天时， `Question.was_published_recently()` 应该返回 `False`。我们修改 `models.py` 里的方法，让它只在日期是过去式的时候才返回 `True`：

`polls/models.py`

```python
def was_published_recently(self):
    now = timezone.now()
    return now - datetime.timedelta(days=1) <= self.pub_date <= now
```

然后再次运行测试：

```pytb
Creating test database for alias 'default'...
System check identified no issues (0 silenced).
.
----------------------------------------------------------------------
Ran 1 test in 0.001s

OK
Destroying test database for alias 'default'...
```

发现 bug 后，我们编写了能够暴露这个 bug 的自动化测试。在修复 bug 之后，我们的代码顺利的通过了测试。

将来，我们的应用可能会出现其他的问题，但是我们可以肯定的是，一定不会再次出现这个 bug，因为只要运行一遍测试，就会立刻收到警告。我们可以认为应用的这一小部分代码永远是安全的。

### 更全面的测试

我们已经搞定一小部分了，现在可以考虑全面的测试 `was_published_recently()` 这个方法以确定它的安全性，然后就可以把这个方法稳定下来了。事实上，在修复一个 bug 时不小心引入另一个 bug 会是非常令人尴尬的。

我们在上次写的类里再增加两个测试，来更全面的测试这个方法：

`polls/tests.py`

```python
def test_was_published_recently_with_old_question(self):
    """
    was_published_recently() returns False for questions whose pub_date
    is older than 1 day.
    """
    time = timezone.now() - datetime.timedelta(days=1, seconds=1)
    old_question = Question(pub_date=time)
    self.assertIs(old_question.was_published_recently(), False)

 
def test_was_published_recently_with_recent_question(self):
    """
    was_published_recently() returns True for questions whose pub_date
    is within the last day.
    """
    time = timezone.now() - datetime.timedelta(hours=23, minutes=59, seconds=59)
    recent_question = Question(pub_date=time)
    self.assertIs(recent_question.was_published_recently(), True)
```

现在，我们有三个测试来确保 `Question.was_published_recently()` 方法对于过去，最近，和将来的三种情况都返回正确的值。

再次申明，尽管  `polls`  现在是个小型的应用，但是无论它以后变得到多么复杂，无论他和其他代码如何交互，我们可以在一定程度上保证我们为之编写测试的方法将按照预期的方式运行。

## 测试视图

我们的投票应用对所有问题都一视同仁：它将会发布所有的问题，也包括那些 `pub_date` 字段值是未来的问题。我们应该改善这一点。如果 `pub_date` 设置为未来某天，这应该被解释为这个问题将在所填写的时间点才被发布，而在之前是不可见的。

### 针对视图的测试

为了修复上述 bug ，我们这次先编写测试，然后再去改代码。事实上，这是一个「测试驱动」开发模式的实例，但其实这两者的顺序不太重要。

在我们的第一个测试中，我们关注代码的内部行为。我们通过模拟用户使用浏览器访问被测试的应用来检查代码行为是否符合预期。

在我们动手之前，先看看需要用到的工具们。

### Django 测试工具之 Client

Django provides a test `Client` to simulate a user
interacting with the code at the view level. We can use it in `tests.py`
or even in the :cli:`shell`.

We will start again with the :cli:`shell`, where we need to do a couple of
things that won't be necessary in `tests.py`. The first is to set up the test
environment in the :cli:`shell`:

$ python manage.py shell

```pycon
>>> from django.test.utils import setup_test_environment
>>> setup_test_environment()
```

`setup_test_environment()` 安装了一个模板渲染器，这将使我们能够检查响应上的一些额外属性，如 `response.context`，否则将无法使用此功能。请注意，这个方法 不会 建立一个测试数据库，所以下面的内容将针对现有的数据库运行，输出结果可能略有不同，这取决于你已经创建了哪些问题。如果你在 `settings.py` 中的 `TIME_ZONE` 不正确，你可能会得到意外的结果。如果你不记得之前的配置，请在继续之前检查。

接下来，我们需要导入测试客户端类（稍后在 `tests.py` 中，我们将使用 `django.test.TestCase` 类，它自带一个客户端，所以这个步骤不是必需的）：

```pycon
>>> from django.test import Client
>>> # create an instance of the client for our use
>>> client = Client()
```

准备好后，我们可以要求客户端为我们执行一些工作：

```pycon
>>> # get a response from '/'
>>> response = client.get("/")
Not Found: /
>>> # we should expect a 404 from that address; if you instead see an
>>> # "Invalid HTTP_HOST header" error and a 400 response, you probably
>>> # omitted the setup_test_environment() call described earlier.
>>> response.status_code
404
>>> # on the other hand we should expect to find something at '/polls/'
>>> # we'll use 'reverse()' rather than a hardcoded URL
>>> from django.urls import reverse
>>> response = client.get(reverse("polls:index"))
>>> response.status_code
200
>>> response.content
b'\n    <ul>\n    \n        <li><a href="/polls/1/">What's up?</a></li>\n    \n    </ul>\n\n'
>>> response.context["latest_question_list"]
<QuerySet [<Question: What's up?>]>
```

### 改善视图代码

现在的投票列表会显示将来的投票（ `pub_date` 值是未来的某天)。我们来修复这个问题。

在 [教程的第 4 部分](https://docs.djangoproject.com/zh-hans/6.0/intro/tutorial05/tutorial04.html)  里，我们介绍了基于 `ListView` 的视图类：

`polls/views.py`

```python
class IndexView(generic.ListView):
    template_name = "polls/index.html"
    context_object_name = "latest_question_list"

    def get_queryset(self):
        """Return the last five published questions."""
        return Question.objects.order_by("-pub_date")[:5]
```

我们需要改进  `get_queryset()` 方法，让他它能通过将 Question 的 pub_data 属性与 `timezone.now()` 相比较来判断是否应该显示此 Question。首先我们需要一行 import 语句：

`polls/views.py`

```python
from django.utils import timezone
```

然后我们把  `get_queryset`  方法改写成下面这样：

`polls/views.py`

```python
def get_queryset(self):
    """
    Return the last five published questions (not including those set to be
    published in the future).
    """
    return Question.objects.filter(pub_date__lte=timezone.now()).order_by("-pub_date")[
        :5
    ]
```

`Question.objects.filter(pub_date__lte=timezone.now())` 返回一个查询集，其中包含所有 `pub_date` 小于或等于  `timezone.now()` 的 `Question` 对象。

### 测试新视图

Now you can satisfy yourself that this behaves as expected by firing up
`runserver`, loading the site in your browser, creating a few `Question`
entries with dates in the past and future, and checking that only those that
have been published are listed. You don't want to have to do that every single
time you make any change that might affect this - so let's also create a test,
based on our :cli:`shell` session above.

将下面的代码添加到 `polls/tests.py` ：

`polls/tests.py`

```python
from django.urls import reverse
```

然后我们写一个公用的快捷函数用于创建投票问题，再为视图创建一个测试类：

`polls/tests.py`

```python
def create_question(question_text, days):
    """
    Create a question with the given `question_text` and published the
    given number of `days` offset to now (negative for questions published
    in the past, positive for questions that have yet to be published).
    """
    time = timezone.now() + datetime.timedelta(days=days)
    return Question.objects.create(question_text=question_text, pub_date=time)

 
class QuestionIndexViewTests(TestCase):
    def test_no_questions(self):
        """
        If no questions exist, an appropriate message is displayed.
        """
        response = self.client.get(reverse("polls:index"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "No polls are available.")
        self.assertQuerySetEqual(response.context["latest_question_list"], [])

    def test_past_question(self):
        """
        Questions with a pub_date in the past are displayed on the
        index page.
        """
        question = create_question(question_text="Past question.", days=-30)
        response = self.client.get(reverse("polls:index"))
        self.assertQuerySetEqual(
            response.context["latest_question_list"],
            [question],
        )

    def test_future_question(self):
        """
        Questions with a pub_date in the future aren't displayed on
        the index page.
        """
        create_question(question_text="Future question.", days=30)
        response = self.client.get(reverse("polls:index"))
        self.assertContains(response, "No polls are available.")
        self.assertQuerySetEqual(response.context["latest_question_list"], [])

    def test_future_question_and_past_question(self):
        """
        Even if both past and future questions exist, only past questions
        are displayed.
        """
        question = create_question(question_text="Past question.", days=-30)
        create_question(question_text="Future question.", days=30)
        response = self.client.get(reverse("polls:index"))
        self.assertQuerySetEqual(
            response.context["latest_question_list"],
            [question],
        )

    def test_two_past_questions(self):
        """
        The questions index page may display multiple questions.
        """
        question1 = create_question(question_text="Past question 1.", days=-30)
        question2 = create_question(question_text="Past question 2.", days=-5)
        response = self.client.get(reverse("polls:index"))
        self.assertQuerySetEqual(
            response.context["latest_question_list"],
            [question2, question1],
        )
```

让我们更详细地看下以上这些内容。

首先是一个快捷函数 `create_question`，它封装了创建投票的流程，减少了重复代码。

`test_no_questions` 并不创建任何问题，但会检查消息 "No polls are available." 并验证 `latest_question_list` 是否为空。注意，`django.test.TestCase` 类提供了一些额外的断言方法。在这些示例中，我们使用了 `assertContains()` 和 `assertQuerySetEqual()`。

在 `test_past_question` 方法中，我们创建了一个投票并检查它是否出现在列表中。

在 `test_future_question` 中，我们创建 `pub_date` 在未来某天的投票。数据库会在每次调用测试方法前被重置，所以第一个投票已经没了，所以主页中应该没有任何投票。

剩下的那些也都差不多。实际上，测试就是假装一些管理员的输入，然后通过用户端的表现是否符合预期来判断新加入的改变是否破坏了原有的系统状态。

### 测试 DetailView

我们的工作似乎已经很完美了？不，还有一个问题：就算在发布日期时未来的那些投票不会在目录页 index 里出现，但是如果用户知道或者猜到正确的 URL ，还是可以访问到它们。所以我们得在 `DetailView` 里增加一些约束：

`polls/views.py`

```python
class DetailView(generic.DetailView):
    ...

    def get_queryset(self):
        """
        Excludes any questions that aren't published yet.
        """
        return Question.objects.filter(pub_date__lte=timezone.now())
```

然后，我们应该增加一些测试来检验 `pub_date` 在过去的 `Question` 能够被显示出来，而 `pub_date` 在未来的则不可以：

`polls/tests.py`

```python
class QuestionDetailViewTests(TestCase):
    def test_future_question(self):
        """
        The detail view of a question with a pub_date in the future
        returns a 404 not found.
        """
        future_question = create_question(question_text="Future question.", days=5)
        url = reverse("polls:detail", args=(future_question.id,))
        response = self.client.get(url)
        self.assertEqual(response.status_code, 404)

    def test_past_question(self):
        """
        The detail view of a question with a pub_date in the past
        displays the question's text.
        """
        past_question = create_question(question_text="Past Question.", days=-5)
        url = reverse("polls:detail", args=(past_question.id,))
        response = self.client.get(url)
        self.assertContains(response, past_question.question_text)
```

### 更多的测试思路

我们应该给 `ResultsView` 也增加一个类似的 `get_queryset` 方法，并且为它创建测试。这和我们之前干的差不多，事实上，基本就是重复一遍。

我们还可以通过其他方式来改进应用程序，并在此过程中添加测试。例如，一个没有关联 `Choice` 的 `Question` 被发布到网站上是毫无意义的。因此，我们的视图可以检查这种情况并排除这类 `Question` 对象。我们的测试可以创建一个没有 `Choice` 的 `Question`，然后验证它是否未被发布；同时创建一个类似的但 带有 至少一个 `Choice` 的 `Question`，并验证它 是否 被发布。

也许应该允许已登录的管理员用户查看未发布的 `Question` 条目，但普通访客则不能。重申一次：无论需要添加什么代码来实现这个功能，都应该伴随相应的测试——不论你是先编写测试再让代码通过测试，还是先实现代码逻辑再编写测试来验证它。

在未来的某个时刻，你一定会去查看测试代码，然后开始怀疑：「这么多的测试不会使代码越来越复杂吗？」。别着急，我们马上就会谈到这一点。

## 当需要测试的时候，测试用例越多越好

貌似我们的测试多的快要失去控制了。按照这样发展下去，测试代码就要变得比应用的实际代码还要多了。而且测试代码大多都是重复且不优雅的，特别是在和业务代码比起来的时候，这种感觉更加明显。

**但是这没关系！** 就让测试代码继续肆意增长吧。大部分情况下，你写完一个测试之后就可以忘掉它了。在你继续开发的过程中，它会一直默默无闻地为你做贡献的。

有时测试需要更新。假设我们修改了视图，使得只有带有关联 `Choice` 实例的 `Question` 条目才会被发布。在这种情况下，我们现有的许多测试都会失败——这 正好告诉我们哪些测试需要修改以保持最新状态，从这种程度来说，测试实际上具有自我维护的功能。

最坏的情况是，当你继续开发的时候，发现之前的一些测试现在看来是多余的。但是这也不是什么问题，多做些测试也 不错。

如果你对测试有个整体规划，那么它们就几乎不会变得混乱。下面有几条好的建议：

- 对于每个模型和视图都建立单独的 `TestClass`

- 每个测试方法只测试一个功能

- 给每个测试方法起个能描述其功能的名字

## 深入代码测试

在本教程中，我们仅仅是了解了测试的基础知识。你能做的还有很多，而且世界上有很多有用的工具来帮你完成这些有意义的事。

举个例子，在上述的测试中，我们已经从代码逻辑和视图响应的角度检查了应用的输出，现在你可以从一个更加 "in-browser" 的角度来检查最终渲染出的 HTML 是否符合预期，使用 [Selenium](https://www.selenium.dev/) 可以很轻松的完成这件事。这个工具不仅可以测试 Django 框架里的代码，还可以检查其他部分，比如说你的 JavaScript。它假装成是一个正在和你站点进行交互的浏览器，就好像有个真人在访问网站一样！Django 它提供了 `LiveServerTestCase`  来和 Selenium 这样的工具进行交互。

如果你在开发一个很复杂的应用的话，你也许想在每次提交代码时自动运行测试，也就是我们所说的持续集成  [continuous integration](https://en.wikipedia.org/wiki/Continuous_integration) ，这样就能实现质量控制的自动化，起码是部分自动化。

一个找出代码中未被测试部分的方法是检查代码覆盖率。它有助于找出代码中的薄弱部分和无用部分。如果你无法测试一段代码，通常说明这段代码需要被重构或者删除。想知道代码覆盖率和无用代码的详细信息，查看文档 topics-testing-code-coverage 获取详细信息。

文档 Django 中的测试 里有关于测试的更多信息。

## 接下来要做什么？

如果你想深入了解测试，就去看 Django 中的测试 。

当你已经比较熟悉测试 Django 视图的方法后，就可以继续阅读 [教程第 6 部分](https://docs.djangoproject.com/zh-hans/6.0/intro/tutorial05/tutorial06.html)   ，学习静态文件管理的相关知识。
