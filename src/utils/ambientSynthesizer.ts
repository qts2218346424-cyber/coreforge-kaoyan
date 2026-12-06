// ─── Web Audio API 自然白噪音与脑波环境音实时合成器 ──────────────────────────────
// 提供 0 网络依赖、0ms 秒开的高保真循环专注音景，断网或弱网环境 100% 稳定流畅

export type SynthPreset = 'rain' | 'thunderstorm' | 'waves' | 'fireplace' | 'forest' | 'focus40hz'

interface ActiveSynth {
  stop: () => void
  setVolume: (v: number) => void
  baseScale: number
}

class AmbientSynthesizer {
  private ctx: AudioContext | null = null
  private activeSynth: ActiveSynth | null = null
  private currentVolume = 0.7

  private getAudioContext(): AudioContext {
    if (!this.ctx || this.ctx.state === 'closed') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  private createPinkNoiseBuffer(ctx: AudioContext, seconds = 3): AudioBuffer {
    const bufferSize = Math.floor(ctx.sampleRate * seconds)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      b0 = 0.99886 * b0 + white * 0.0555179
      b1 = 0.99332 * b1 + white * 0.0750759
      b2 = 0.96900 * b2 + white * 0.1538520
      b3 = 0.86650 * b3 + white * 0.3104856
      b4 = 0.55000 * b4 + white * 0.5329522
      b5 = -0.7616 * b5 - white * 0.0168980
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11
      b6 = white * 0.115926
    }
    return buffer
  }

