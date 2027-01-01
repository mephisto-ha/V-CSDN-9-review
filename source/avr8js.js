/* avr8js 0.21.2, MIT License, Copyright (c) 2019-2023 Uri Shaked
   https://github.com/wokwi/avr8js
   由上一版的打包产物还原，只改了导出方式，方便离线构建。 */
function ie(t, e) {
  let s = t.dataView.getUint16(93, true);
  t.data[s] = t.pc & 255, t.data[s - 1] = t.pc >> 8 & 255, t.pc22Bits && (t.data[s - 2] = t.pc >> 16 & 255), t.dataView.setUint16(93, s - (t.pc22Bits ? 3 : 2), true), t.data[95] &= 127, t.cycles += 2, t.pc = e;
}
var hs = 256, fs = 128, _t = class {
  constructor(e, s = 8192) {
    this.progMem = e, this.sramBytes = s, this.data = new Uint8Array(this.sramBytes + hs), this.data16 = new Uint16Array(this.data.buffer), this.dataView = new DataView(this.data.buffer), this.progBytes = new Uint8Array(this.progMem.buffer), this.readHooks = [], this.writeHooks = [], this.pendingInterrupts = new Array(fs), this.nextClockEvent = null, this.clockEventPool = [], this.pc22Bits = this.progBytes.length > 131072, this.gpioPorts = /* @__PURE__ */ new Set(), this.gpioByPort = [], this.onWatchdogReset = () => {
    }, this.pc = 0, this.cycles = 0, this.nextInterrupt = -1, this.maxInterrupt = 0, this.reset();
  }
  reset() {
    this.SP = this.data.length - 1, this.pc = 0, this.pendingInterrupts.fill(null), this.nextInterrupt = -1, this.nextClockEvent = null;
  }
  readData(e) {
    return e >= 32 && this.readHooks[e] ? this.readHooks[e](e) : this.data[e];
  }
  writeData(e, s, i = 255) {
    let r = this.writeHooks[e];
    r && r(s, this.data[e], e, i) || (this.data[e] = s);
  }
  get SP() {
    return this.dataView.getUint16(93, true);
  }
  set SP(e) {
    this.dataView.setUint16(93, e, true);
  }
  get SREG() {
    return this.data[95];
  }
  get interruptsEnabled() {
    return !!(this.SREG & 128);
  }
  setInterruptFlag(e) {
    let { flagRegister: s, flagMask: i, enableRegister: r, enableMask: n } = e;
    e.inverseFlag ? this.data[s] &= ~i : this.data[s] |= i, this.data[r] & n && this.queueInterrupt(e);
  }
  updateInterruptEnable(e, s) {
    let { enableMask: i, flagRegister: r, flagMask: n, inverseFlag: o } = e;
    if (s & i) {
      let l = this.data[r] & n;
      (o ? !l : l) && this.queueInterrupt(e);
    } else this.clearInterrupt(e, false);
  }
  queueInterrupt(e) {
    let { address: s } = e;
    this.pendingInterrupts[s] = e, (this.nextInterrupt === -1 || this.nextInterrupt > s) && (this.nextInterrupt = s), s > this.maxInterrupt && (this.maxInterrupt = s);
  }
  clearInterrupt({ address: e, flagRegister: s, flagMask: i }, r = true) {
    r && (this.data[s] &= ~i);
    let { pendingInterrupts: n, maxInterrupt: o } = this;
    if (n[e] && (n[e] = null, this.nextInterrupt === e)) {
      this.nextInterrupt = -1;
      for (let l = e + 1; l <= o; l++) if (n[l]) {
        this.nextInterrupt = l;
        break;
      }
    }
  }
  clearInterruptByFlag(e, s) {
    let { flagRegister: i, flagMask: r } = e;
    s & r && (this.data[i] &= ~r, this.clearInterrupt(e));
  }
  addClockEvent(e, s) {
    let { clockEventPool: i } = this;
    s = this.cycles + Math.max(1, s);
    let r = i.pop(), n = r ?? { cycles: s, callback: e, next: null };
    n.cycles = s, n.callback = e;
    let { nextClockEvent: o } = this, l = null;
    for (; o && o.cycles < s; ) l = o, o = o.next;
    return l ? (l.next = n, n.next = o) : (this.nextClockEvent = n, n.next = o), e;
  }
  updateClockEvent(e, s) {
    return this.clearClockEvent(e) ? (this.addClockEvent(e, s), true) : false;
  }
  clearClockEvent(e) {
    let { nextClockEvent: s } = this;
    if (!s) return false;
    let { clockEventPool: i } = this, r = null;
    for (; s; ) {
      if (s.callback === e) return r ? r.next = s.next : this.nextClockEvent = s.next, i.length < 10 && i.push(s), true;
      r = s, s = s.next;
    }
    return false;
  }
  tick() {
    let { nextClockEvent: e } = this;
    e && e.cycles <= this.cycles && (e.callback(), this.nextClockEvent = e.next, this.clockEventPool.length < 10 && this.clockEventPool.push(e));
    let { nextInterrupt: s } = this;
    if (this.interruptsEnabled && s >= 0) {
      let i = this.pendingInterrupts[s];
      ie(this, i.address), i.constant || this.clearInterrupt(i);
    }
  }
};
function Ot(t) {
  return (t & 65039) === 36864 || (t & 65039) === 37376 || (t & 65038) === 37902 || (t & 65038) === 37900;
}
function re(t) {
  let e = t.progMem[t.pc];
  if ((e & 64512) === 7168) {
    let s = t.data[(e & 496) >> 4], i = t.data[e & 15 | (e & 512) >> 5], r = s + i + (t.data[95] & 1), n = r & 255;
    t.data[(e & 496) >> 4] = n;
    let o = t.data[95] & 192;
    o |= n ? 0 : 2, o |= 128 & n ? 4 : 0, o |= (n ^ i) & (s ^ n) & 128 ? 8 : 0, o |= o >> 2 & 1 ^ o >> 3 & 1 ? 16 : 0, o |= r & 256 ? 1 : 0, o |= 1 & (s & i | i & ~n | ~n & s) ? 32 : 0, t.data[95] = o;
  } else if ((e & 64512) === 3072) {
    let s = t.data[(e & 496) >> 4], i = t.data[e & 15 | (e & 512) >> 5], r = s + i & 255;
    t.data[(e & 496) >> 4] = r;
    let n = t.data[95] & 192;
    n |= r ? 0 : 2, n |= 128 & r ? 4 : 0, n |= (r ^ i) & (r ^ s) & 128 ? 8 : 0, n |= n >> 2 & 1 ^ n >> 3 & 1 ? 16 : 0, n |= s + i & 256 ? 1 : 0, n |= 1 & (s & i | i & ~r | ~r & s) ? 32 : 0, t.data[95] = n;
  } else if ((e & 65280) === 38400) {
    let s = 2 * ((e & 48) >> 4) + 24, i = t.dataView.getUint16(s, true), r = i + (e & 15 | (e & 192) >> 2) & 65535;
    t.dataView.setUint16(s, r, true);
    let n = t.data[95] & 224;
    n |= r ? 0 : 2, n |= 32768 & r ? 4 : 0, n |= ~i & r & 32768 ? 8 : 0, n |= n >> 2 & 1 ^ n >> 3 & 1 ? 16 : 0, n |= ~r & i & 32768 ? 1 : 0, t.data[95] = n, t.cycles++;
  } else if ((e & 64512) === 8192) {
    let s = t.data[(e & 496) >> 4] & t.data[e & 15 | (e & 512) >> 5];
    t.data[(e & 496) >> 4] = s;
    let i = t.data[95] & 225;
    i |= s ? 0 : 2, i |= 128 & s ? 4 : 0, i |= i >> 2 & 1 ^ i >> 3 & 1 ? 16 : 0, t.data[95] = i;
  } else if ((e & 61440) === 28672) {
    let s = t.data[((e & 240) >> 4) + 16] & (e & 15 | (e & 3840) >> 4);
    t.data[((e & 240) >> 4) + 16] = s;
    let i = t.data[95] & 225;
    i |= s ? 0 : 2, i |= 128 & s ? 4 : 0, i |= i >> 2 & 1 ^ i >> 3 & 1 ? 16 : 0, t.data[95] = i;
  } else if ((e & 65039) === 37893) {
    let s = t.data[(e & 496) >> 4], i = s >>> 1 | 128 & s;
    t.data[(e & 496) >> 4] = i;
    let r = t.data[95] & 224;
    r |= i ? 0 : 2, r |= 128 & i ? 4 : 0, r |= s & 1, r |= r >> 2 & 1 ^ r & 1 ? 8 : 0, r |= r >> 2 & 1 ^ r >> 3 & 1 ? 16 : 0, t.data[95] = r;
  } else if ((e & 65423) === 38024) t.data[95] &= ~(1 << ((e & 112) >> 4));
  else if ((e & 65032) === 63488) {
    let s = e & 7, i = (e & 496) >> 4;
    t.data[i] = ~(1 << s) & t.data[i] | (t.data[95] >> 6 & 1) << s;
  } else if ((e & 64512) === 62464) t.data[95] & 1 << (e & 7) || (t.pc = t.pc + (((e & 504) >> 3) - (e & 512 ? 64 : 0)), t.cycles++);
  else if ((e & 64512) === 61440) t.data[95] & 1 << (e & 7) && (t.pc = t.pc + (((e & 504) >> 3) - (e & 512 ? 64 : 0)), t.cycles++);
  else if ((e & 65423) === 37896) t.data[95] |= 1 << ((e & 112) >> 4);
  else if ((e & 65032) === 64e3) {
    let s = t.data[(e & 496) >> 4], i = e & 7;
    t.data[95] = t.data[95] & 191 | (s >> i & 1 ? 64 : 0);
  } else if ((e & 65038) === 37902) {
    let s = t.progMem[t.pc + 1] | (e & 1) << 16 | (e & 496) << 13, i = t.pc + 2, r = t.dataView.getUint16(93, true), { pc22Bits: n } = t;
    t.data[r] = 255 & i, t.data[r - 1] = i >> 8 & 255, n && (t.data[r - 2] = i >> 16 & 255), t.dataView.setUint16(93, r - (n ? 3 : 2), true), t.pc = s - 1, t.cycles += n ? 4 : 3;
  } else if ((e & 65280) === 38912) {
    let s = e & 248, i = e & 7, r = t.readData((s >> 3) + 32), n = 1 << i;
    t.writeData((s >> 3) + 32, r & ~n, n);
  } else if ((e & 65039) === 37888) {
    let s = (e & 496) >> 4, i = 255 - t.data[s];
    t.data[s] = i;
    let r = t.data[95] & 225 | 1;
    r |= i ? 0 : 2, r |= 128 & i ? 4 : 0, r |= r >> 2 & 1 ^ r >> 3 & 1 ? 16 : 0, t.data[95] = r;
  } else if ((e & 64512) === 5120) {
    let s = t.data[(e & 496) >> 4], i = t.data[e & 15 | (e & 512) >> 5], r = s - i, n = t.data[95] & 192;
    n |= r ? 0 : 2, n |= 128 & r ? 4 : 0, n |= ((s ^ i) & (s ^ r) & 128) !== 0 ? 8 : 0, n |= n >> 2 & 1 ^ n >> 3 & 1 ? 16 : 0, n |= i > s ? 1 : 0, n |= 1 & (~s & i | i & r | r & ~s) ? 32 : 0, t.data[95] = n;
  } else if ((e & 64512) === 1024) {
    let s = t.data[(e & 496) >> 4], i = t.data[e & 15 | (e & 512) >> 5], r = t.data[95], n = s - i - (r & 1);
    r = r & 192 | (!n && r >> 1 & 1 ? 2 : 0) | (i + (r & 1) > s ? 1 : 0), r |= 128 & n ? 4 : 0, r |= (s ^ i) & (s ^ n) & 128 ? 8 : 0, r |= r >> 2 & 1 ^ r >> 3 & 1 ? 16 : 0, r |= 1 & (~s & i | i & n | n & ~s) ? 32 : 0, t.data[95] = r;
  } else if ((e & 61440) === 12288) {
    let s = t.data[((e & 240) >> 4) + 16], i = e & 15 | (e & 3840) >> 4, r = s - i, n = t.data[95] & 192;
    n |= r ? 0 : 2, n |= 128 & r ? 4 : 0, n |= (s ^ i) & (s ^ r) & 128 ? 8 : 0, n |= n >> 2 & 1 ^ n >> 3 & 1 ? 16 : 0, n |= i > s ? 1 : 0, n |= 1 & (~s & i | i & r | r & ~s) ? 32 : 0, t.data[95] = n;
  } else if ((e & 64512) === 4096) {
    if (t.data[(e & 496) >> 4] === t.data[e & 15 | (e & 512) >> 5]) {
      let s = t.progMem[t.pc + 1], i = Ot(s) ? 2 : 1;
      t.pc += i, t.cycles += i;
    }
  } else if ((e & 65039) === 37898) {
    let s = t.data[(e & 496) >> 4], i = s - 1;
    t.data[(e & 496) >> 4] = i;
    let r = t.data[95] & 225;
    r |= i ? 0 : 2, r |= 128 & i ? 4 : 0, r |= s === 128 ? 8 : 0, r |= r >> 2 & 1 ^ r >> 3 & 1 ? 16 : 0, t.data[95] = r;
  } else if (e === 38169) {
    let s = t.pc + 1, i = t.dataView.getUint16(93, true), r = t.data[92];
    t.data[i] = s & 255, t.data[i - 1] = s >> 8 & 255, t.data[i - 2] = s >> 16 & 255, t.dataView.setUint16(93, i - 3, true), t.pc = (r << 16 | t.dataView.getUint16(30, true)) - 1, t.cycles += 3;
  } else if (e === 37913) {
    let s = t.data[92];
    t.pc = (s << 16 | t.dataView.getUint16(30, true)) - 1, t.cycles++;
  } else if (e === 38360) {
    let s = t.data[91];
    t.data[0] = t.progBytes[s << 16 | t.dataView.getUint16(30, true)], t.cycles += 2;
  } else if ((e & 65039) === 36870) {
    let s = t.data[91];
    t.data[(e & 496) >> 4] = t.progBytes[s << 16 | t.dataView.getUint16(30, true)], t.cycles += 2;
  } else if ((e & 65039) === 36871) {
    let s = t.data[91], i = t.dataView.getUint16(30, true);
    t.data[(e & 496) >> 4] = t.progBytes[s << 16 | i], t.dataView.setUint16(30, i + 1, true), i === 65535 && (t.data[91] = (s + 1) % (t.progBytes.length >> 16)), t.cycles += 2;
  } else if ((e & 64512) === 9216) {
    let s = t.data[(e & 496) >> 4] ^ t.data[e & 15 | (e & 512) >> 5];
    t.data[(e & 496) >> 4] = s;
    let i = t.data[95] & 225;
    i |= s ? 0 : 2, i |= 128 & s ? 4 : 0, i |= i >> 2 & 1 ^ i >> 3 & 1 ? 16 : 0, t.data[95] = i;
  } else if ((e & 65416) === 776) {
    let s = t.data[((e & 112) >> 4) + 16], i = t.data[(e & 7) + 16], r = s * i << 1;
    t.dataView.setUint16(0, r, true), t.data[95] = t.data[95] & 252 | (65535 & r ? 0 : 2) | (s * i & 32768 ? 1 : 0), t.cycles++;
  } else if ((e & 65416) === 896) {
    let s = t.dataView.getInt8(((e & 112) >> 4) + 16), i = t.dataView.getInt8((e & 7) + 16), r = s * i << 1;
    t.dataView.setInt16(0, r, true), t.data[95] = t.data[95] & 252 | (65535 & r ? 0 : 2) | (s * i & 32768 ? 1 : 0), t.cycles++;
  } else if ((e & 65416) === 904) {
    let s = t.dataView.getInt8(((e & 112) >> 4) + 16), i = t.data[(e & 7) + 16], r = s * i << 1;
    t.dataView.setInt16(0, r, true), t.data[95] = t.data[95] & 252 | (65535 & r ? 2 : 0) | (s * i & 32768 ? 1 : 0), t.cycles++;
  } else if (e === 38153) {
    let s = t.pc + 1, i = t.dataView.getUint16(93, true), { pc22Bits: r } = t;
    t.data[i] = s & 255, t.data[i - 1] = s >> 8 & 255, r && (t.data[i - 2] = s >> 16 & 255), t.dataView.setUint16(93, i - (r ? 3 : 2), true), t.pc = t.dataView.getUint16(30, true) - 1, t.cycles += r ? 3 : 2;
  } else if (e === 37897) t.pc = t.dataView.getUint16(30, true) - 1, t.cycles++;
  else if ((e & 63488) === 45056) {
    let s = t.readData((e & 15 | (e & 1536) >> 5) + 32);
    t.data[(e & 496) >> 4] = s;
  } else if ((e & 65039) === 37891) {
    let s = t.data[(e & 496) >> 4], i = s + 1 & 255;
    t.data[(e & 496) >> 4] = i;
    let r = t.data[95] & 225;
    r |= i ? 0 : 2, r |= 128 & i ? 4 : 0, r |= s === 127 ? 8 : 0, r |= r >> 2 & 1 ^ r >> 3 & 1 ? 16 : 0, t.data[95] = r;
  } else if ((e & 65038) === 37900) t.pc = (t.progMem[t.pc + 1] | (e & 1) << 16 | (e & 496) << 13) - 1, t.cycles += 2;
  else if ((e & 65039) === 37382) {
    let s = (e & 496) >> 4, i = t.data[s], r = t.readData(t.dataView.getUint16(30, true));
    t.writeData(t.dataView.getUint16(30, true), r & 255 - i), t.data[s] = r;
  } else if ((e & 65039) === 37381) {
    let s = (e & 496) >> 4, i = t.data[s], r = t.readData(t.dataView.getUint16(30, true));
    t.writeData(t.dataView.getUint16(30, true), r | i), t.data[s] = r;
  } else if ((e & 65039) === 37383) {
    let s = t.data[(e & 496) >> 4], i = t.readData(t.dataView.getUint16(30, true));
    t.writeData(t.dataView.getUint16(30, true), s ^ i), t.data[(e & 496) >> 4] = i;
  } else if ((e & 61440) === 57344) t.data[((e & 240) >> 4) + 16] = e & 15 | (e & 3840) >> 4;
  else if ((e & 65039) === 36864) {
    t.cycles++;
    let s = t.readData(t.progMem[t.pc + 1]);
    t.data[(e & 496) >> 4] = s, t.pc++;
  } else if ((e & 65039) === 36876) t.cycles++, t.data[(e & 496) >> 4] = t.readData(t.dataView.getUint16(26, true));
  else if ((e & 65039) === 36877) {
    let s = t.dataView.getUint16(26, true);
    t.cycles++, t.data[(e & 496) >> 4] = t.readData(s), t.dataView.setUint16(26, s + 1, true);
  } else if ((e & 65039) === 36878) {
    let s = t.dataView.getUint16(26, true) - 1;
    t.dataView.setUint16(26, s, true), t.cycles++, t.data[(e & 496) >> 4] = t.readData(s);
  } else if ((e & 65039) === 32776) t.cycles++, t.data[(e & 496) >> 4] = t.readData(t.dataView.getUint16(28, true));
  else if ((e & 65039) === 36873) {
    let s = t.dataView.getUint16(28, true);
    t.cycles++, t.data[(e & 496) >> 4] = t.readData(s), t.dataView.setUint16(28, s + 1, true);
  } else if ((e & 65039) === 36874) {
    let s = t.dataView.getUint16(28, true) - 1;
    t.dataView.setUint16(28, s, true), t.cycles++, t.data[(e & 496) >> 4] = t.readData(s);
  } else if ((e & 53768) === 32776 && e & 7 | (e & 3072) >> 7 | (e & 8192) >> 8) t.cycles++, t.data[(e & 496) >> 4] = t.readData(t.dataView.getUint16(28, true) + (e & 7 | (e & 3072) >> 7 | (e & 8192) >> 8));
  else if ((e & 65039) === 32768) t.cycles++, t.data[(e & 496) >> 4] = t.readData(t.dataView.getUint16(30, true));
  else if ((e & 65039) === 36865) {
    let s = t.dataView.getUint16(30, true);
    t.cycles++, t.data[(e & 496) >> 4] = t.readData(s), t.dataView.setUint16(30, s + 1, true);
  } else if ((e & 65039) === 36866) {
    let s = t.dataView.getUint16(30, true) - 1;
    t.dataView.setUint16(30, s, true), t.cycles++, t.data[(e & 496) >> 4] = t.readData(s);
  } else if ((e & 53768) === 32768 && e & 7 | (e & 3072) >> 7 | (e & 8192) >> 8) t.cycles++, t.data[(e & 496) >> 4] = t.readData(t.dataView.getUint16(30, true) + (e & 7 | (e & 3072) >> 7 | (e & 8192) >> 8));
  else if (e === 38344) t.data[0] = t.progBytes[t.dataView.getUint16(30, true)], t.cycles += 2;
  else if ((e & 65039) === 36868) t.data[(e & 496) >> 4] = t.progBytes[t.dataView.getUint16(30, true)], t.cycles += 2;
  else if ((e & 65039) === 36869) {
    let s = t.dataView.getUint16(30, true);
    t.data[(e & 496) >> 4] = t.progBytes[s], t.dataView.setUint16(30, s + 1, true), t.cycles += 2;
  } else if ((e & 65039) === 37894) {
    let s = t.data[(e & 496) >> 4], i = s >>> 1;
    t.data[(e & 496) >> 4] = i;
    let r = t.data[95] & 224;
    r |= i ? 0 : 2, r |= s & 1, r |= r >> 2 & 1 ^ r & 1 ? 8 : 0, r |= r >> 2 & 1 ^ r >> 3 & 1 ? 16 : 0, t.data[95] = r;
  } else if ((e & 64512) === 11264) t.data[(e & 496) >> 4] = t.data[e & 15 | (e & 512) >> 5];
  else if ((e & 65280) === 256) {
    let s = 2 * (e & 15), i = 2 * ((e & 240) >> 4);
    t.data[i] = t.data[s], t.data[i + 1] = t.data[s + 1];
  } else if ((e & 64512) === 39936) {
    let s = t.data[(e & 496) >> 4] * t.data[e & 15 | (e & 512) >> 5];
    t.dataView.setUint16(0, s, true), t.data[95] = t.data[95] & 252 | (65535 & s ? 0 : 2) | (32768 & s ? 1 : 0), t.cycles++;
  } else if ((e & 65280) === 512) {
    let s = t.dataView.getInt8(((e & 240) >> 4) + 16) * t.dataView.getInt8((e & 15) + 16);
    t.dataView.setInt16(0, s, true), t.data[95] = t.data[95] & 252 | (65535 & s ? 0 : 2) | (32768 & s ? 1 : 0), t.cycles++;
  } else if ((e & 65416) === 768) {
    let s = t.dataView.getInt8(((e & 112) >> 4) + 16) * t.data[(e & 7) + 16];
    t.dataView.setInt16(0, s, true), t.data[95] = t.data[95] & 252 | (65535 & s ? 0 : 2) | (32768 & s ? 1 : 0), t.cycles++;
  } else if ((e & 65039) === 37889) {
    let s = (e & 496) >> 4, i = t.data[s], r = 0 - i;
    t.data[s] = r;
    let n = t.data[95] & 192;
    n |= r ? 0 : 2, n |= 128 & r ? 4 : 0, n |= r === 128 ? 8 : 0, n |= n >> 2 & 1 ^ n >> 3 & 1 ? 16 : 0, n |= r ? 1 : 0, n |= 1 & (r | i) ? 32 : 0, t.data[95] = n;
  } else if (e !== 0) {
    if ((e & 64512) === 10240) {
      let s = t.data[(e & 496) >> 4] | t.data[e & 15 | (e & 512) >> 5];
      t.data[(e & 496) >> 4] = s;
      let i = t.data[95] & 225;
      i |= s ? 0 : 2, i |= 128 & s ? 4 : 0, i |= i >> 2 & 1 ^ i >> 3 & 1 ? 16 : 0, t.data[95] = i;
    } else if ((e & 61440) === 24576) {
      let s = t.data[((e & 240) >> 4) + 16] | (e & 15 | (e & 3840) >> 4);
      t.data[((e & 240) >> 4) + 16] = s;
      let i = t.data[95] & 225;
      i |= s ? 0 : 2, i |= 128 & s ? 4 : 0, i |= i >> 2 & 1 ^ i >> 3 & 1 ? 16 : 0, t.data[95] = i;
    } else if ((e & 63488) === 47104) t.writeData((e & 15 | (e & 1536) >> 5) + 32, t.data[(e & 496) >> 4]);
    else if ((e & 65039) === 36879) {
      let s = t.dataView.getUint16(93, true) + 1;
      t.dataView.setUint16(93, s, true), t.data[(e & 496) >> 4] = t.data[s], t.cycles++;
    } else if ((e & 65039) === 37391) {
      let s = t.dataView.getUint16(93, true);
      t.data[s] = t.data[(e & 496) >> 4], t.dataView.setUint16(93, s - 1, true), t.cycles++;
    } else if ((e & 61440) === 53248) {
      let s = (e & 2047) - (e & 2048 ? 2048 : 0), i = t.pc + 1, r = t.dataView.getUint16(93, true), { pc22Bits: n } = t;
      t.data[r] = 255 & i, t.data[r - 1] = i >> 8 & 255, n && (t.data[r - 2] = i >> 16 & 255), t.dataView.setUint16(93, r - (n ? 3 : 2), true), t.pc += s, t.cycles += n ? 3 : 2;
    } else if (e === 38152) {
      let { pc22Bits: s } = t, i = t.dataView.getUint16(93, true) + (s ? 3 : 2);
      t.dataView.setUint16(93, i, true), t.pc = (t.data[i - 1] << 8) + t.data[i] - 1, s && (t.pc |= t.data[i - 2] << 16), t.cycles += s ? 4 : 3;
    } else if (e === 38168) {
      let { pc22Bits: s } = t, i = t.dataView.getUint16(93, true) + (s ? 3 : 2);
      t.dataView.setUint16(93, i, true), t.pc = (t.data[i - 1] << 8) + t.data[i] - 1, s && (t.pc |= t.data[i - 2] << 16), t.cycles += s ? 4 : 3, t.data[95] |= 128;
    } else if ((e & 61440) === 49152) t.pc = t.pc + ((e & 2047) - (e & 2048 ? 2048 : 0)), t.cycles++;
    else if ((e & 65039) === 37895) {
      let s = t.data[(e & 496) >> 4], i = s >>> 1 | (t.data[95] & 1) << 7;
      t.data[(e & 496) >> 4] = i;
      let r = t.data[95] & 224;
      r |= i ? 0 : 2, r |= 128 & i ? 4 : 0, r |= 1 & s ? 1 : 0, r |= r >> 2 & 1 ^ r & 1 ? 8 : 0, r |= r >> 2 & 1 ^ r >> 3 & 1 ? 16 : 0, t.data[95] = r;
    } else if ((e & 64512) === 2048) {
      let s = t.data[(e & 496) >> 4], i = t.data[e & 15 | (e & 512) >> 5], r = t.data[95], n = s - i - (r & 1);
      t.data[(e & 496) >> 4] = n, r = r & 192 | (!n && r >> 1 & 1 ? 2 : 0) | (i + (r & 1) > s ? 1 : 0), r |= 128 & n ? 4 : 0, r |= (s ^ i) & (s ^ n) & 128 ? 8 : 0, r |= r >> 2 & 1 ^ r >> 3 & 1 ? 16 : 0, r |= 1 & (~s & i | i & n | n & ~s) ? 32 : 0, t.data[95] = r;
    } else if ((e & 61440) === 16384) {
      let s = t.data[((e & 240) >> 4) + 16], i = e & 15 | (e & 3840) >> 4, r = t.data[95], n = s - i - (r & 1);
      t.data[((e & 240) >> 4) + 16] = n, r = r & 192 | (!n && r >> 1 & 1 ? 2 : 0) | (i + (r & 1) > s ? 1 : 0), r |= 128 & n ? 4 : 0, r |= (s ^ i) & (s ^ n) & 128 ? 8 : 0, r |= r >> 2 & 1 ^ r >> 3 & 1 ? 16 : 0, r |= 1 & (~s & i | i & n | n & ~s) ? 32 : 0, t.data[95] = r;
    } else if ((e & 65280) === 39424) {
      let s = ((e & 248) >> 3) + 32, i = 1 << (e & 7);
      t.writeData(s, t.readData(s) | i, i), t.cycles++;
    } else if ((e & 65280) === 39168) {
      if (!(t.readData(((e & 248) >> 3) + 32) & 1 << (e & 7))) {
        let i = t.progMem[t.pc + 1], r = Ot(i) ? 2 : 1;
        t.cycles += r, t.pc += r;
      }
    } else if ((e & 65280) === 39680) {
      if (t.readData(((e & 248) >> 3) + 32) & 1 << (e & 7)) {
        let i = t.progMem[t.pc + 1], r = Ot(i) ? 2 : 1;
        t.cycles += r, t.pc += r;
      }
    } else if ((e & 65280) === 38656) {
      let s = 2 * ((e & 48) >> 4) + 24, i = t.dataView.getUint16(s, true), r = e & 15 | (e & 192) >> 2, n = i - r;
      t.dataView.setUint16(s, n, true);
      let o = t.data[95] & 192;
      o |= n ? 0 : 2, o |= 32768 & n ? 4 : 0, o |= i & ~n & 32768 ? 8 : 0, o |= o >> 2 & 1 ^ o >> 3 & 1 ? 16 : 0, o |= r > i ? 1 : 0, o |= 1 & (~i & r | r & n | n & ~i) ? 32 : 0, t.data[95] = o, t.cycles++;
    } else if ((e & 65032) === 64512) {
      if (!(t.data[(e & 496) >> 4] & 1 << (e & 7))) {
        let s = t.progMem[t.pc + 1], i = Ot(s) ? 2 : 1;
        t.cycles += i, t.pc += i;
      }
    } else if ((e & 65032) === 65024) {
      if (t.data[(e & 496) >> 4] & 1 << (e & 7)) {
        let s = t.progMem[t.pc + 1], i = Ot(s) ? 2 : 1;
        t.cycles += i, t.pc += i;
      }
    } else if (e !== 38280) {
      if (e !== 38376) {
        if (e !== 38392) {
          if ((e & 65039) === 37376) {
            let s = t.data[(e & 496) >> 4], i = t.progMem[t.pc + 1];
            t.writeData(i, s), t.pc++, t.cycles++;
          } else if ((e & 65039) === 37388) t.writeData(t.dataView.getUint16(26, true), t.data[(e & 496) >> 4]), t.cycles++;
          else if ((e & 65039) === 37389) {
            let s = t.dataView.getUint16(26, true);
            t.writeData(s, t.data[(e & 496) >> 4]), t.dataView.setUint16(26, s + 1, true), t.cycles++;
          } else if ((e & 65039) === 37390) {
            let s = t.data[(e & 496) >> 4], i = t.dataView.getUint16(26, true) - 1;
            t.dataView.setUint16(26, i, true), t.writeData(i, s), t.cycles++;
          } else if ((e & 65039) === 33288) t.writeData(t.dataView.getUint16(28, true), t.data[(e & 496) >> 4]), t.cycles++;
          else if ((e & 65039) === 37385) {
            let s = t.data[(e & 496) >> 4], i = t.dataView.getUint16(28, true);
            t.writeData(i, s), t.dataView.setUint16(28, i + 1, true), t.cycles++;
          } else if ((e & 65039) === 37386) {
            let s = t.data[(e & 496) >> 4], i = t.dataView.getUint16(28, true) - 1;
            t.dataView.setUint16(28, i, true), t.writeData(i, s), t.cycles++;
          } else if ((e & 53768) === 33288 && e & 7 | (e & 3072) >> 7 | (e & 8192) >> 8) t.writeData(t.dataView.getUint16(28, true) + (e & 7 | (e & 3072) >> 7 | (e & 8192) >> 8), t.data[(e & 496) >> 4]), t.cycles++;
          else if ((e & 65039) === 33280) t.writeData(t.dataView.getUint16(30, true), t.data[(e & 496) >> 4]), t.cycles++;
          else if ((e & 65039) === 37377) {
            let s = t.dataView.getUint16(30, true);
            t.writeData(s, t.data[(e & 496) >> 4]), t.dataView.setUint16(30, s + 1, true), t.cycles++;
          } else if ((e & 65039) === 37378) {
            let s = t.data[(e & 496) >> 4], i = t.dataView.getUint16(30, true) - 1;
            t.dataView.setUint16(30, i, true), t.writeData(i, s), t.cycles++;
          } else if ((e & 53768) === 33280 && e & 7 | (e & 3072) >> 7 | (e & 8192) >> 8) t.writeData(t.dataView.getUint16(30, true) + (e & 7 | (e & 3072) >> 7 | (e & 8192) >> 8), t.data[(e & 496) >> 4]), t.cycles++;
          else if ((e & 64512) === 6144) {
            let s = t.data[(e & 496) >> 4], i = t.data[e & 15 | (e & 512) >> 5], r = s - i;
            t.data[(e & 496) >> 4] = r;
            let n = t.data[95] & 192;
            n |= r ? 0 : 2, n |= 128 & r ? 4 : 0, n |= (s ^ i) & (s ^ r) & 128 ? 8 : 0, n |= n >> 2 & 1 ^ n >> 3 & 1 ? 16 : 0, n |= i > s ? 1 : 0, n |= 1 & (~s & i | i & r | r & ~s) ? 32 : 0, t.data[95] = n;
          } else if ((e & 61440) === 20480) {
            let s = t.data[((e & 240) >> 4) + 16], i = e & 15 | (e & 3840) >> 4, r = s - i;
            t.data[((e & 240) >> 4) + 16] = r;
            let n = t.data[95] & 192;
            n |= r ? 0 : 2, n |= 128 & r ? 4 : 0, n |= (s ^ i) & (s ^ r) & 128 ? 8 : 0, n |= n >> 2 & 1 ^ n >> 3 & 1 ? 16 : 0, n |= i > s ? 1 : 0, n |= 1 & (~s & i | i & r | r & ~s) ? 32 : 0, t.data[95] = n;
          } else if ((e & 65039) === 37890) {
            let s = (e & 496) >> 4, i = t.data[s];
            t.data[s] = (15 & i) << 4 | (240 & i) >>> 4;
          } else if (e === 38312) t.onWatchdogReset();
          else if ((e & 65039) === 37380) {
            let s = (e & 496) >> 4, i = t.data[s], r = t.data[t.dataView.getUint16(30, true)];
            t.data[t.dataView.getUint16(30, true)] = i, t.data[s] = r;
          }
        }
      }
    }
  }
  t.pc = (t.pc + 1) % t.progMem.length, t.cycles++;
}
var st;
(function(t) {
  t[t.AVCC = 0] = "AVCC", t[t.AREF = 1] = "AREF", t[t.Internal1V1 = 2] = "Internal1V1", t[t.Internal2V56 = 3] = "Internal2V56", t[t.Reserved = 4] = "Reserved";
})(st || (st = {}));
var V;
(function(t) {
  t[t.SingleEnded = 0] = "SingleEnded", t[t.Differential = 1] = "Differential", t[t.Constant = 2] = "Constant", t[t.Temperature = 3] = "Temperature";
})(V || (V = {}));
var Me = { 0: { type: V.SingleEnded, channel: 0 }, 1: { type: V.SingleEnded, channel: 1 }, 2: { type: V.SingleEnded, channel: 2 }, 3: { type: V.SingleEnded, channel: 3 }, 4: { type: V.SingleEnded, channel: 4 }, 5: { type: V.SingleEnded, channel: 5 }, 6: { type: V.SingleEnded, channel: 6 }, 7: { type: V.SingleEnded, channel: 7 }, 8: { type: V.Temperature }, 14: { type: V.Constant, voltage: 1.1 }, 15: { type: V.Constant, voltage: 0 } }, xs = { type: V.Constant, voltage: 0 }, ae = { ADMUX: 124, ADCSRA: 122, ADCSRB: 123, ADCL: 120, ADCH: 121, DIDR0: 126, adcInterrupt: 42, numChannels: 8, muxInputMask: 15, muxChannels: Me, adcReferences: [st.AREF, st.AVCC, st.Reserved, st.Internal1V1] }, us = 7, ps = 8, ms = 16, Ee = 64, ne = 128, Cs = 31, gs = 32, Ss = 8, bs = 8, ws = 3, ys = 6, Lt = class {
  constructor(e, s) {
    this.cpu = e, this.config = s, this.channelValues = new Array(this.config.numChannels), this.avcc = 5, this.aref = 5, this.onADCRead = (i) => {
      var r;
      let n = 0;
      switch (i.type) {
        case V.Constant:
          n = i.voltage;
          break;
        case V.SingleEnded:
          n = (r = this.channelValues[i.channel]) !== null && r !== void 0 ? r : 0;
          break;
        case V.Differential:
          n = i.gain * ((this.channelValues[i.positiveChannel] || 0) - (this.channelValues[i.negativeChannel] || 0));
          break;
        case V.Temperature:
          n = 0.378125;
          break;
      }
      let o = n / this.referenceVoltage * 1024, l = Math.min(Math.max(Math.floor(o), 0), 1023);
      this.cpu.addClockEvent(() => this.completeADCRead(l), this.sampleCycles);
    }, this.converting = false, this.conversionCycles = 25, this.ADC = { address: this.config.adcInterrupt, flagRegister: this.config.ADCSRA, flagMask: ms, enableRegister: this.config.ADCSRA, enableMask: ps }, e.writeHooks[s.ADCSRA] = (i, r) => {
      var n;
      if (i & ne && !(r & ne) && (this.conversionCycles = 25), e.data[s.ADCSRA] = i, e.updateInterruptEnable(this.ADC, i), !this.converting && i & Ee) {
        if (!(i & ne)) return this.cpu.addClockEvent(() => this.completeADCRead(0), this.sampleCycles), true;
        let o = this.cpu.data[this.config.ADMUX] & Cs;
        e.data[s.ADCSRB] & Ss && (o |= 32), o &= s.muxInputMask;
        let l = (n = s.muxChannels[o]) !== null && n !== void 0 ? n : xs;
        return this.converting = true, this.onADCRead(l), true;
      }
    };
  }
  completeADCRead(e) {
    let { ADCL: s, ADCH: i, ADMUX: r, ADCSRA: n } = this.config;
    this.converting = false, this.conversionCycles = 13, this.cpu.data[r] & gs ? (this.cpu.data[s] = e << 6 & 255, this.cpu.data[i] = e >> 2) : (this.cpu.data[s] = e & 255, this.cpu.data[i] = e >> 8 & 3), this.cpu.data[n] &= ~Ee, this.cpu.setInterruptFlag(this.ADC);
  }
  get prescaler() {
    let { ADCSRA: e } = this.config;
    switch (this.cpu.data[e] & us) {
      case 0:
      case 1:
        return 2;
      case 2:
        return 4;
      case 3:
        return 8;
      case 4:
        return 16;
      case 5:
        return 32;
      case 6:
        return 64;
      default:
        return 128;
    }
  }
  get referenceVoltageType() {
    var e;
    let { ADMUX: s, adcReferences: i } = this.config, r = this.cpu.data[s] >> ys & ws;
    return i.length > 4 && this.cpu.data[s] & bs && (r |= 4), (e = i[r]) !== null && e !== void 0 ? e : st.Reserved;
  }
  get referenceVoltage() {
    switch (this.referenceVoltageType) {
      case st.AVCC:
        return this.avcc;
      case st.AREF:
        return this.aref;
      case st.Internal1V1:
        return 1.1;
      case st.Internal2V56:
        return 2.56;
      default:
        return this.avcc;
    }
  }
  get sampleCycles() {
    return this.conversionCycles * this.prescaler;
  }
};
var Is = 2, Ts = 4, As = 8, vs = 16, ks = 32, Ti = Is | Ts | As | vs | ks;
var Be = { EICR: 105, EIMSK: 61, EIFR: 60, index: 0, iscOffset: 0, interrupt: 2 }, De = { EICR: 105, EIMSK: 61, EIFR: 60, index: 1, iscOffset: 2, interrupt: 4 }, Ue = { PCIE: 0, PCICR: 104, PCIFR: 59, PCMSK: 107, pinChangeInterrupt: 6, mask: 255, offset: 0 }, Re = { PCIE: 1, PCICR: 104, PCIFR: 59, PCMSK: 108, pinChangeInterrupt: 8, mask: 255, offset: 0 }, _e = { PCIE: 2, PCICR: 104, PCIFR: 59, PCMSK: 109, pinChangeInterrupt: 10, mask: 255, offset: 0 };
var wt = { PIN: 35, DDR: 36, PORT: 37, pinChange: Ue, externalInterrupts: [] }, oe = { PIN: 38, DDR: 39, PORT: 40, pinChange: Re, externalInterrupts: [] }, ut = { PIN: 41, DDR: 42, PORT: 43, pinChange: _e, externalInterrupts: [null, null, Be, De] };
var bt;
(function(t) {
  t[t.Low = 0] = "Low", t[t.High = 1] = "High", t[t.Input = 2] = "Input", t[t.InputPullUp = 3] = "InputPullUp";
})(bt || (bt = {}));
var U;
(function(t) {
  t[t.None = 0] = "None", t[t.Enable = 1] = "Enable", t[t.Set = 2] = "Set", t[t.Clear = 3] = "Clear", t[t.Toggle = 4] = "Toggle";
})(U || (U = {}));
var St;
(function(t) {
  t[t.LowLevel = 0] = "LowLevel", t[t.Change = 1] = "Change", t[t.FallingEdge = 2] = "FallingEdge", t[t.RisingEdge = 3] = "RisingEdge";
})(St || (St = {}));
var Nt = class {
  constructor(e, s) {
    var i, r, n, o;
    this.cpu = e, this.portConfig = s, this.externalClockListeners = [], this.listeners = [], this.pinValue = 0, this.overrideMask = 255, this.overrideValue = 0, this.lastValue = 0, this.lastDdr = 0, this.lastPin = 0, this.openCollector = 0, e.gpioPorts.add(this), e.gpioByPort[s.PORT] = this, e.writeHooks[s.DDR] = (m) => {
      let y = e.data[s.PORT];
      return e.data[s.DDR] = m, this.writeGpio(y, m), this.updatePinRegister(m), true;
    }, e.writeHooks[s.PORT] = (m) => {
      let y = e.data[s.DDR];
      return e.data[s.PORT] = m, this.writeGpio(m, y), this.updatePinRegister(y), true;
    }, e.writeHooks[s.PIN] = (m, y, d, u) => {
      let I = e.data[s.PORT], k = e.data[s.DDR], H = I ^ m & u;
      return e.data[s.PORT] = H, this.writeGpio(H, k), this.updatePinRegister(k), true;
    };
    let { externalInterrupts: l } = s;
    this.externalInts = l.map((m) => m ? { address: m.interrupt, flagRegister: m.EIFR, flagMask: 1 << m.index, enableRegister: m.EIMSK, enableMask: 1 << m.index } : null);
    let f = new Set(l.map((m) => m?.EICR));
    for (let m of f) this.attachInterruptHook(m || 0);
    let h = (r = (i = l.find((m) => m && m.EIMSK)) === null || i === void 0 ? void 0 : i.EIMSK) !== null && r !== void 0 ? r : 0;
    this.attachInterruptHook(h, "mask");
    let c = (o = (n = l.find((m) => m && m.EIFR)) === null || n === void 0 ? void 0 : n.EIFR) !== null && o !== void 0 ? o : 0;
    this.attachInterruptHook(c, "flag");
    let { pinChange: C } = s;
    this.PCINT = C ? { address: C.pinChangeInterrupt, flagRegister: C.PCIFR, flagMask: 1 << C.PCIE, enableRegister: C.PCICR, enableMask: 1 << C.PCIE } : null, this.interrupts = [...this.externalInts, this.PCINT].filter((m) => m !== null), C && (this.attachInterruptHook(C.PCICR, "mask"), this.attachInterruptHook(C.PCIFR, "flag"));
  }
  addListener(e) {
    this.listeners.push(e);
  }
  removeListener(e) {
    this.listeners = this.listeners.filter((s) => s !== e);
  }
  pinState(e) {
    let s = this.cpu.data[this.portConfig.DDR], i = this.cpu.data[this.portConfig.PORT], r = 1 << e, n = i & r ? bt.InputPullUp : bt.Input, o = this.openCollector & r ? n : bt.High;
    return s & r ? this.lastValue & r ? o : bt.Low : n;
  }
  setPin(e, s) {
    let i = 1 << e;
    this.pinValue &= ~i, s && (this.pinValue |= i), this.updatePinRegister(this.cpu.data[this.portConfig.DDR]);
  }
  timerOverridePin(e, s) {
    let { cpu: i, portConfig: r } = this, n = 1 << e;
    if (s === U.None) this.overrideMask |= n, this.overrideValue &= ~n;
    else switch (this.overrideMask &= ~n, s) {
      case U.Enable:
        this.overrideValue &= ~n, this.overrideValue |= i.data[r.PORT] & n;
        break;
      case U.Set:
        this.overrideValue |= n;
        break;
      case U.Clear:
        this.overrideValue &= ~n;
        break;
      case U.Toggle:
        this.overrideValue ^= n;
        break;
    }
    let o = i.data[r.DDR];
    this.writeGpio(i.data[r.PORT], o), this.updatePinRegister(o);
  }
  updatePinRegister(e) {
    var s, i;
    let r = this.pinValue & ~e | this.lastValue & e;
    if (this.cpu.data[this.portConfig.PIN] = r, this.lastPin !== r) {
      for (let n = 0; n < 8; n++) if ((r & 1 << n) !== (this.lastPin & 1 << n)) {
        let o = !!(r & 1 << n);
        this.toggleInterrupt(n, o), (i = (s = this.externalClockListeners)[n]) === null || i === void 0 || i.call(s, o);
      }
      this.lastPin = r;
    }
  }
  toggleInterrupt(e, s) {
    let { cpu: i, portConfig: r, externalInts: n, PCINT: o } = this, { externalInterrupts: l, pinChange: f } = r, h = l[e], c = n[e];
    if (c && h) {
      let { EIMSK: C, index: m, EICR: y, iscOffset: d } = h;
      if (i.data[C] & 1 << m) {
        let u = i.data[y] >> d & 3, I = false;
        switch (c.constant = false, u) {
          case St.LowLevel:
            I = !s, c.constant = true;
            break;
          case St.Change:
            I = true;
            break;
          case St.FallingEdge:
            I = !s;
            break;
          case St.RisingEdge:
            I = s;
            break;
        }
        I ? i.setInterruptFlag(c) : c.constant && i.clearInterrupt(c, true);
      }
    }
    if (f && o && f.mask & 1 << e) {
      let { PCMSK: C } = f;
      i.data[C] & 1 << e + f.offset && i.setInterruptFlag(o);
    }
  }
  attachInterruptHook(e, s = "other") {
    if (!e) return;
    let { cpu: i } = this;
    i.writeHooks[e] = (r) => {
      s !== "flag" && (i.data[e] = r);
      for (let n of i.gpioPorts) {
        for (let o of n.interrupts) s === "mask" && o.enableRegister === e && i.updateInterruptEnable(o, r), s === "flag" && o.flagRegister === e && !o.constant && i.clearInterruptByFlag(o, r);
        n.checkExternalInterrupts();
      }
      return true;
    };
  }
  checkExternalInterrupts() {
    let { cpu: e } = this, { externalInterrupts: s } = this.portConfig;
    for (let i = 0; i < 8; i++) {
      let r = s[i];
      if (!r) continue;
      let n = !!(this.lastPin & 1 << i), { EIFR: o, EIMSK: l, index: f, EICR: h, iscOffset: c, interrupt: C } = r;
      if (!(e.data[l] & 1 << f) || n) continue;
      (e.data[h] >> c & 3) === St.LowLevel && e.queueInterrupt({ address: C, flagRegister: o, flagMask: 1 << f, enableRegister: l, enableMask: 1 << f, constant: true });
    }
  }
  writeGpio(e, s) {
    let i = (e & this.overrideMask | this.overrideValue) & s | e & ~s, r = this.lastValue;
    if (i !== r || s !== this.lastDdr) {
      this.lastValue = i, this.lastDdr = s;
      for (let n of this.listeners) n(i, r);
    }
  }
};
var Ne = { 0: 0, 1: 1, 2: 8, 3: 64, 4: 256, 5: 1024, 6: 0, 7: 0 }, Wt;
(function(t) {
  t[t.FallingEdge = 6] = "FallingEdge", t[t.RisingEdge = 7] = "RisingEdge";
})(Wt || (Wt = {}));
var ce = { TOV: 1, OCFA: 2, OCFB: 4, OCFC: 0, TOIE: 1, OCIEA: 2, OCIEB: 4, OCIEC: 0 }, de = Object.assign({ bits: 8, captureInterrupt: 0, compAInterrupt: 28, compBInterrupt: 30, compCInterrupt: 0, ovfInterrupt: 32, TIFR: 53, OCRA: 71, OCRB: 72, OCRC: 0, ICR: 0, TCNT: 70, TCCRA: 68, TCCRB: 69, TCCRC: 0, TIMSK: 110, dividers: Ne, compPortA: ut.PORT, compPinA: 6, compPortB: ut.PORT, compPinB: 5, compPortC: 0, compPinC: 0, externalClockPort: ut.PORT, externalClockPin: 4 }, ce), he = Object.assign({ bits: 16, captureInterrupt: 20, compAInterrupt: 22, compBInterrupt: 24, compCInterrupt: 0, ovfInterrupt: 26, TIFR: 54, OCRA: 136, OCRB: 138, OCRC: 0, ICR: 134, TCNT: 132, TCCRA: 128, TCCRB: 129, TCCRC: 130, TIMSK: 111, dividers: Ne, compPortA: wt.PORT, compPinA: 1, compPortB: wt.PORT, compPinB: 2, compPortC: 0, compPinC: 0, externalClockPort: ut.PORT, externalClockPin: 5 }, ce), fe = Object.assign({ bits: 8, captureInterrupt: 0, compAInterrupt: 14, compBInterrupt: 16, compCInterrupt: 0, ovfInterrupt: 18, TIFR: 55, OCRA: 179, OCRB: 180, OCRC: 0, ICR: 0, TCNT: 178, TCCRA: 176, TCCRB: 177, TCCRC: 0, TIMSK: 112, dividers: { 0: 0, 1: 1, 2: 8, 3: 32, 4: 64, 5: 128, 6: 256, 7: 1024 }, compPortA: wt.PORT, compPinA: 3, compPortB: ut.PORT, compPinB: 3, compPortC: 0, compPinC: 0, externalClockPort: 0, externalClockPin: 0 }, ce), vt;
(function(t) {
  t[t.Normal = 0] = "Normal", t[t.PWMPhaseCorrect = 1] = "PWMPhaseCorrect", t[t.CTC = 2] = "CTC", t[t.FastPWM = 3] = "FastPWM", t[t.PWMPhaseFrequencyCorrect = 4] = "PWMPhaseFrequencyCorrect", t[t.Reserved = 5] = "Reserved";
})(vt || (vt = {}));
var R;
(function(t) {
  t[t.Max = 0] = "Max", t[t.Top = 1] = "Top", t[t.Bottom = 2] = "Bottom";
})(R || (R = {}));
var P;
(function(t) {
  t[t.Immediate = 0] = "Immediate", t[t.Top = 1] = "Top", t[t.Bottom = 2] = "Bottom";
})(P || (P = {}));
var pt = 1, At = 2, yt = 1, { Normal: xe, PWMPhaseCorrect: ct, CTC: qt, FastPWM: dt, Reserved: le, PWMPhaseFrequencyCorrect: Ft } = vt, Ps = [[xe, 255, P.Immediate, R.Max, 0], [ct, 255, P.Top, R.Bottom, 0], [qt, pt, P.Immediate, R.Max, 0], [dt, 255, P.Bottom, R.Max, 0], [le, 255, P.Immediate, R.Max, 0], [ct, pt, P.Top, R.Bottom, yt], [le, 255, P.Immediate, R.Max, 0], [dt, pt, P.Bottom, R.Top, yt]], Es = [[xe, 65535, P.Immediate, R.Max, 0], [ct, 255, P.Top, R.Bottom, 0], [ct, 511, P.Top, R.Bottom, 0], [ct, 1023, P.Top, R.Bottom, 0], [qt, pt, P.Immediate, R.Max, 0], [dt, 255, P.Bottom, R.Top, 0], [dt, 511, P.Bottom, R.Top, 0], [dt, 1023, P.Bottom, R.Top, 0], [Ft, At, P.Bottom, R.Bottom, 0], [Ft, pt, P.Bottom, R.Bottom, yt], [ct, At, P.Top, R.Bottom, 0], [ct, pt, P.Top, R.Bottom, yt], [qt, At, P.Immediate, R.Max, 0], [le, 65535, P.Immediate, R.Max, 0], [dt, At, P.Bottom, R.Top, yt], [dt, pt, P.Bottom, R.Top, yt]];
function Ms(t) {
  switch (t) {
    case 1:
      return U.Toggle;
    case 2:
      return U.Clear;
    case 3:
      return U.Set;
    default:
      return U.Enable;
  }
}
var Oe = 128, Le = 64, Bs = 32, Vt = class {
  constructor(e, s) {
    if (this.cpu = e, this.config = s, this.MAX = this.config.bits === 16 ? 65535 : 255, this.lastCycle = 0, this.ocrA = 0, this.nextOcrA = 0, this.ocrB = 0, this.nextOcrB = 0, this.hasOCRC = this.config.OCRC > 0, this.ocrC = 0, this.nextOcrC = 0, this.ocrUpdateMode = P.Immediate, this.tovUpdateMode = R.Max, this.icr = 0, this.tcnt = 0, this.tcntNext = 0, this.tcntUpdated = false, this.updateDivider = false, this.countingUp = true, this.divider = 0, this.externalClockRisingEdge = false, this.highByteTemp = 0, this.OVF = { address: this.config.ovfInterrupt, flagRegister: this.config.TIFR, flagMask: this.config.TOV, enableRegister: this.config.TIMSK, enableMask: this.config.TOIE }, this.OCFA = { address: this.config.compAInterrupt, flagRegister: this.config.TIFR, flagMask: this.config.OCFA, enableRegister: this.config.TIMSK, enableMask: this.config.OCIEA }, this.OCFB = { address: this.config.compBInterrupt, flagRegister: this.config.TIFR, flagMask: this.config.OCFB, enableRegister: this.config.TIMSK, enableMask: this.config.OCIEB }, this.OCFC = { address: this.config.compCInterrupt, flagRegister: this.config.TIFR, flagMask: this.config.OCFC, enableRegister: this.config.TIMSK, enableMask: this.config.OCIEC }, this.count = (i = true, r = false) => {
      let { divider: n, lastCycle: o, cpu: l } = this, { cycles: f } = l, h = f - o;
      if (n && h >= n || r) {
        let c = r ? 1 : Math.floor(h / n);
        this.lastCycle += c * n;
        let C = this.tcnt, { timerMode: m, TOP: y } = this, d = m === ct || m === Ft, u = d ? this.phasePwmCount(C, c) : (C + c) % (y + 1), I = C + c > y;
        if (this.tcntUpdated || (this.tcnt = u, d || this.timerUpdated(u, C)), !d) {
          if (m === dt && I) {
            let { compA: k, compB: H } = this;
            k && this.updateCompPin(k, "A", true), H && this.updateCompPin(H, "B", true);
          }
          this.ocrUpdateMode == P.Bottom && I && (this.ocrA = this.nextOcrA, this.ocrB = this.nextOcrB, this.ocrC = this.nextOcrC), I && (this.tovUpdateMode == R.Top || y === this.MAX) && l.setInterruptFlag(this.OVF);
        }
      }
      if (this.tcntUpdated && (this.tcnt = this.tcntNext, this.tcntUpdated = false, (this.tcnt === 0 && this.ocrUpdateMode === P.Bottom || this.tcnt === this.TOP && this.ocrUpdateMode === P.Top) && (this.ocrA = this.nextOcrA, this.ocrB = this.nextOcrB, this.ocrC = this.nextOcrC)), this.updateDivider) {
        let { CS: c } = this, { externalClockPin: C } = this.config, m = this.config.dividers[c];
        this.lastCycle = m ? this.cpu.cycles : 0, this.updateDivider = false, this.divider = m, this.config.externalClockPort && !this.externalClockPort && (this.externalClockPort = this.cpu.gpioByPort[this.config.externalClockPort]), this.externalClockPort && (this.externalClockPort.externalClockListeners[C] = null), m ? l.addClockEvent(this.count, this.lastCycle + m - l.cycles) : this.externalClockPort && (c === Wt.FallingEdge || c === Wt.RisingEdge) && (this.externalClockPort.externalClockListeners[C] = this.externalClockCallback, this.externalClockRisingEdge = c === Wt.RisingEdge);
        return;
      }
      i && n && l.addClockEvent(this.count, this.lastCycle + n - l.cycles);
    }, this.externalClockCallback = (i) => {
      i === this.externalClockRisingEdge && this.count(false, true);
    }, this.updateWGMConfig(), this.cpu.readHooks[s.TCNT] = (i) => (this.count(false), this.config.bits === 16 && (this.cpu.data[i + 1] = this.tcnt >> 8), this.cpu.data[i] = this.tcnt & 255), this.cpu.writeHooks[s.TCNT] = (i) => {
      this.tcntNext = this.highByteTemp << 8 | i, this.countingUp = true, this.tcntUpdated = true, this.cpu.updateClockEvent(this.count, 0), this.divider && this.timerUpdated(this.tcntNext, this.tcntNext);
    }, this.cpu.writeHooks[s.OCRA] = (i) => {
      this.nextOcrA = this.highByteTemp << 8 | i, this.ocrUpdateMode === P.Immediate && (this.ocrA = this.nextOcrA);
    }, this.cpu.writeHooks[s.OCRB] = (i) => {
      this.nextOcrB = this.highByteTemp << 8 | i, this.ocrUpdateMode === P.Immediate && (this.ocrB = this.nextOcrB);
    }, this.hasOCRC && (this.cpu.writeHooks[s.OCRC] = (i) => {
      this.nextOcrC = this.highByteTemp << 8 | i, this.ocrUpdateMode === P.Immediate && (this.ocrC = this.nextOcrC);
    }), this.config.bits === 16) {
      this.cpu.writeHooks[s.ICR] = (n) => {
        this.icr = this.highByteTemp << 8 | n;
      };
      let i = (n) => {
        this.highByteTemp = n;
      }, r = (n, o, l) => (this.highByteTemp = n & this.ocrMask >> 8, e.data[l] = this.highByteTemp, true);
      this.cpu.writeHooks[s.TCNT + 1] = i, this.cpu.writeHooks[s.OCRA + 1] = r, this.cpu.writeHooks[s.OCRB + 1] = r, this.hasOCRC && (this.cpu.writeHooks[s.OCRC + 1] = r), this.cpu.writeHooks[s.ICR + 1] = i;
    }
    e.writeHooks[s.TCCRA] = (i) => (this.cpu.data[s.TCCRA] = i, this.updateWGMConfig(), true), e.writeHooks[s.TCCRB] = (i) => (s.TCCRC || (this.checkForceCompare(i), i &= ~(Oe | Le)), this.cpu.data[s.TCCRB] = i, this.updateDivider = true, this.cpu.clearClockEvent(this.count), this.cpu.addClockEvent(this.count, 0), this.updateWGMConfig(), true), s.TCCRC && (e.writeHooks[s.TCCRC] = (i) => {
      this.checkForceCompare(i);
    }), e.writeHooks[s.TIFR] = (i) => (this.cpu.data[s.TIFR] = i, this.cpu.clearInterruptByFlag(this.OVF, i), this.cpu.clearInterruptByFlag(this.OCFA, i), this.cpu.clearInterruptByFlag(this.OCFB, i), true), e.writeHooks[s.TIMSK] = (i) => {
      this.cpu.updateInterruptEnable(this.OVF, i), this.cpu.updateInterruptEnable(this.OCFA, i), this.cpu.updateInterruptEnable(this.OCFB, i);
    };
  }
  reset() {
    this.divider = 0, this.lastCycle = 0, this.ocrA = 0, this.nextOcrA = 0, this.ocrB = 0, this.nextOcrB = 0, this.ocrC = 0, this.nextOcrC = 0, this.icr = 0, this.tcnt = 0, this.tcntNext = 0, this.tcntUpdated = false, this.countingUp = false, this.updateDivider = true;
  }
  get TCCRA() {
    return this.cpu.data[this.config.TCCRA];
  }
  get TCCRB() {
    return this.cpu.data[this.config.TCCRB];
  }
  get TIMSK() {
    return this.cpu.data[this.config.TIMSK];
  }
  get CS() {
    return this.TCCRB & 7;
  }
  get WGM() {
    let e = this.config.bits === 16 ? 24 : 8;
    return (this.TCCRB & e) >> 1 | this.TCCRA & 3;
  }
  get TOP() {
    switch (this.topValue) {
      case pt:
        return this.ocrA;
      case At:
        return this.icr;
      default:
        return this.topValue;
    }
  }
  get ocrMask() {
    switch (this.topValue) {
      case pt:
      case At:
        return 65535;
      default:
        return this.topValue;
    }
  }
  get debugTCNT() {
    return this.tcnt;
  }
  updateWGMConfig() {
    let { config: e, WGM: s } = this, i = e.bits === 16 ? Es : Ps, r = this.cpu.data[e.TCCRA], [n, o, l, f, h] = i[s];
    this.timerMode = n, this.topValue = o, this.ocrUpdateMode = l, this.tovUpdateMode = f;
    let c = n === dt || n === ct || n === Ft, C = this.compA;
    this.compA = r >> 6 & 3, this.compA === 1 && c && !(h & yt) && (this.compA = 0), !!C != !!this.compA && this.updateCompA(this.compA ? U.Enable : U.None);
    let m = this.compB;
    if (this.compB = r >> 4 & 3, this.compB === 1 && c && (this.compB = 0), !!m != !!this.compB && this.updateCompB(this.compB ? U.Enable : U.None), this.hasOCRC) {
      let y = this.compC;
      this.compC = r >> 2 & 3, this.compC === 1 && c && (this.compC = 0), !!y != !!this.compC && this.updateCompC(this.compC ? U.Enable : U.None);
    }
  }
  phasePwmCount(e, s) {
    let { ocrA: i, ocrB: r, ocrC: n, hasOCRC: o, TOP: l, MAX: f, tcntUpdated: h } = this;
    for (!e && !l && (s = 0, this.ocrUpdateMode === P.Top && (this.ocrA = this.nextOcrA, this.ocrB = this.nextOcrB, this.ocrC = this.nextOcrC)); s > 0; ) this.countingUp ? (e++, e === l && !h && (this.countingUp = false, this.ocrUpdateMode === P.Top && (this.ocrA = this.nextOcrA, this.ocrB = this.nextOcrB, this.ocrC = this.nextOcrC))) : (e--, !e && !h && (this.countingUp = true, this.cpu.setInterruptFlag(this.OVF), this.ocrUpdateMode === P.Bottom && (this.ocrA = this.nextOcrA, this.ocrB = this.nextOcrB, this.ocrC = this.nextOcrC))), h || (e === i && (this.cpu.setInterruptFlag(this.OCFA), this.compA && this.updateCompPin(this.compA, "A")), e === r && (this.cpu.setInterruptFlag(this.OCFB), this.compB && this.updateCompPin(this.compB, "B")), o && e === n && (this.cpu.setInterruptFlag(this.OCFC), this.compC && this.updateCompPin(this.compC, "C"))), s--;
    return e & f;
  }
  timerUpdated(e, s) {
    let { ocrA: i, ocrB: r, ocrC: n, hasOCRC: o } = this, l = s > e;
    ((s < i || l) && e >= i || s < i && l) && (this.cpu.setInterruptFlag(this.OCFA), this.compA && this.updateCompPin(this.compA, "A")), ((s < r || l) && e >= r || s < r && l) && (this.cpu.setInterruptFlag(this.OCFB), this.compB && this.updateCompPin(this.compB, "B")), o && ((s < n || l) && e >= n || s < n && l) && (this.cpu.setInterruptFlag(this.OCFC), this.compC && this.updateCompPin(this.compC, "C"));
  }
  checkForceCompare(e) {
    this.timerMode == vt.FastPWM || this.timerMode == vt.PWMPhaseCorrect || this.timerMode == vt.PWMPhaseFrequencyCorrect || (e & Oe && this.updateCompPin(this.compA, "A"), e & Le && this.updateCompPin(this.compB, "B"), this.config.compPortC && e & Bs && this.updateCompPin(this.compC, "C"));
  }
  updateCompPin(e, s, i = false) {
    let r = U.None, n = e === 3, o = this.countingUp === n;
    switch (this.timerMode) {
      case xe:
      case qt:
        r = Ms(e);
        break;
      case dt:
        e === 1 ? r = i ? U.None : U.Toggle : r = n !== i ? U.Set : U.Clear;
        break;
      case ct:
      case Ft:
        e === 1 ? r = U.Toggle : r = o ? U.Set : U.Clear;
        break;
    }
    r !== U.None && (s === "A" ? this.updateCompA(r) : s === "B" ? this.updateCompB(r) : this.updateCompC(r));
  }
  updateCompA(e) {
    let { compPortA: s, compPinA: i } = this.config, r = this.cpu.gpioByPort[s];
    r?.timerOverridePin(i, e);
  }
  updateCompB(e) {
    let { compPortB: s, compPinB: i } = this.config, r = this.cpu.gpioByPort[s];
    r?.timerOverridePin(i, e);
  }
  updateCompC(e) {
    let { compPortC: s, compPinC: i } = this.config, r = this.cpu.gpioByPort[s];
    r?.timerOverridePin(i, e);
  }
};
var pe = { rxCompleteInterrupt: 36, dataRegisterEmptyInterrupt: 38, txCompleteInterrupt: 40, UCSRA: 192, UCSRB: 193, UCSRC: 194, UBRRL: 196, UBRRH: 197, UDR: 198 }, Ds = 128, Us = 64, We = 32;
var ue = 2, Rs = 1, Fe = ue, _s = 128, Os = 64, Ls = 32, Xt = 16, Qt = 8, ze = 4;
var Ve = ze | Xt | Qt;
var Ns = 32, Ws = 16, Fs = 8, He = 4, Ke = 2;
var Vs = { 5: 31, 6: 63, 7: 127, 8: 255, 9: 255 }, Ht = class {
  constructor(e, s, i) {
    this.cpu = e, this.config = s, this.freqHz = i, this.onByteTransmit = null, this.onLineTransmit = null, this.onRxComplete = null, this.onConfigurationChange = null, this.rxBusyValue = false, this.rxByte = 0, this.lineBuffer = "", this.RXC = { address: this.config.rxCompleteInterrupt, flagRegister: this.config.UCSRA, flagMask: Ds, enableRegister: this.config.UCSRB, enableMask: _s, constant: true }, this.UDRE = { address: this.config.dataRegisterEmptyInterrupt, flagRegister: this.config.UCSRA, flagMask: We, enableRegister: this.config.UCSRB, enableMask: Ls }, this.TXC = { address: this.config.txCompleteInterrupt, flagRegister: this.config.UCSRA, flagMask: Us, enableRegister: this.config.UCSRB, enableMask: Os }, this.reset(), this.cpu.writeHooks[s.UCSRA] = (r, n) => {
      var o;
      return e.data[s.UCSRA] = r & (Rs | ue), e.clearInterruptByFlag(this.TXC, r), (r & Fe) !== (n & Fe) && ((o = this.onConfigurationChange) === null || o === void 0 || o.call(this)), true;
    }, this.cpu.writeHooks[s.UCSRB] = (r, n) => {
      var o;
      return e.updateInterruptEnable(this.RXC, r), e.updateInterruptEnable(this.UDRE, r), e.updateInterruptEnable(this.TXC, r), r & Xt && n & Xt && e.clearInterrupt(this.RXC), r & Qt && !(n & Qt) && e.setInterruptFlag(this.UDRE), e.data[s.UCSRB] = r, (r & Ve) !== (n & Ve) && ((o = this.onConfigurationChange) === null || o === void 0 || o.call(this)), true;
    }, this.cpu.writeHooks[s.UCSRC] = (r) => {
      var n;
      return e.data[s.UCSRC] = r, (n = this.onConfigurationChange) === null || n === void 0 || n.call(this), true;
    }, this.cpu.readHooks[s.UDR] = () => {
      var r;
      let n = (r = Vs[this.bitsPerChar]) !== null && r !== void 0 ? r : 255, o = this.rxByte & n;
      return this.rxByte = 0, this.cpu.clearInterrupt(this.RXC), o;
    }, this.cpu.writeHooks[s.UDR] = (r) => {
      if (this.onByteTransmit && this.onByteTransmit(r), this.onLineTransmit) {
        let n = String.fromCharCode(r);
        n === `
` ? (this.onLineTransmit(this.lineBuffer), this.lineBuffer = "") : this.lineBuffer += n;
      }
      this.cpu.addClockEvent(() => {
        e.setInterruptFlag(this.UDRE), e.setInterruptFlag(this.TXC);
      }, this.cyclesPerChar), this.cpu.clearInterrupt(this.TXC), this.cpu.clearInterrupt(this.UDRE);
    }, this.cpu.writeHooks[s.UBRRH] = (r) => {
      var n;
      return this.cpu.data[s.UBRRH] = r, (n = this.onConfigurationChange) === null || n === void 0 || n.call(this), true;
    }, this.cpu.writeHooks[s.UBRRL] = (r) => {
      var n;
      return this.cpu.data[s.UBRRL] = r, (n = this.onConfigurationChange) === null || n === void 0 || n.call(this), true;
    };
  }
  reset() {
    this.cpu.data[this.config.UCSRA] = We, this.cpu.data[this.config.UCSRB] = 0, this.cpu.data[this.config.UCSRC] = He | Ke, this.rxBusyValue = false, this.rxByte = 0, this.lineBuffer = "";
  }
  get rxBusy() {
    return this.rxBusyValue;
  }
  writeByte(e, s = false) {
    var i;
    let { cpu: r } = this;
    if (this.rxBusyValue || !this.rxEnable) return false;
    if (s) this.rxByte = e, r.setInterruptFlag(this.RXC), (i = this.onRxComplete) === null || i === void 0 || i.call(this);
    else return this.rxBusyValue = true, r.addClockEvent(() => {
      this.rxBusyValue = false, this.writeByte(e, true);
    }, this.cyclesPerChar), true;
  }
  get cyclesPerChar() {
    let e = 1 + this.bitsPerChar + this.stopBits + (this.parityEnabled ? 1 : 0);
    return (this.UBRR + 1) * this.multiplier * e;
  }
  get UBRR() {
    let { UBRRH: e, UBRRL: s } = this.config;
    return this.cpu.data[e] << 8 | this.cpu.data[s];
  }
  get multiplier() {
    return this.cpu.data[this.config.UCSRA] & ue ? 8 : 16;
  }
  get rxEnable() {
    return !!(this.cpu.data[this.config.UCSRB] & Xt);
  }
  get txEnable() {
    return !!(this.cpu.data[this.config.UCSRB] & Qt);
  }
  get baudRate() {
    return Math.floor(this.freqHz / (this.multiplier * (1 + this.UBRR)));
  }
  get bitsPerChar() {
    switch ((this.cpu.data[this.config.UCSRC] & (He | Ke)) >> 1 | this.cpu.data[this.config.UCSRB] & ze) {
      case 0:
        return 5;
      case 1:
        return 6;
      case 2:
        return 7;
      case 3:
        return 8;
      default:
      case 7:
        return 9;
    }
  }
  get stopBits() {
    return this.cpu.data[this.config.UCSRC] & Fs ? 2 : 1;
  }
  get parityEnabled() {
    return !!(this.cpu.data[this.config.UCSRC] & Ns);
  }
  get parityOdd() {
    return !!(this.cpu.data[this.config.UCSRC] & Ws);
  }
};
function w(t, e = 0, s = 31) {
  let i = t.match(/[Rr](\d{1,2})/);
  if (!i) throw "Not a register: " + t;
  let r = parseInt(i[1]);
  if (r < e || r > s) throw "Rd out of range: " + e + "<>" + s;
  return (r & 31) << 4;
}
function j(t, e = 0, s = 31) {
  let i = t.match(/[Rr](\d{1,2})/);
  if (!i) throw "Not a register: " + t;
  let r = parseInt(i[1]);
  if (r < e || r > s) throw "Rd out of range: " + e + "<>" + s;
  let n = r & 15;
  return n |= (r >> 4 & 1) << 9, n;
}
function A(t, e = 0, s = 255) {
  let i = typeof t == "string" ? parseInt(t) : t;
  if (isNaN(i)) throw "constant is not a number.";
  if (i < e || i > s) throw "[Ks] out of range: " + e + "<>" + s;
  return i;
}
function Zt(t, e) {
  if (e < 2) throw "Need at least 2 bits to be signed.";
  if (e > 16) throw "fitTwoC only works on 16bit numbers for now.";
  if (Math.abs(t) > Math.pow(2, e - 1)) throw "Not enough bits for number. (" + t + ", " + e + ")";
  t < 0 && (t = 65535 + t + 1);
  let s = 65535 >> 16 - e;
  return t & s;
}
function kt(t, e, s = 0) {
  if (typeof t == "string") {
    let i = parseInt(t);
    if (isNaN(i)) if (t in e) i = e[t] - s;
    else return NaN;
    t = i;
  }
  return t;
}
function g(t, e = 4) {
  return t = Number(t).toString(16), Array(e + 1).join("0").substr(0, e - t.length) + t;
}
function je(t) {
  switch (t) {
    case "X":
      return 36876;
    case "X+":
      return 36877;
    case "-X":
      return 36878;
    case "Y":
      return 32776;
    case "Y+":
      return 36873;
    case "-Y":
      return 36874;
    case "Z":
      return 32768;
    case "Z+":
      return 36865;
    case "-Z":
      return 36866;
    default:
      throw "Not -?[XYZ]\\+?";
  }
}
function Ge(t) {
  let e = t.match(/([YZ])\+(\d+)/), s = 32768;
  if (e == null) throw "Invalid arguments";
  switch (e[1]) {
    case "Y":
      s |= 8;
      break;
    case "Z":
      break;
    default:
      throw "Not Y or Z with q";
  }
  let i = parseInt(e[2]);
  if (i < 0 || i > 64) throw "q is out of range";
  return s |= (i & 32) << 8 | (i & 24) << 7 | i & 7, s;
}
var gt = (t) => g(37896 | A(t, 0, 7) << 4), B = { ADD(t, e) {
  let s = 3072 | w(t) | j(e);
  return g(s);
}, ADC(t, e) {
  let s = 7168 | w(t) | j(e);
  return g(s);
}, ADIW(t, e) {
  let s = 38400, i = t.match(/[Rr](24|26|28|30)/);
  if (!i) throw "Rd must be 24, 26, 28, or 30";
  let r = parseInt(i[1]);
  r = (r - 24) / 2, s |= (r & 3) << 4;
  let n = A(e, 0, 63);
  return s |= (n & 48) << 2 | n & 15, g(s);
}, AND(t, e) {
  let s = 8192 | w(t) | j(e);
  return g(s);
}, ANDI(t, e) {
  let s = 28672 | w(t, 16, 31) & 240, i = A(e);
  return s |= (i & 240) << 4 | i & 15, g(s);
}, ASR(t) {
  let e = 37893 | w(t);
  return g(e);
}, BCLR(t) {
  let e = 38024, s = A(t, 0, 7);
  return e |= (s & 7) << 4, g(e);
}, BLD(t, e) {
  let s = 63488 | w(t) | A(e, 0, 7) & 7;
  return g(s);
}, BRBC(t, e, s, i) {
  let r = kt(e, i, s + 2);
  if (isNaN(r)) return (o) => B.BRBC(t, e, s, o);
  let n = 62464 | A(t, 0, 7);
  return n |= Zt(A(r >> 1, -64, 63), 7) << 3, g(n);
}, BRBS(t, e, s, i) {
  let r = kt(e, i, s + 2);
  if (isNaN(r)) return (o) => B.BRBS(t, e, s, o);
  let n = 61440 | A(t, 0, 7);
  return n |= Zt(A(r >> 1, -64, 63), 7) << 3, g(n);
}, BRCC(t, e, s, i) {
  return B.BRBC("0", t, s, i);
}, BRCS(t, e, s, i) {
  return B.BRBS("0", t, s, i);
}, BREAK() {
  return "9598";
}, BREQ(t, e, s, i) {
  return B.BRBS("1", t, s, i);
}, BRGE(t, e, s, i) {
  return B.BRBC("4", t, s, i);
}, BRHC(t, e, s, i) {
  return B.BRBC("5", t, s, i);
}, BRHS(t, e, s, i) {
  return B.BRBS("5", t, s, i);
}, BRID(t, e, s, i) {
  return B.BRBC("7", t, s, i);
}, BRIE(t, e, s, i) {
  return B.BRBS("7", t, s, i);
}, BRLO(t, e, s, i) {
  return B.BRBS("0", t, s, i);
}, BRLT(t, e, s, i) {
  return B.BRBS("4", t, s, i);
}, BRMI(t, e, s, i) {
  return B.BRBS("2", t, s, i);
}, BRNE(t, e, s, i) {
  return B.BRBC("1", t, s, i);
}, BRPL(t, e, s, i) {
  return B.BRBC("2", t, s, i);
}, BRSH(t, e, s, i) {
  return B.BRBC("0", t, s, i);
}, BRTC(t, e, s, i) {
  return B.BRBC("6", t, s, i);
}, BRTS(t, e, s, i) {
  return B.BRBS("6", t, s, i);
}, BRVC(t, e, s, i) {
  return B.BRBC("3", t, s, i);
}, BRVS(t, e, s, i) {
  return B.BRBS("3", t, s, i);
}, BSET(t) {
  let e = 37896, s = A(t, 0, 7);
  return e |= (s & 7) << 4, g(e);
}, BST(t, e) {
  let s = 64e3 | w(t) | A(e, 0, 7);
  return g(s);
}, CALL(t, e, s, i) {
  let r = kt(t, i);
  if (isNaN(r)) return [(f) => B.CALL(t, e, s, f), "xxxx"];
  let n = 37902;
  r = A(r, 0, 4194304) >> 1;
  let o = r & 65535, l = r >> 16 & 63;
  return n |= (l & 62) << 3 | l & 1, [g(n), g(o)];
}, CBI(t, e) {
  let s = 38912 | A(t, 0, 31) << 3 | A(e, 0, 7);
  return g(s);
}, CRB(t, e, s, i) {
  let r = A(e);
  return B.ANDI(t.toString(), (~r & 255).toString(), s, i);
}, CLC() {
  return "9488";
}, CLH() {
  return "94d8";
}, CLI() {
  return "94f8";
}, CLN() {
  return "94a8";
}, CLR(t, e, s, i) {
  return B.EOR(t, t, s, i);
}, CLS() {
  return "94c8";
}, CLT() {
  return "94e8";
}, CLV() {
  return "94b8";
}, CLZ() {
  return "9498";
}, COM(t) {
  let e = 37888 | w(t);
  return g(e);
}, CP(t, e) {
  let s = 5120 | w(t) | j(e);
  return g(s);
}, CPC(t, e) {
  let s = 1024 | w(t) | j(e);
  return g(s);
}, CPI(t, e) {
  let s = 12288 | w(t, 16, 31) & 240, i = A(e);
  return s |= (i & 240) << 4 | i & 15, g(s);
}, CPSE(t, e) {
  let s = 4096 | w(t) | j(e);
  return g(s);
}, DEC(t) {
  let e = 37898 | w(t);
  return g(e);
}, DES(t) {
  let e = 37899 | A(t, 0, 15) << 4;
  return g(e);
}, EICALL() {
  return "9519";
}, EIJMP() {
  return "9419";
}, ELPM(t, e) {
  if (typeof t > "u" || t === "") return "95d8";
  {
    let s = 36864 | w(t);
    switch (e) {
      case "Z":
        s |= 6;
        break;
      case "Z+":
        s |= 7;
        break;
      default:
        throw "Bad operand";
    }
    return g(s);
  }
}, EOR(t, e) {
  let s = 9216 | w(t) | j(e);
  return g(s);
}, FMUL(t, e) {
  let s = 776 | w(t, 16, 23) & 112 | j(e, 16, 23) & 7;
  return g(s);
}, FMULS(t, e) {
  let s = 896 | w(t, 16, 23) & 112 | j(e, 16, 23) & 7;
  return g(s);
}, FMULSU(t, e) {
  let s = 904 | w(t, 16, 23) & 112 | j(e, 16, 23) & 7;
  return g(s);
}, ICALL() {
  return "9509";
}, IJMP() {
  return "9409";
}, IN(t, e) {
  let s = 45056 | w(t), i = A(e, 0, 63);
  return s |= (i & 48) << 5 | i & 15, g(s);
}, INC(t) {
  let e = 37891 | w(t);
  return g(e);
}, JMP(t, e, s, i) {
  let r = kt(t, i);
  if (isNaN(r)) return [(f) => B.JMP(t, e, s, f), "xxxx"];
  let n = 37900;
  r = A(r, 0, 4194304) >> 1;
  let o = r & 65535, l = r >> 16 & 63;
  return n |= (l & 62) << 3 | l & 1, [g(n), g(o)];
}, LAC(t, e) {
  if (t !== "Z") throw "First Operand is not Z";
  let s = 37382 | w(e);
  return g(s);
}, LAS(t, e) {
  if (t !== "Z") throw "First Operand is not Z";
  let s = 37381 | w(e);
  return g(s);
}, LAT(t, e) {
  if (t !== "Z") throw "First Operand is not Z";
  let s = 37383 | w(e);
  return g(s);
}, LD(t, e) {
  let s = 0 | w(t) | je(e);
  return g(s);
}, LDD(t, e) {
  let s = 0 | w(t) | Ge(e);
  return g(s);
}, LDI(t, e) {
  let s = 57344 | w(t, 16, 31) & 240, i = A(e);
  return s |= (i & 240) << 4 | i & 15, g(s);
}, LDS(t, e) {
  let s = A(e, 0, 65535), i = 36864 | w(t);
  return [g(i), g(s)];
}, LPM(t, e) {
  if (typeof t > "u" || t === "") return "95c8";
  {
    let s = 36864 | w(t);
    switch (e) {
      case "Z":
        s |= 4;
        break;
      case "Z+":
        s |= 5;
        break;
      default:
        throw "Bad operand";
    }
    return g(s);
  }
}, LSL(t, e, s, i) {
  return B.ADD(t, t, s, i);
}, LSR(t) {
  let e = 37894 | w(t);
  return g(e);
}, MOV(t, e) {
  let s = 11264 | w(t) | j(e);
  return g(s);
}, MOVW(t, e) {
  let s = 256 | w(t) >> 1 & 240 | w(e) >> 5 & 15;
  return g(s);
}, MUL(t, e) {
  let s = 39936 | w(t) | j(e);
  return g(s);
}, MULS(t, e) {
  let s = 512 | w(t, 16, 31) & 240 | j(e, 16, 31) & 15;
  return g(s);
}, MULSU(t, e) {
  let s = 768 | w(t, 16, 23) & 112 | j(e, 16, 23) & 7;
  return g(s);
}, NEG(t) {
  let e = 37889 | w(t);
  return g(e);
}, NOP() {
  return "0000";
}, OR(t, e) {
  let s = 10240 | w(t) | j(e);
  return g(s);
}, ORI(t, e) {
  let s = 24576 | w(t, 16, 31) & 240, i = A(e);
  return s |= (i & 240) << 4 | i & 15, g(s);
}, OUT(t, e) {
  let s = 47104 | w(e), i = A(t, 0, 63);
  return s |= (i & 48) << 5 | i & 15, g(s);
}, POP(t) {
  let e = 36879 | w(t);
  return g(e);
}, PUSH(t) {
  let e = 37391 | w(t);
  return g(e);
}, RCALL(t, e, s, i) {
  let r = kt(t, i, s + 2);
  if (isNaN(r)) return (o) => B.RCALL(t, e, s, o);
  let n = 53248 | Zt(A(r >> 1, -2048, 2047), 12);
  return g(n);
}, RET() {
  return "9508";
}, RETI() {
  return "9518";
}, RJMP(t, e, s, i) {
  let r = kt(t, i, s + 2);
  if (isNaN(r)) return (o) => B.RJMP(t, e, s, o);
  let n = 49152 | Zt(A(r >> 1, -2048, 2047), 12);
  return g(n);
}, ROL(t, e, s, i) {
  return B.ADC(t, t, s, i);
}, ROR(t) {
  let e = 37895 | w(t);
  return g(e);
}, SBC(t, e) {
  let s = 2048 | w(t) | j(e);
  return g(s);
}, SBCI(t, e) {
  let s = 16384 | w(t, 16, 31) & 240, i = A(e);
  return s |= (i & 240) << 4 | i & 15, g(s);
}, SBI(t, e) {
  let s = 39424 | A(t, 0, 31) << 3 | A(e, 0, 7);
  return g(s);
}, SBIC(t, e) {
  let s = 39168 | A(t, 0, 31) << 3 | A(e, 0, 7);
  return g(s);
}, SBIS(t, e) {
  let s = 39680 | A(t, 0, 31) << 3 | A(e, 0, 7);
  return g(s);
}, SBIW(t, e) {
  let s = 38656, i = t.match(/[Rr](24|26|28|30)/);
  if (!i) throw "Rd must be 24, 26, 28, or 30";
  let r = parseInt(i[1]);
  r = (r - 24) / 2, s |= (r & 3) << 4;
  let n = A(e, 0, 63);
  return s |= (n & 48) << 2 | n & 15, g(s);
}, SBR(t, e) {
  let s = 24576 | w(t, 16, 31) & 240, i = A(e);
  return s |= (i & 240) << 4 | i & 15, g(s);
}, SBRC(t, e) {
  let s = 64512 | w(t) | A(e, 0, 7);
  return g(s);
}, SBRS(t, e) {
  let s = 65024 | w(t) | A(e, 0, 7);
  return g(s);
}, SEC() {
  return gt(0);
}, SEH() {
  return gt(5);
}, SEI() {
  return gt(7);
}, SEN() {
  return gt(2);
}, SER(t) {
  let e = 61199 | w(t, 16, 31) & 240;
  return g(e);
}, SES() {
  return gt(4);
}, SET() {
  return gt(6);
}, SEV() {
  return gt(3);
}, SEZ() {
  return gt(1);
}, SLEEP() {
  return "9588";
}, SPM(t) {
  if (typeof t > "u" || t === "") return "95e8";
  if (t !== "Z+") throw "Bad param to SPM";
  return "95f8";
}, ST(t, e) {
  let s = 512 | w(e) | je(t);
  return g(s);
}, STD(t, e) {
  let s = 512 | w(e) | Ge(t);
  return g(s);
}, STS(t, e) {
  let s = A(t, 0, 65535), i = 37376 | w(e);
  return [g(i), g(s)];
}, SUB(t, e) {
  let s = 6144 | w(t) | j(e);
  return g(s);
}, SUBI(t, e) {
  let s = 20480 | w(t, 16, 31) & 240, i = A(e);
  return s |= (i & 240) << 4 | i & 15, g(s);
}, SWAP(t) {
  let e = 37890 | w(t);
  return g(e);
}, TST(t, e, s, i) {
  return B.AND(t, t, s, i);
}, WDR() {
  return "95a8";
}, XCH(t, e) {
  let s = 37380 | w(e);
  if (t !== "Z") throw "Bad param, not Z";
  return g(s);
} };
function Hs(t) {
  let e = t.split(`
`), s = /[#;].*$/, i = /^(\w+):/, r = /^\s*(\w+)(?:\s+([^,]+)(?:,\s*(\S+))?)?\s*$/, n, o, l, f, h = 0, c = {}, C = {}, m = [], y = [];
  for (let d = 0; d < e.length; d++) {
    if (o = e[d].trim(), o.length === 0 || (n = { line: d + 1, text: o, bytes: [], byteOffset: 0 }, o = o.replace(s, "").trim(), o.length === 0) || (l = o.match(i), l && (c[l[1]] = h, o = o.replace(i, "").trim()), o.length === 0)) continue;
    let u = o.match(r);
    try {
      if (u === null) throw "doesn't match as code!";
      if (!u[1]) throw "Empty mnemonic field!";
      switch (f = u[1].toUpperCase().trim(), f) {
        case "_REPLACE":
          C[u[2]] = u[3];
          continue;
        case "_LOC": {
          let k = parseInt(u[2]);
          if (isNaN(k)) throw "Location is not a number.";
          if (k & 1) throw "Location is odd";
          h = k;
          continue;
        }
        case "_IW": {
          let k = parseInt(u[2]);
          if (isNaN(k)) throw "Immeadiate Word is not a number.";
          n.bytes = g(k), n.byteOffset = h, h += 2;
          continue;
        }
      }
      if (!(f in B)) throw "No such instruction: " + f;
      u[2] in C && (u[2] = C[u[2]]), u[3] in C && (u[3] = C[u[3]]);
      let I = B[f](u[2], u[3], h, c);
      switch (n.byteOffset = h, typeof I) {
        case "function":
        case "string":
          h += 2;
          break;
        case "object":
          h += I.length * 2;
          break;
        default:
          throw "unknown return type from optable.";
      }
      n.bytes = I, y.push(n);
    } catch (I) {
      m.push("Line " + d + ": " + I);
    }
  }
  return { labels: c, errors: m, lines: y };
}
function Ks(t) {
  return typeof t.bytes == "string" ? t.bytes.length / 2 : t.bytes.length * 2;
}
function zs(t, e) {
  let s = [], i = t[t.length - 1], r = i ? i.byteOffset + Ks(i) : 0, n = new Uint8Array(r);
  for (let o of t) try {
    switch (typeof o.bytes == "function" && (o.bytes = o.bytes(e)), o.bytes instanceof Array && o.bytes.length >= 1 && typeof o.bytes[0] == "function" && (o.bytes = o.bytes[0](e)), typeof o.bytes) {
      case "string":
        n[o.byteOffset + 1] = parseInt(o.bytes.substr(0, 2), 16), n[o.byteOffset] = parseInt(o.bytes.substr(2, 4), 16);
        break;
      case "object":
        if (o.bytes.length < 1) throw "Empty array in lineTable.";
        for (let l = 0, f = o.byteOffset; l < o.bytes.length; l++, f += 2) {
          let h = o.bytes[l];
          if (typeof h != "string") throw "Not an array of strings.";
          n[f + 1] = parseInt(h.substr(0, 2), 16), n[f] = parseInt(h.substr(2, 4), 16);
        }
        break;
      default:
        throw "unknown return type from optable.";
    }
  } catch (l) {
    s.push("Line: " + o.line + ": " + l);
  }
  return { errors: s, bytes: n, lines: t, labels: e };
}
function qe(t) {
  let e = Hs(t);
  return e.errors.length > 0 ? { bytes: new Uint8Array(0), errors: e.errors, lines: [], labels: {} } : zs(e.lines, e.labels);
}
export { _t as CPU, re as avrInstruction, Nt as AVRIOPort, wt as portBConfig, oe as portCConfig, ut as portDConfig,
  Vt as AVRTimer, de as timer0Config, he as timer1Config, fe as timer2Config, Lt as AVRADC, ae as adcConfig,
  Ht as AVRUSART, pe as usart0Config, qe as assemble };
