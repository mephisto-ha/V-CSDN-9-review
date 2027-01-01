/* 从空文件写到能验收的固件。每一步的 code 是写完后的完整参考，新增行由程序和上一步比对得出 */
const P = [["LED", 13], ["LED", 12], ["按键接地", 2], ["电位器", 14]];
const s1 = `#include <avr/io.h>

int main(void) {
  while (1) {
  }
}
`;
const s2 = `#include <avr/io.h>

int main(void) {
  DDRB |= (1 << PB5);
  PORTB |= (1 << PB5);
  while (1) {
  }
}
`;
const s3 = `#define F_CPU 16000000UL
#include <avr/io.h>
#include <util/delay.h>

int main(void) {
  DDRB |= (1 << PB5);
  while (1) {
    PORTB ^= (1 << PB5);
    _delay_ms(500);
  }
}
`;
const s4 = `#define F_CPU 16000000UL
#include <avr/io.h>
#include <util/delay.h>

#define LED PB5   // 板子上的 D13

static void led_init(void) {
  DDRB |= (1 << LED);
}

static void led_toggle(void) {
  PORTB ^= (1 << LED);
}

int main(void) {
  led_init();
  while (1) {
    led_toggle();
    _delay_ms(500);
  }
}
`;
const s5 = `#define F_CPU 16000000UL
#include <avr/io.h>
#include <util/delay.h>

#define LED PB5   // 板子上的 D13
#define KEY PD2   // 板子上的 D2，另一端接地

static void led_init(void) {
  DDRB |= (1 << LED);
}

static void key_init(void) {
  DDRD &= ~(1 << KEY);
  PORTD |= (1 << KEY);   // 输入模式下写 1，打开内部上拉
}

static uint8_t key_down(void) {
  return (PIND & (1 << KEY)) == 0;
}

int main(void) {
  led_init();
  key_init();
  while (1) {
    if (key_down()) {
      PORTB |= (1 << LED);
    } else {
      PORTB &= ~(1 << LED);
    }
  }
}
`;
const s6 = `#define F_CPU 16000000UL
#include <avr/io.h>
#include <util/delay.h>

#define LED PB5   // 板子上的 D13
#define KEY PD2   // 板子上的 D2，另一端接地

static void led_init(void) {
  DDRB |= (1 << LED);
}

static void led_toggle(void) {
  PORTB ^= (1 << LED);
}

static void key_init(void) {
  DDRD &= ~(1 << KEY);
  PORTD |= (1 << KEY);   // 输入模式下写 1，打开内部上拉
}

static uint8_t key_down(void) {
  return (PIND & (1 << KEY)) == 0;
}

// 从松开变成按下时返回 1，其余时候返回 0
static uint8_t key_pressed(void) {
  static uint8_t last = 0;
  uint8_t now = key_down();
  if (now == last) {
    return 0;
  }
  _delay_ms(20);             // 等触点停止弹跳
  if (key_down() != now) {
    return 0;                // 变回去了，是干扰
  }
  last = now;
  return now;
}

int main(void) {
  led_init();
  key_init();
  while (1) {
    if (key_pressed()) {
      led_toggle();
    }
  }
}
`;
const s7 = s6.replace(`int main(void) {
  led_init();
  key_init();
  while (1) {
    if (key_pressed()) {
      led_toggle();
    }
  }
}
`, `static void uart_init(void) {
  UBRR0 = 103;               // 16 MHz / 16 / 9600 - 1
  UCSR0B = (1 << TXEN0);
}

static void uart_putc(char c) {
  while (!(UCSR0A & (1 << UDRE0))) {
  }
  UDR0 = c;
}

static void uart_puts(const char *s) {
  while (*s) {
    uart_putc(*s++);
  }
}

int main(void) {
  led_init();
  key_init();
  uart_init();
  uart_puts("ready\\r\\n");
  while (1) {
    if (key_pressed()) {
      led_toggle();
      uart_puts((PORTB & (1 << LED)) ? "led=1\\r\\n" : "led=0\\r\\n");
    }
  }
}
`);
const s8 = `#define F_CPU 16000000UL
#include <avr/io.h>
#include <avr/interrupt.h>

#define LED PB5   // D13，每半秒翻转
#define LAMP PB4  // D12，跟着按键走
#define KEY PD2

static volatile uint16_t ticks;   // 中断里改，主循环里读

ISR(TIMER1_COMPA_vect) {
  ticks++;
}

static void timer_init(void) {
  TCCR1B = (1 << WGM12) | (1 << CS11) | (1 << CS10);   // 清零模式，64 分频
  OCR1A = 249;                                         // 250 个计数 = 1 ms
  TIMSK1 = (1 << OCIE1A);
  sei();
}

static uint16_t millis16(void) {
  uint16_t t;
  cli();                     // 16 位变量要分两次读，中间不能被打断
  t = ticks;
  sei();
  return t;
}

int main(void) {
  DDRB |= (1 << LED) | (1 << LAMP);
  PORTD |= (1 << KEY);
  timer_init();

  uint16_t last = 0;
  while (1) {
    uint16_t now = millis16();
    if ((uint16_t)(now - last) >= 500) {
      last += 500;
      PORTB ^= (1 << LED);
    }
    if (PIND & (1 << KEY)) {
      PORTB &= ~(1 << LAMP);
    } else {
      PORTB |= (1 << LAMP);
    }
  }
}
`;
const s9 = `#define F_CPU 16000000UL
#include <avr/io.h>
#include <stdlib.h>

#define ALARM PB4        // D12
#define ON_LEVEL 614     // 3.0 V
#define OFF_LEVEL 573    // 2.8 V

typedef enum { SAFE, HIGH_V } State;

static void adc_init(void) {
  ADMUX = (1 << REFS0);                                          // 参考电压用 5 V，通道 0
  ADCSRA = (1 << ADEN) | (1 << ADPS2) | (1 << ADPS1) | (1 << ADPS0);
}

static uint16_t adc_read(void) {
  ADCSRA |= (1 << ADSC);
  while (ADCSRA & (1 << ADSC)) {
  }
  return ADC;
}

static void uart_init(void) {
  UBRR0 = 103;
  UCSR0B = (1 << TXEN0);
}

static void uart_puts(const char *s) {
  while (*s) {
    while (!(UCSR0A & (1 << UDRE0))) {
    }
    UDR0 = *s++;
  }
}

static void report(uint16_t raw, State s) {
  char buf[6];
  uint16_t mv = (uint32_t)raw * 5000 / 1023;   // 先放大再除，中间要 32 位
  uart_puts("mv=");
  uart_puts(utoa(mv, buf, 10));
  uart_puts(s == HIGH_V ? " alarm=1\\r\\n" : " alarm=0\\r\\n");
}

int main(void) {
  State state = SAFE;
  DDRB |= (1 << ALARM);
  adc_init();
  uart_init();
  while (1) {
    uint16_t raw = adc_read();
    State next = state;
    if (state == SAFE && raw > ON_LEVEL) {
      next = HIGH_V;
    } else if (state == HIGH_V && raw < OFF_LEVEL) {
      next = SAFE;
    }
    if (next != state) {
      state = next;
      if (state == HIGH_V) {
        PORTB |= (1 << ALARM);
      } else {
        PORTB &= ~(1 << ALARM);
      }
      report(raw, state);
    }
  }
}
`;
export const lessons = [
  { t: "空程序", goal: "写出能编译、能一直运行的最小程序。", code: s1, start: "", parts: P, checks: [{ k: "alive" }],
    why: ["单片机上没有操作系统。main 结束以后没有谁来接手，所以主函数最后总是一个死循环。", "avr/io.h 里写着这块芯片每个寄存器的名字。少了它，下一步的 DDRB 就没人认识。"] },
  { t: "点亮一盏灯", goal: "让 D13 输出高电平。", code: s2, parts: P, checks: [{ k: "level", pin: 13, at: 2, v: true }],
    why: ["DDRB 定方向，写 1 是输出。PORTB 定电平，写 1 是高。D13 对应 B 口的第 5 位。", "|= 只改一位。写成 PORTB = (1 << PB5) 灯也会亮，但同一个口上另外七个引脚会被一起清零。"] },
  { t: "闪起来", goal: "D13 亮半秒，灭半秒。", code: s3, parts: P, checks: [{ k: "period", pin: 13, ms: 1000 }],
    why: ["_delay_ms 靠空转计时，要先知道主频。F_CPU 写错一倍，时间就错一倍。", "编译后看“汇编对照”，这一行变成了四条反复执行的指令。等待期间芯片做不了别的事，这是第 8 步要解决的。"] },
  { t: "起名字，拆函数", goal: "行为不变，让代码说人话。", code: s4, parts: P, checks: [{ k: "period", pin: 13, ms: 1000 }],
    why: ["三个月后没人记得 PB5 接的是什么。名字写在一处，换引脚时只改一行。", "static 表示只在这个文件里用。多人合写时，别人也能有自己的 led_init。"] },
  { t: "读一个按键", goal: "按住 D2 的按键，D13 亮；松开就灭。", code: s5, parts: P, checks: [{ k: "follow", key: 2, pin: 13, in: 3 }],
    why: ["按键一端接地。松开时引脚悬空，读到的值会乱跳，所以要打开内部上拉。试着删掉 PORTD 那一行再验收。", "按下读到 0。把“等于 0 才是按下”藏进 key_down，后面的代码就不用再想这件事。"] },
  { t: "按一下只算一次", goal: "每按一次，灯翻转一次。", code: s6, parts: P, checks: [{ k: "once", key: 2, pin: 13 }],
    why: ["金属触点合上时会弹跳几毫秒，程序看到的是连续好几次按下。验收会模拟这种抖动。", "static 局部变量离开函数后还在，用来记住上一次的状态。"] },
  { t: "串口说话", goal: "开机报告 ready，每次翻转报告灯的状态。", code: s7, parts: P, checks: [{ k: "serial", has: "ready", by: 30 }, { k: "serial", has: "led=1", by: 260, press: 2 }, { k: "once", key: 2, pin: 13 }],
    why: ["没有屏幕的设备，串口就是眼睛。出了问题先看它说了什么。", "每送一个字节，要等寄存器空出来再送下一个。少了这个等待，字会丢。"] },
  { t: "用定时器代替等待", goal: "D13 半秒翻转一次，同时 D12 随时跟着按键。", code: s8, parts: P, checks: [{ k: "period", pin: 13, ms: 1000 }, { k: "follow", key: 2, pin: 12, in: 3 }],
    why: ["定时器每 1 毫秒打断一次主程序，把计数加一。主循环不再等待，只看时间到没到，两件事就能同时做。", "ticks 要写 volatile，否则真实的编译器会把它缓存起来，主循环永远看不到变化。删掉它，本页会给出提醒。"] },
  { t: "读电压，带回差", goal: "电压高过 3.0 V 报警，低于 2.8 V 才解除，并从串口报告。", code: s9, parts: P,
    checks: [{ k: "volts", adc: 14, pin: 12, steps: [[1, 0], [3.2, 1], [2.9, 1], [2.5, 0], [2.9, 0]] }, { k: "serial", has: "alarm=1", by: 60 }],
    why: ["只用一个阈值，电压在 3.0 V 附近抖动时，报警会不停开关。两个阈值之间留一段，状态才稳。", "raw * 5000 会超过 65535，所以先转成 32 位再乘。这种错误编译能过，数字悄悄变错。"] },
  { t: "烧到真板子", goal: "导出 HEX，用 avrdude 写进 Uno。", code: s9, parts: P, checks: [{ k: "alive" }], hex: true,
    why: ["点“导出 HEX”，得到的文件和 Arduino IDE 编译出来的是同一种格式。", "仿真里没有的：电源不稳、线接错、引脚电流超限。上电前先量 5 V 和 GND 之间有没有短路，LED 一定串 220 欧以上的电阻。"] },
  { t: "你出验收，AI 写代码", goal: "先把“怎样算做完”写成检查，再把需求交给 AI，用检查来收货。", code: "", parts: P, own: true,
    checks: [{ k: "period", pin: 13, ms: 200 }, { k: "follow", key: 2, pin: 12, in: 3 }, { k: "serial", has: "ready", by: 40 }],
    why: ["到这一步，写代码可以交给 AI。你负责三件事：说清要什么，定出检查，看懂它写的每一行。", "检查没过，就把实测结果原样贴回去。检查过了，再对照前面九步问自己：有没有漏掉 volatile、上拉、溢出、阻塞等待。"] },
].map((x, i, a) => ({ ...x, start: x.start ?? (x.own ? s1 : a[i - 1].code) }));
/* 本步相对起点新增或改动的行号 */
export function added(from, to) {
  const a = from.split("\n"), b = to.split("\n"), n = a.length, m = b.length;
  const d = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const r = new Set();
  for (let i = 0, j = 0; j < m; ) if (i < n && a[i] === b[j]) i++, j++; else if (i < n && d[i + 1][j] >= d[i][j + 1]) i++; else { if (b[j].trim()) r.add(j + 1); j++; }
  return r;
}
/* 给 AI 的需求：范围、接线、验收、规矩 */
export const askAI = (list, extra) => `给 ATmega328P（16 MHz，Arduino Uno）写一份纯 C 固件，单文件 main.c。

接线：
- D13（PB5）、D12（PB4）各接一盏 LED，高电平亮
- D2（PD2）接按键，另一端接地，用内部上拉，按下为低
- A0（ADC0）接电位器，0 到 5 V
${extra ? "\n补充要求：" + extra + "\n" : ""}
验收（会在仿真里逐条自动跑）：
${list.map((x, i) => `${i + 1}. ${x}`).join("\n")}

规矩：
- 只用 avr/io.h、avr/interrupt.h、util/delay.h、stdint.h、stdbool.h、stdlib.h、string.h
- 不用浮点、结构体、printf，不用 Arduino 函数
- 需要同时做两件事时用定时器中断，不要在主循环里长时间 _delay_ms
- 中断和主循环共用的变量加 volatile，超过一个字节的要关中断再读
- 写完后列出你不确定的地方，不要说“应该没问题”`;