  private createBrownNoiseBuffer(ctx: AudioContext, seconds = 3): AudioBuffer {
    const bufferSize = Math.floor(ctx.sampleRate * seconds)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let lastOut = 0.0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      lastOut = (lastOut + 0.02 * white) / 1.02
      data[i] = lastOut * 3.2
    }
    return buffer
  }

  public play(preset: SynthPreset, volume = this.currentVolume) {
    this.currentVolume = Math.max(0, Math.min(1, volume))
    switch (preset) {
      case 'thunderstorm':
        return this.playThunderstorm(this.currentVolume)
      case 'waves':
        return this.playWaves(this.currentVolume)
      case 'fireplace':
        return this.playFireplace(this.currentVolume)
      case 'forest':
        return this.playForest(this.currentVolume)
      case 'focus40hz':
        return this.playFocus40Hz(this.currentVolume)
      case 'rain':
      default:
        return this.playRain(this.currentVolume)
    }
  }

  // 1. 窗外细雨 (Pink Noise + 850Hz Lowpass)
  public playRain(volume = 0.7) {
    this.stopImmediate()
    this.currentVolume = volume
    const ctx = this.getAudioContext()
    const noiseSource = ctx.createBufferSource()
    noiseSource.buffer = this.createPinkNoiseBuffer(ctx, 3)
    noiseSource.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(850, ctx.currentTime)

    const baseScale = 0.62
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(Math.max(0.0001, volume * baseScale), ctx.currentTime)

    noiseSource.connect(filter)
    filter.connect(masterGain)
    masterGain.connect(ctx.destination)
    noiseSource.start()

    const cleanup = () => {
      try {
        noiseSource.stop()
        noiseSource.disconnect()
        filter.disconnect()
        masterGain.disconnect()
      } catch {
        // ignore
      }
    }

    this.activeSynth = {
      baseScale,
      stop: cleanup,
      setVolume: (v: number) => {
        masterGain.gain.setTargetAtTime(Math.max(0.0001, v * baseScale), ctx.currentTime, 0.04)
      },
    }
    return this.activeSynth
  }

  // 2. 深夜雷雨夜读 (中雨底噪 + 轻柔低频远雷脉冲)
  public playThunderstorm(volume = 0.7) {
    this.stopImmediate()
    this.currentVolume = volume
    const ctx = this.getAudioContext()

    const rainSrc = ctx.createBufferSource()
    rainSrc.buffer = this.createPinkNoiseBuffer(ctx, 3)
    rainSrc.loop = true

    const rainFilter = ctx.createBiquadFilter()
    rainFilter.type = 'lowpass'
    rainFilter.frequency.setValueAtTime(1100, ctx.currentTime)

    const rumbleSrc = ctx.createBufferSource()
    rumbleSrc.buffer = this.createBrownNoiseBuffer(ctx, 4)
    rumbleSrc.loop = true

    const rumbleFilter = ctx.createBiquadFilter()
    rumbleFilter.type = 'lowpass'
    rumbleFilter.frequency.setValueAtTime(140, ctx.currentTime)

    const rumbleGain = ctx.createGain()
    rumbleGain.gain.setValueAtTime(0.18, ctx.currentTime)

    const baseScale = 0.58
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(Math.max(0.0001, volume * baseScale), ctx.currentTime)

    rainSrc.connect(rainFilter)
    rainFilter.connect(masterGain)
    rumbleSrc.connect(rumbleFilter)
    rumbleFilter.connect(rumbleGain)
    rumbleGain.connect(masterGain)
    masterGain.connect(ctx.destination)

    rainSrc.start()
    rumbleSrc.start()

    const thunderTimer = window.setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running') return
      try {
        const t = ctx.currentTime
        rumbleGain.gain.cancelScheduledValues(t)
        rumbleGain.gain.setValueAtTime(0.18, t)
        rumbleGain.gain.linearRampToValueAtTime(0.75, t + 0.45)
        rumbleGain.gain.exponentialRampToValueAtTime(0.18, t + 3.4)
      } catch {
        // ignore
      }
    }, 9500)

    const cleanup = () => {
      window.clearInterval(thunderTimer)
      try {
        rainSrc.stop()
        rumbleSrc.stop()
        rainSrc.disconnect()
        rumbleSrc.disconnect()
        masterGain.disconnect()
      } catch {
        // ignore
      }
    }

    this.activeSynth = {
      baseScale,
      stop: cleanup,
      setVolume: (v: number) => {
        masterGain.gain.setTargetAtTime(Math.max(0.0001, v * baseScale), ctx.currentTime, 0.04)
      },
    }
    return this.activeSynth
  }

  // 3. 海岸潮汐 (带通滤波噪声 + 0.125Hz 潮汐振荡器)
  public playWaves(volume = 0.7) {
    this.stopImmediate()
    this.currentVolume = volume
    const ctx = this.getAudioContext()

    const noiseSource = ctx.createBufferSource()
    noiseSource.buffer = this.createPinkNoiseBuffer(ctx, 3)
    noiseSource.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(440, ctx.currentTime)
    filter.Q.setValueAtTime(1.1, ctx.currentTime)

    const lfo = ctx.createOscillator()
    lfo.frequency.setValueAtTime(0.125, ctx.currentTime)
    const lfoGain = ctx.createGain()
    lfoGain.gain.setValueAtTime(0.28, ctx.currentTime)

    const baseScale = 0.54
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(Math.max(0.0001, volume * baseScale), ctx.currentTime)

    lfo.connect(lfoGain)
    lfoGain.connect(masterGain.gain)
    noiseSource.connect(filter)
    filter.connect(masterGain)
    masterGain.connect(ctx.destination)

    noiseSource.start()
    lfo.start()

    const cleanup = () => {
      try {
        noiseSource.stop()
        lfo.stop()
        noiseSource.disconnect()
        lfo.disconnect()
        masterGain.disconnect()
      } catch {
        // ignore
      }
    }

    this.activeSynth = {
      baseScale,
      stop: cleanup,
      setVolume: (v: number) => {
        masterGain.gain.setTargetAtTime(Math.max(0.0001, v * baseScale), ctx.currentTime, 0.04)
      },
    }
    return this.activeSynth
  }

  // 4. 冬夜壁炉篝火 (温暖低频炉火呼啸 + 柔和随机木柴噼啪声)
  public playFireplace(volume = 0.7) {
    this.stopImmediate()
    this.currentVolume = volume
    const ctx = this.getAudioContext()

    const baseFire = ctx.createBufferSource()
    baseFire.buffer = this.createBrownNoiseBuffer(ctx, 3)
    baseFire.loop = true

    const fireFilter = ctx.createBiquadFilter()
    fireFilter.type = 'lowpass'
    fireFilter.frequency.setValueAtTime(320, ctx.currentTime)

    const crackleBuffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
    const cData = crackleBuffer.getChannelData(0)
    for (let i = 0; i < cData.length; i++) {
      cData[i] = Math.random() > 0.9985 ? (Math.random() * 2 - 1) * 0.55 : 0
    }
    const crackleSrc = ctx.createBufferSource()
    crackleSrc.buffer = crackleBuffer
    crackleSrc.loop = true

    const crackleFilter = ctx.createBiquadFilter()
    crackleFilter.type = 'bandpass'
    crackleFilter.frequency.setValueAtTime(2400, ctx.currentTime)
    crackleFilter.Q.setValueAtTime(1.6, ctx.currentTime)

    const crackleGain = ctx.createGain()
    crackleGain.gain.setValueAtTime(0.42, ctx.currentTime)

    const baseScale = 0.65
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(Math.max(0.0001, volume * baseScale), ctx.currentTime)

    baseFire.connect(fireFilter)
    fireFilter.connect(masterGain)
    crackleSrc.connect(crackleFilter)
    crackleFilter.connect(crackleGain)
    crackleGain.connect(masterGain)
    masterGain.connect(ctx.destination)

    baseFire.start()
    crackleSrc.start()

    const cleanup = () => {
      try {
        baseFire.stop()
        crackleSrc.stop()
        baseFire.disconnect()
        crackleSrc.disconnect()
        masterGain.disconnect()
      } catch {
        // ignore
      }
    }

    this.activeSynth = {
      baseScale,
      stop: cleanup,
      setVolume: (v: number) => {
        masterGain.gain.setTargetAtTime(Math.max(0.0001, v * baseScale), ctx.currentTime, 0.04)
      },
    }
    return this.activeSynth
  }

  // 5. 山林微风树叶 (双层缓慢调制带通粉噪)
  public playForest(volume = 0.7) {
    this.stopImmediate()
    this.currentVolume = volume
    const ctx = this.getAudioContext()

    const windSrc = ctx.createBufferSource()
    windSrc.buffer = this.createPinkNoiseBuffer(ctx, 4)
    windSrc.loop = true

    const windFilter = ctx.createBiquadFilter()
    windFilter.type = 'bandpass'
    windFilter.frequency.setValueAtTime(620, ctx.currentTime)
    windFilter.Q.setValueAtTime(0.9, ctx.currentTime)

    const lfo = ctx.createOscillator()
    lfo.frequency.setValueAtTime(0.09, ctx.currentTime)
    const lfoGain = ctx.createGain()
    lfoGain.gain.setValueAtTime(260, ctx.currentTime)
    lfo.connect(lfoGain)
    lfoGain.connect(windFilter.frequency)

    const baseScale = 0.55
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(Math.max(0.0001, volume * baseScale), ctx.currentTime)

    windSrc.connect(windFilter)
    windFilter.connect(masterGain)
    masterGain.connect(ctx.destination)

    windSrc.start()
    lfo.start()

    const cleanup = () => {
      try {
        windSrc.stop()
        lfo.stop()
        windSrc.disconnect()
        lfo.disconnect()
        masterGain.disconnect()
      } catch {
        // ignore
      }
    }

    this.activeSynth = {
      baseScale,
      stop: cleanup,
      setVolume: (v: number) => {
        masterGain.gain.setTargetAtTime(Math.max(0.0001, v * baseScale), ctx.currentTime, 0.04)
      },
    }
    return this.activeSynth
  }

  // 6. 40Hz 伽马专注重频 + 柔噪铺底 (深度记忆与推理伴奏)
  public playFocus40Hz(volume = 0.7) {
    this.stopImmediate()
    this.currentVolume = volume
    const ctx = this.getAudioContext()

    const bedSrc = ctx.createBufferSource()
    bedSrc.buffer = this.createPinkNoiseBuffer(ctx, 3)
    bedSrc.loop = true

    const bedFilter = ctx.createBiquadFilter()
    bedFilter.type = 'lowpass'
    bedFilter.frequency.setValueAtTime(520, ctx.currentTime)

    const bedGain = ctx.createGain()
    bedGain.gain.setValueAtTime(0.68, ctx.currentTime)

    // 左耳 200Hz / 右耳 240Hz 柔和正弦波生成 40Hz 伽马差频（低振幅不刺耳）
    const leftOsc = ctx.createOscillator()
    leftOsc.frequency.setValueAtTime(200, ctx.currentTime)
    const rightOsc = ctx.createOscillator()
    rightOsc.frequency.setValueAtTime(240, ctx.currentTime)

    const toneGain = ctx.createGain()
    toneGain.gain.setValueAtTime(0.055, ctx.currentTime)

    const merger = ctx.createChannelMerger(2)
    leftOsc.connect(merger, 0, 0)
    rightOsc.connect(merger, 0, 1)
    merger.connect(toneGain)

    const baseScale = 0.55
    const masterGain = ctx.createGain()
    masterGain.gain.setValueAtTime(Math.max(0.0001, volume * baseScale), ctx.currentTime)

    bedSrc.connect(bedFilter)
    bedFilter.connect(bedGain)
    bedGain.connect(masterGain)
    toneGain.connect(masterGain)
    masterGain.connect(ctx.destination)

    bedSrc.start()
    leftOsc.start()
    rightOsc.start()

    const cleanup = () => {
      try {
        bedSrc.stop()
        leftOsc.stop()
        rightOsc.stop()
        bedSrc.disconnect()
        leftOsc.disconnect()
        rightOsc.disconnect()
        masterGain.disconnect()
      } catch {
        // ignore
      }
    }

    this.activeSynth = {
      baseScale,
      stop: cleanup,
      setVolume: (v: number) => {
        masterGain.gain.setTargetAtTime(Math.max(0.0001, v * baseScale), ctx.currentTime, 0.04)
      },
    }
    return this.activeSynth
  }

  private stopImmediate() {
    if (this.activeSynth) {
      try {
        this.activeSynth.stop()
      } catch {
        // ignore
      }
      this.activeSynth = null
    }
  }

  public stop() {
    this.stopImmediate()
  }

  public setVolume(volume: number) {
    this.currentVolume = Math.max(0, Math.min(1, volume))
    if (this.activeSynth) {
      try {
        this.activeSynth.setVolume(this.currentVolume)
      } catch {
        // ignore
      }
    }
  }
}

export const ambientSynthesizer = new AmbientSynthesizer()
