"use strict";

// Polyfill CanvasRenderingContext2D.roundRect for older browser engines
if (typeof CanvasRenderingContext2D !== "undefined" && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
        const radius = typeof r === "number" ? Math.min(r, w / 2, h / 2) : 0;
        this.beginPath();
        this.moveTo(x + radius, y);
        this.lineTo(x + w - radius, y);
        this.quadraticCurveTo(x + w, y, x + w, y + radius);
        this.lineTo(x + w, y + h - radius);
        this.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
        this.lineTo(x + radius, y + h);
        this.quadraticCurveTo(x, y + h, x, y + h - radius);
        this.lineTo(x, y + radius);
        this.quadraticCurveTo(x, y, x + radius, y);
        this.closePath();
        return this;
    };
}

// ============================================================================
// CONFIGURATION & CONSTANTS
// ============================================================================

const ORE_TYPES = {
    gold: {
        id: "gold",
        label: "YELLOW GOLD",
        shortLabel: "GOLD",
        color: "#fbbf24",
        darkColor: "#78350f",
        glowColor: "rgba(251, 191, 36, 0.45)",
        shape: "hex",
        points: 100
    },
    cobalt: {
        id: "cobalt",
        label: "BLUE COBALT",
        shortLabel: "COBALT",
        color: "#38bdf8",
        darkColor: "#0c4a6e",
        glowColor: "rgba(56, 189, 248, 0.45)",
        shape: "diamond",
        points: 120
    },
    copper: {
        id: "copper",
        label: "RED COPPER",
        shortLabel: "COPPER",
        color: "#ef4444",
        darkColor: "#7f1d1d",
        glowColor: "rgba(239, 68, 68, 0.45)",
        shape: "triangle",
        points: 140
    }
};

const LEVEL_CONFIGS = {
    1: {
        id: 1,
        name: "LEVEL 1: CONTROLLED TUTORIAL ROOM",
        shortName: "LVL 1",
        timerSeconds: 120,
        targetTotal: 15,
        hopperActivationThreshold: 5, // Auger hopper inactive during first 5 separations
        orePool: ["gold", "cobalt"],
        chutes: [
            {
                id: "A",
                label: "OUTPUT CHUTE",
                x: 1065,
                y: 225,
                width: 96,
                height: 295,
                initialLevel: 40,
                drainRate: 6.0,
                oreBoost: 15,
                minFloor: 15,
                enforceBalance: false
            }
        ],
        drums: [
            {
                id: "1",
                label: "CENTRIFUGE 1",
                x: 560,
                y: 375,
                radius: 122,
                ringRadius: 158,
                channelCount: 4,
                rotSpeed: 3.0,
                radialBaseSpeed: 36,
                spawnIntervalStart: 2.3,
                spawnIntervalEnd: 1.65,
                initialSpawnDelay: 0.9,
                targetCount: 15,
                bays: [
                    { centerAngle: Math.PI, span: 1.15, oreType: "gold", chuteId: "A" },   // Left
                    { centerAngle: 0, span: 1.15, oreType: "cobalt", chuteId: "A" }        // Right
                ],
                hoppers: [
                    {
                        id: "H1",
                        baseAngle: Math.PI / 2, // Single auger hopper at bottom
                        span: 0.82,
                        moveAmp: 0.16,
                        moveSpeed: 0.75,
                        active: false,
                        clogDecay: 5.0
                    }
                ]
            }
        ]
    },

    2: {
        id: 2,
        name: "LEVEL 2: DUAL-TARGET CHALLENGE",
        shortName: "LVL 2",
        timerSeconds: 150,
        targetTotal: 28,
        hopperActivationThreshold: 0,
        orePool: ["gold", "cobalt", "copper"],
        chutes: [
            {
                id: "A",
                label: "CHUTE A",
                x: 558,
                y: 225,
                width: 72,
                height: 295,
                initialLevel: 50,
                drainRate: 4.5,
                oreBoost: 13,
                minFloor: 0,
                enforceBalance: true
            },
            {
                id: "B",
                label: "CHUTE B",
                x: 650,
                y: 225,
                width: 72,
                height: 295,
                initialLevel: 50,
                drainRate: 4.5,
                oreBoost: 13,
                minFloor: 0,
                enforceBalance: true
            }
        ],
        drums: [
            {
                id: "1",
                label: "LANE 1 DRUM",
                x: 285,
                y: 380,
                radius: 104,
                ringRadius: 138,
                channelCount: 4,
                rotSpeed: 3.15,
                radialBaseSpeed: 48,
                spawnIntervalStart: 2.3,
                spawnIntervalEnd: 1.75,
                initialSpawnDelay: 0.8,
                targetCount: 14,
                bays: [
                    { centerAngle: Math.PI, span: 0.96, oreType: "gold", chuteId: "A" },
                    { centerAngle: -Math.PI / 2, span: 0.96, oreType: "cobalt", chuteId: "A" },
                    { centerAngle: 0, span: 0.96, oreType: "copper", chuteId: "B" },
                    { centerAngle: Math.PI / 2, span: 0.96, oreType: "gold", chuteId: "B" }
                ],
                hoppers: [
                    {
                        id: "L1-H1",
                        baseAngle: -Math.PI / 4,
                        span: 0.56,
                        moveAmp: 0.44,
                        moveSpeed: 1.05,
                        active: true,
                        clogDecay: 4.5
                    },
                    {
                        id: "L1-H2",
                        baseAngle: (3 * Math.PI) / 4,
                        span: 0.56,
                        moveAmp: 0.44,
                        moveSpeed: 1.05,
                        phase: Math.PI,
                        active: true,
                        clogDecay: 4.5
                    }
                ]
            },
            {
                id: "2",
                label: "LANE 2 DRUM",
                x: 995,
                y: 380,
                radius: 104,
                ringRadius: 138,
                channelCount: 4,
                rotSpeed: 3.15,
                radialBaseSpeed: 48,
                spawnIntervalStart: 2.3,
                spawnIntervalEnd: 1.75,
                initialSpawnDelay: 1.85,
                targetCount: 14,
                bays: [
                    { centerAngle: Math.PI, span: 0.96, oreType: "gold", chuteId: "A" },
                    { centerAngle: -Math.PI / 2, span: 0.96, oreType: "cobalt", chuteId: "B" },
                    { centerAngle: 0, span: 0.96, oreType: "copper", chuteId: "A" },
                    { centerAngle: Math.PI / 2, span: 0.96, oreType: "copper", chuteId: "B" }
                ],
                hoppers: [
                    {
                        id: "L2-H1",
                        baseAngle: Math.PI / 4,
                        span: 0.56,
                        moveAmp: 0.44,
                        moveSpeed: 1.15,
                        active: true,
                        clogDecay: 4.5
                    },
                    {
                        id: "L2-H2",
                        baseAngle: (-3 * Math.PI) / 4,
                        span: 0.56,
                        moveAmp: 0.44,
                        moveSpeed: 1.15,
                        phase: Math.PI,
                        active: true,
                        clogDecay: 4.5
                    }
                ]
            }
        ]
    }
};

// ============================================================================
// GEOMETRY & DRAWING HELPERS
// ============================================================================

function normalizeAngle(a) {
    let res = a % (Math.PI * 2);
    if (res > Math.PI) res -= Math.PI * 2;
    if (res <= -Math.PI) res += Math.PI * 2;
    return res;
}

function angleDiff(a, b) {
    return normalizeAngle(a - b);
}

function isAngleInArc(angle, center, span) {
    return Math.abs(angleDiff(angle, center)) <= span * 0.5;
}

function angleToDegrees(rad) {
    let deg = Math.round((rad * 180) / Math.PI) % 360;
    if (deg < 0) deg += 360;
    return deg;
}

function drawOreShape(ctx, x, y, size, oreId, rot = 0) {
    const ore = ORE_TYPES[oreId];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    ctx.fillStyle = ore.color;
    ctx.strokeStyle = "#0b0f16";
    ctx.lineWidth = 2;

    if (ore.shape === "hex") {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const px = Math.cos(a) * size;
            const py = Math.sin(a) * size;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = ore.darkColor;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-size * 0.42, 0);
        ctx.lineTo(size * 0.42, 0);
        ctx.moveTo(0, -size * 0.42);
        ctx.lineTo(0, size * 0.42);
        ctx.stroke();
    } else if (ore.shape === "diamond") {
        ctx.beginPath();
        ctx.moveTo(0, -size * 1.08);
        ctx.lineTo(size * 0.92, 0);
        ctx.lineTo(0, size * 1.08);
        ctx.lineTo(-size * 0.92, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = ore.darkColor;
        const inner = size * 0.34;
        ctx.fillRect(-inner, -inner, inner * 2, inner * 2);
    } else {
        ctx.beginPath();
        for (let i = 0; i < 3; i++) {
            const a = -Math.PI / 2 + (i * Math.PI * 2) / 3;
            const px = Math.cos(a) * size * 1.12;
            const py = Math.sin(a) * size * 1.12;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = ore.darkColor;
        ctx.beginPath();
        ctx.arc(0, size * 0.14, size * 0.26, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
}

// ============================================================================
// AUDIO SYNTHESIZER (WEB AUDIO API)
// ============================================================================

class SoundEngine {
    constructor() {
        this.enabled = true;
        this.ctx = null;
        this.lastServoAt = 0;
    }

    ensureContext() {
        if (!this.enabled) return null;
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }
        if (this.ctx && this.ctx.state === "suspended") {
            this.ctx.resume().catch(() => { });
        }
        return this.ctx;
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    playTone(freq, duration, type = "sine", gainVal = 0.08, slideTo = null) {
        const ctx = this.ensureContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideTo) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
        }
        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
    }

    playServoTick() {
        const nowMs = performance.now();
        if (nowMs - this.lastServoAt < 95) return;
        this.lastServoAt = nowMs;
        this.playTone(135, 0.045, "triangle", 0.03, 95);
    }

    playSelect() {
        this.playTone(340, 0.07, "square", 0.04, 520);
    }

    playEntry() {
        this.playTone(210, 0.06, "triangle", 0.04, 150);
    }

    playSuccess(oreType) {
        const base = oreType === "gold" ? 523.25 : oreType === "cobalt" ? 659.25 : 783.99;
        this.playTone(base, 0.14, "triangle", 0.09, base * 1.25);
    }

    playMiss() {
        this.playTone(185, 0.18, "sawtooth", 0.07, 110);
    }

    playHopperClog() {
        this.playTone(110, 0.24, "sawtooth", 0.1, 68);
        setTimeout(() => this.playTone(440, 0.1, "square", 0.05, 360), 70);
    }

    playHopperOnline() {
        this.playTone(330, 0.14, "square", 0.06, 440);
        setTimeout(() => this.playTone(440, 0.2, "square", 0.06, 554), 120);
    }

    playVictory() {
        [440, 554.37, 659.25, 880].forEach((f, idx) => {
            setTimeout(() => this.playTone(f, 0.26, "triangle", 0.08), idx * 90);
        });
    }

    playGameOver() {
        [240, 180, 125].forEach((f, idx) => {
            setTimeout(() => this.playTone(f, 0.28, "sawtooth", 0.08, f * 0.75), idx * 130);
        });
    }
}

// ============================================================================
// VISUAL EFFECTS & GAME ENTITIES
// ============================================================================

class SparkParticle {
    constructor(x, y, vx, vy, color, life = 0.5, size = 3.5) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.color = color;
        this.life = life;
        this.maxLife = life;
        this.size = size;
    }

    update(dt) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.vy += 120 * dt;
        this.life -= dt;
    }

    draw(ctx) {
        if (this.life <= 0) return;
        const alpha = Math.max(0, this.life / this.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class FloatingText {
    constructor(x, y, text, color = "#fbbf24") {
        this.x = x;
        this.y = y;
        this.text = text;
        this.color = color;
        this.life = 1.05;
        this.maxLife = 1.05;
    }

    update(dt) {
        this.y -= 34 * dt;
        this.life -= dt;
    }

    draw(ctx) {
        if (this.life <= 0) return;
        const alpha = Math.min(1, (this.life / this.maxLife) * 1.4);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = "bold 13px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#090d14";
        ctx.fillText(this.text, this.x + 1, this.y + 1);
        ctx.fillStyle = this.color;
        ctx.fillText(this.text, this.x, this.y);
        ctx.restore();
    }
}

class OreParticle {
    constructor(oreType, drum, channelIdx) {
        this.oreType = oreType;
        this.drum = drum;
        this.channelIdx = channelIdx;
        this.r = 18;
        this.radialVel = drum.radialBaseSpeed;
        this.spinAngle = 0;
        this.state = "entering"; // entering -> in_channel -> routed -> dead
        this.entryProgress = 0;
        this.targetX = 0;
        this.targetY = 0;
        this.x = drum.x;
        this.y = drum.y - drum.radius - 35;
        this.routeTimer = 0;
        this.startX = 0;
        this.startY = 0;
    }

    getWorldAngle() {
        const channelOffset = (this.channelIdx * Math.PI * 2) / this.drum.channelCount;
        return normalizeAngle(this.drum.angle + channelOffset);
    }

    update(dt, callbacks) {
        if (this.state === "entering") {
            this.entryProgress += dt * 3.8;
            const worldAngle = this.getWorldAngle();
            const destX = this.drum.x + Math.cos(worldAngle) * this.r;
            const destY = this.drum.y + Math.sin(worldAngle) * this.r;
            const t = Math.min(1, this.entryProgress);
            this.x = this.drum.x + (destX - this.drum.x) * t;
            this.y = (this.drum.y - 42) + (destY - (this.drum.y - 42)) * t;
            if (this.entryProgress >= 1) {
                this.state = "in_channel";
            }
            return;
        }

        if (this.state === "in_channel") {
            const spinBoost = Math.abs(this.drum.angularVel) * 13;
            this.radialVel = this.drum.radialBaseSpeed + this.r * 0.34 + spinBoost;
            this.r += this.radialVel * dt;
            this.spinAngle += (2.4 + this.drum.angularVel) * dt;

            const worldAngle = this.getWorldAngle();
            this.x = this.drum.x + Math.cos(worldAngle) * this.r;
            this.y = this.drum.y + Math.sin(worldAngle) * this.r;

            if (this.r >= this.drum.radius - 4) {
                this.state = "dead";
                callbacks.onExitRim(this, worldAngle);
            }
            return;
        }

        if (this.state === "routed") {
            this.routeTimer += dt * 3.2;
            const t = Math.min(1, this.routeTimer);
            this.x = this.startX + (this.targetX - this.startX) * t;
            this.y = this.startY + (this.targetY - this.startY) * t;
            this.spinAngle += 5 * dt;
            if (t >= 1) {
                this.state = "dead";
            }
        }
    }

    draw(ctx) {
        if (this.state === "dead") return;
        const ore = ORE_TYPES[this.oreType];
        ctx.save();
        ctx.shadowColor = ore.glowColor;
        ctx.shadowBlur = 10;
        drawOreShape(ctx, this.x, this.y, 10.5, this.oreType, this.spinAngle);
        ctx.restore();
    }
}

class CollectorRing {
    constructor(config, drum) {
        this.centerAngle = config.centerAngle;
        this.span = config.span;
        this.oreType = config.oreType;
        this.chuteId = config.chuteId;
        this.drum = drum;
        this.flash = 0;
        this.errorFlash = 0;
    }

    containsAngle(angle) {
        return isAngleInArc(angle, this.centerAngle, this.span);
    }

    getAnchorPoint(radiusOffset = 0) {
        const r = this.drum.ringRadius + radiusOffset;
        return {
            x: this.drum.x + Math.cos(this.centerAngle) * r,
            y: this.drum.y + Math.sin(this.centerAngle) * r
        };
    }

    update(dt) {
        if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 2.8);
        if (this.errorFlash > 0) this.errorFlash = Math.max(0, this.errorFlash - dt * 2.5);
    }

    draw(ctx, showChuteBadge) {
        const ore = ORE_TYPES[this.oreType];
        const startA = this.centerAngle - this.span / 2;
        const endA = this.centerAngle + this.span / 2;
        const rInner = this.drum.ringRadius - 14;
        const rOuter = this.drum.ringRadius + 14;

        ctx.save();
        ctx.beginPath();
        ctx.arc(this.drum.x, this.drum.y, rOuter, startA, endA);
        ctx.arc(this.drum.x, this.drum.y, rInner, endA, startA, true);
        ctx.closePath();

        if (this.errorFlash > 0) {
            ctx.fillStyle = `rgba(239, 68, 68, ${0.35 + this.errorFlash * 0.5})`;
        } else if (this.flash > 0) {
            ctx.fillStyle = "#22c55e";
        } else {
            ctx.fillStyle = "rgba(22, 29, 41, 0.92)";
        }
        ctx.fill();

        ctx.lineWidth = this.flash > 0 ? 3.5 : 2.5;
        ctx.strokeStyle = this.errorFlash > 0 ? "#ef4444" : this.flash > 0 ? "#4ade80" : ore.color;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(this.drum.x, this.drum.y, rInner + 2, startA + 0.04, endA - 0.04);
        ctx.lineWidth = 4;
        ctx.strokeStyle = this.flash > 0 ? "#4ade80" : ore.color;
        ctx.globalAlpha = 0.6 + this.flash * 0.4;
        ctx.stroke();
        ctx.globalAlpha = 1;

        const iconPos = this.getAnchorPoint(0);
        drawOreShape(ctx, iconPos.x, iconPos.y, 7.5, this.oreType, 0);

        if (showChuteBadge) {
            const badgePos = this.getAnchorPoint(28);
            ctx.fillStyle = "#0b1018";
            ctx.strokeStyle = this.chuteId === "A" ? "#38bdf8" : "#f59e0b";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(badgePos.x - 16, badgePos.y - 10, 32, 20, 4);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = this.chuteId === "A" ? "#7dd3fc" : "#fde68a";
            ctx.font = "bold 11px Consolas, monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(`→${this.chuteId}`, badgePos.x, badgePos.y + 0.5);
        }

        ctx.restore();
    }
}

class AugerHopper {
    constructor(config, drum) {
        this.id = config.id;
        this.baseAngle = config.baseAngle;
        this.currentAngle = config.baseAngle;
        this.span = config.span;
        this.moveAmp = config.moveAmp || 0;
        this.moveSpeed = config.moveSpeed || 0;
        this.phase = config.phase || 0;
        this.active = Boolean(config.active);
        this.clogDecay = config.clogDecay || 5.0;
        this.drum = drum;
        this.clog = 0;
        this.augerSpin = 0;
        this.hitFlash = 0;
        this.time = 0;
    }

    containsAngle(angle) {
        return isAngleInArc(angle, this.currentAngle, this.span);
    }

    addClog(amount) {
        if (!this.active) return false;
        this.clog = Math.min(100, this.clog + amount);
        this.hitFlash = 1.0;
        return this.clog >= 100;
    }

    update(dt) {
        this.time += dt;
        if (this.active) {
            this.currentAngle = normalizeAngle(
                this.baseAngle + Math.sin(this.time * this.moveSpeed + this.phase) * this.moveAmp
            );
            this.augerSpin += dt * (4.5 - (this.clog / 100) * 3.5);
            if (this.clog > 0) {
                this.clog = Math.max(0, this.clog - this.clogDecay * dt);
            }
        }
        if (this.hitFlash > 0) {
            this.hitFlash = Math.max(0, this.hitFlash - dt * 2.5);
        }
    }

    draw(ctx) {
        const startA = this.currentAngle - this.span / 2;
        const endA = this.currentAngle + this.span / 2;
        const rInner = this.drum.ringRadius - 12;
        const rOuter = this.drum.ringRadius + 16;

        const shake =
            this.active && this.clog >= 65
                ? Math.sin(this.time * 42) * ((this.clog - 65) / 35) * 3.5
                : 0;

        ctx.save();
        ctx.translate(shake, -shake * 0.5);

        ctx.beginPath();
        ctx.arc(this.drum.x, this.drum.y, rOuter, startA, endA);
        ctx.arc(this.drum.x, this.drum.y, rInner, endA, startA, true);
        ctx.closePath();

        if (!this.active) {
            ctx.fillStyle = "rgba(38, 45, 58, 0.85)";
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = "#64748b";
            ctx.stroke();

            const midX = this.drum.x + Math.cos(this.currentAngle) * (this.drum.ringRadius + 2);
            const midY = this.drum.y + Math.sin(this.currentAngle) * (this.drum.ringRadius + 2);
            ctx.fillStyle = "#94a3b8";
            ctx.font = "bold 9px Consolas, monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("STANDBY", midX, midY);
            ctx.restore();
            return;
        }

        const clog = this.clog;
        const isCrit = clog >= 70;
        const isWarn = clog >= 35 && clog < 70;

        ctx.fillStyle =
            this.hitFlash > 0.2 || isCrit
                ? "rgba(185, 28, 28, 0.88)"
                : isWarn
                    ? "rgba(161, 98, 7, 0.9)"
                    : "rgba(55, 26, 8, 0.92)";
        ctx.fill();

        ctx.lineWidth = 2.5;
        ctx.strokeStyle = isCrit ? "#ef4444" : isWarn ? "#eab308" : "#f59e0b";
        ctx.stroke();

        const steps = 5;
        for (let i = 0; i < steps; i++) {
            const frac = ((i / steps) + ((this.augerSpin * 0.25) % (1 / steps))) % 1;
            const a = startA + 0.06 + frac * (this.span - 0.12);
            const x1 = this.drum.x + Math.cos(a) * (rInner + 3);
            const y1 = this.drum.y + Math.sin(a) * (rInner + 3);
            const x2 = this.drum.x + Math.cos(a) * (rOuter - 3);
            const y2 = this.drum.y + Math.sin(a) * (rOuter - 3);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = isCrit ? "#fca5a5" : isWarn ? "#fde047" : "#fbbf24";
            ctx.lineWidth = 2;
            ctx.stroke();
        }

        const pillR = this.drum.ringRadius + 30;
        const px = this.drum.x + Math.cos(this.currentAngle) * pillR;
        const py = this.drum.y + Math.sin(this.currentAngle) * pillR;
        ctx.fillStyle = "#0b0f17";
        ctx.strokeStyle = isCrit ? "#ef4444" : isWarn ? "#eab308" : "#d97706";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(px - 25, py - 9, 50, 18, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isCrit ? "#fca5a5" : isWarn ? "#fde047" : "#fcd34d";
        ctx.font = "bold 10px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`AUG ${Math.round(this.clog)}%`, px, py + 0.5);

        ctx.restore();
    }
}

class OutputChute {
    constructor(config) {
        this.id = config.id;
        this.label = config.label;
        this.x = config.x;
        this.y = config.y;
        this.width = config.width;
        this.height = config.height;
        this.level = config.initialLevel;
        this.drainRate = config.drainRate;
        this.oreBoost = config.oreBoost;
        this.minFloor = config.minFloor || 0;
        this.enforceBalance = Boolean(config.enforceBalance);
        this.overloadTimer = 0;
        this.starveTimer = 0;
        this.flowOffset = 0;
        this.pulse = 0;
    }

    addThroughput() {
        this.level = Math.min(100, this.level + this.oreBoost);
        this.pulse = 1;
    }

    getCenter() {
        return { x: this.x + this.width / 2, y: this.y + this.height / 2 };
    }

    update(dt, elapsedSeconds) {
        this.level = Math.max(this.minFloor, this.level - this.drainRate * dt);
        this.flowOffset = (this.flowOffset + dt * (25 + this.level * 1.1)) % 28;
        if (this.pulse > 0) this.pulse = Math.max(0, this.pulse - dt * 3);

        if (!this.enforceBalance) {
            this.overloadTimer = 0;
            this.starveTimer = 0;
            return null;
        }

        if (this.level >= 95) {
            this.overloadTimer += dt;
            if (this.overloadTimer >= 4.5) {
                return `Output ${this.label} overloaded continuously! Excessive chute back-pressure.`;
            }
        } else {
            this.overloadTimer = Math.max(0, this.overloadTimer - dt * 1.8);
        }

        if (elapsedSeconds > 8 && this.level <= 12) {
            this.starveTimer += dt;
            if (this.starveTimer >= 6.0) {
                return `Output ${this.label} starved of material flow! Silo pressure collapsed.`;
            }
        } else {
            this.starveTimer = Math.max(0, this.starveTimer - dt * 1.8);
        }

        return null;
    }

    draw(ctx) {
        ctx.save();
        const isCritical = this.overloadTimer > 1.8 || this.starveTimer > 2.2;
        const isWarn = this.overloadTimer > 0.2 || this.starveTimer > 0.2;

        ctx.fillStyle = "#111722";
        ctx.strokeStyle = isCritical
            ? "#ef4444"
            : isWarn
                ? "#eab308"
                : this.id === "A"
                    ? "#38bdf8"
                    : "#f59e0b";
        ctx.lineWidth = 2.5 + this.pulse * 1.5;
        ctx.beginPath();
        ctx.roundRect(this.x, this.y, this.width, this.height, 8);
        ctx.fill();
        ctx.stroke();

        const pad = 8;
        const innerH = this.height - pad * 2;
        const safeTop = this.y + pad + innerH * (1 - 0.85);
        const safeBottom = this.y + pad + innerH * (1 - 0.2);

        ctx.fillStyle = "rgba(34, 197, 94, 0.08)";
        ctx.fillRect(this.x + 4, safeTop, this.width - 8, safeBottom - safeTop);

        const fillH = innerH * (this.level / 100);
        const fillY = this.y + this.height - pad - fillH;
        const grad = ctx.createLinearGradient(0, fillY, 0, this.y + this.height);
        if (this.level >= 90) {
            grad.addColorStop(0, "#ef4444");
            grad.addColorStop(1, "#991b1b");
        } else if (this.enforceBalance && this.level <= 18) {
            grad.addColorStop(0, "#eab308");
            grad.addColorStop(1, "#78350f");
        } else {
            grad.addColorStop(0, "#22c55e");
            grad.addColorStop(1, "#15803d");
        }

        ctx.fillStyle = grad;
        ctx.fillRect(this.x + 7, fillY, this.width - 14, Math.max(0, fillH));

        ctx.save();
        ctx.beginPath();
        ctx.rect(this.x + 7, fillY, this.width - 14, Math.max(0, fillH));
        ctx.clip();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
        ctx.lineWidth = 2;
        for (let cy = this.y + this.flowOffset; cy < this.y + this.height; cy += 28) {
            const cx = this.x + this.width / 2;
            ctx.beginPath();
            ctx.moveTo(cx - 12, cy - 6);
            ctx.lineTo(cx, cy + 4);
            ctx.lineTo(cx + 12, cy - 6);
            ctx.stroke();
        }
        ctx.restore();

        if (this.enforceBalance) {
            ctx.setLineDash([4, 3]);
            ctx.strokeStyle = "#4ade80";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(this.x + 3, safeTop);
            ctx.lineTo(this.x + this.width - 3, safeTop);
            ctx.moveTo(this.x + 3, safeBottom);
            ctx.lineTo(this.x + this.width - 3, safeBottom);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 12px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillText(this.label, this.x + this.width / 2, this.y - 12);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 14px Consolas, monospace";
        ctx.fillText(`${Math.round(this.level)}%`, this.x + this.width / 2, this.y + this.height + 18);

        if (this.overloadTimer > 0.3) {
            ctx.fillStyle = "#fca5a5";
            ctx.font = "bold 11px Consolas, monospace";
            ctx.fillText("OVERLOAD!", this.x + this.width / 2, this.y + this.height + 34);
        } else if (this.starveTimer > 0.3) {
            ctx.fillStyle = "#fde047";
            ctx.font = "bold 11px Consolas, monospace";
            ctx.fillText("LOW FLOW!", this.x + this.width / 2, this.y + this.height + 34);
        }

        ctx.restore();
    }
}

class Centrifuge {
    constructor(config, orePool) {
        this.id = config.id;
        this.label = config.label;
        this.x = config.x;
        this.y = config.y;
        this.radius = config.radius;
        this.ringRadius = config.ringRadius;
        this.channelCount = config.channelCount;
        this.rotSpeed = config.rotSpeed;
        this.radialBaseSpeed = config.radialBaseSpeed;
        this.spawnIntervalStart = config.spawnIntervalStart;
        this.spawnIntervalEnd = config.spawnIntervalEnd;
        this.spawnTimer = config.initialSpawnDelay;
        this.targetCount = config.targetCount;
        this.orePool = orePool;

        this.angle = 0;
        this.angularVel = 0;
        this.selected = false;
        this.particles = [];
        this.feedQueue = [this.pickRandomOre(), this.pickRandomOre()];
        this.accumulation = 0;
        this.separatedCount = 0;
        this.jamFlash = 0;

        this.bays = config.bays.map((b) => new CollectorRing(b, this));
        this.hoppers = config.hoppers.map((h) => new AugerHopper(h, this));
    }

    pickRandomOre() {
        return this.orePool[Math.floor(Math.random() * this.orePool.length)];
    }

    activateHoppers() {
        this.hoppers.forEach((h) => {
            h.active = true;
        });
    }

    setInput(rotDir, dt) {
        const targetVel = rotDir * this.rotSpeed;
        const accel = 16;
        this.angularVel += (targetVel - this.angularVel) * Math.min(1, accel * dt);
        this.angle = normalizeAngle(this.angle + this.angularVel * dt);
    }

    getTopChannelIndex() {
        let bestIdx = 0;
        let bestDiff = Infinity;
        for (let i = 0; i < this.channelCount; i++) {
            const chAngle = normalizeAngle(this.angle + (i * Math.PI * 2) / this.channelCount);
            const diff = Math.abs(angleDiff(chAngle, -Math.PI / 2));
            if (diff < bestDiff) {
                bestDiff = diff;
                bestIdx = i;
            }
        }
        return bestIdx;
    }

    isChannelBusyNearHub(channelIdx) {
        return this.particles.some(
            (p) => p.state !== "routed" && p.state !== "dead" && p.channelIdx === channelIdx && p.r < 44
        );
    }

    update(dt, rotDir, progressRatio, callbacks) {
        this.setInput(rotDir, dt);
        this.bays.forEach((b) => b.update(dt));
        this.hoppers.forEach((h) => h.update(dt));
        if (this.jamFlash > 0) this.jamFlash = Math.max(0, this.jamFlash - dt * 2.5);

        const activeInDrum = this.particles.filter(
            (p) => p.state === "in_channel" || p.state === "entering"
        ).length;
        if (activeInDrum <= 2 && this.accumulation > 0) {
            this.accumulation = Math.max(0, this.accumulation - 3.5 * dt);
        }

        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
            const topIdx = this.getTopChannelIndex();
            if (this.isChannelBusyNearHub(topIdx)) {
                this.accumulation = Math.min(100, this.accumulation + 9);
                this.jamFlash = 0.7;
                this.spawnTimer = 0.38;
            } else {
                const nextOre = this.feedQueue.shift();
                this.feedQueue.push(this.pickRandomOre());
                this.particles.push(new OreParticle(nextOre, this, topIdx));
                callbacks.onOreSpawn();
                const interval =
                    this.spawnIntervalStart + (this.spawnIntervalEnd - this.spawnIntervalStart) * progressRatio;
                this.spawnTimer = interval;
            }
        }

        this.particles.forEach((p) =>
            p.update(dt, {
                onExitRim: (particle, exitAngle) => this.handleParticleExit(particle, exitAngle, callbacks)
            })
        );
        this.particles = this.particles.filter((p) => p.state !== "dead");

        if (this.accumulation >= 100) {
            callbacks.onAccumulationFail(this);
        }
    }

    handleParticleExit(particle, exitAngle, callbacks) {
        for (const hopper of this.hoppers) {
            if (hopper.active && hopper.containsAngle(exitAngle)) {
                const critical = hopper.addClog(34);
                callbacks.onHopperHit(this, hopper, exitAngle, critical);
                return;
            }
        }

        for (const bay of this.bays) {
            if (bay.containsAngle(exitAngle)) {
                if (bay.oreType === particle.oreType) {
                    bay.flash = 1.0;
                    this.separatedCount++;
                    callbacks.onCorrectSort(this, bay, particle, exitAngle);
                } else {
                    bay.errorFlash = 1.0;
                    this.accumulation = Math.min(100, this.accumulation + 16);
                    this.jamFlash = 0.85;
                    callbacks.onMisSort(this, bay, particle, exitAngle);
                }
                return;
            }
        }

        this.accumulation = Math.min(100, this.accumulation + 10);
        this.jamFlash = 0.5;
        callbacks.onBaffleHit(this, particle, exitAngle);
    }

    draw(ctx, showChuteBadges, chutesById) {
        ctx.save();

        // Conduit pipes connecting collector bays to output chutes
        for (const bay of this.bays) {
            const chute = chutesById[bay.chuteId];
            if (!chute) continue;
            const start = bay.getAnchorPoint(14);
            const end = chute.getCenter();
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(start.x, start.y);
            const midX = (start.x + end.x) * 0.5;
            ctx.quadraticCurveTo(midX, start.y, end.x, end.y);
            ctx.lineWidth = bay.flash > 0 ? 7 : 4.5;
            ctx.strokeStyle =
                bay.flash > 0
                    ? "#22c55e"
                    : bay.chuteId === "A"
                        ? "rgba(56, 189, 248, 0.28)"
                        : "rgba(245, 158, 11, 0.28)";
            ctx.stroke();
            ctx.restore();
        }

        // Outer perimeter ring track
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = "#2b3444";
        ctx.lineWidth = 18;
        ctx.stroke();

        this.bays.forEach((b) => b.draw(ctx, showChuteBadges));
        this.hoppers.forEach((h) => h.draw(ctx));

        // Blue indicator halo for active / selected centrifuge
        if (this.selected) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius + 10, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(56, 189, 248, 0.88)";
            ctx.lineWidth = 3.5;
            ctx.setLineDash([10, 6]);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        // Metallic centrifuge drum
        const drumGrad = ctx.createRadialGradient(this.x - 20, this.y - 20, 12, this.x, this.y, this.radius);
        drumGrad.addColorStop(0, "#334155");
        drumGrad.addColorStop(0.7, "#1e293b");
        drumGrad.addColorStop(1, "#0f172a");

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = drumGrad;
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = this.jamFlash > 0.2 ? "#ef4444" : this.selected ? "#38bdf8" : "#475569";
        ctx.stroke();

        // Rotating radial channels + visible alignment indicator mark
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        for (let i = 0; i < this.channelCount; i++) {
            const a = (i * Math.PI * 2) / this.channelCount;
            ctx.save();
            ctx.rotate(a);

            ctx.fillStyle = "#090d14";
            ctx.strokeStyle = i === 0 ? "#38bdf8" : "#475569";
            ctx.lineWidth = i === 0 ? 2.4 : 2;
            ctx.beginPath();
            ctx.roundRect(14, -13, this.radius - 16, 26, 5);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
            ctx.lineWidth = 1.5;
            for (let gx = 36; gx < this.radius - 16; gx += 22) {
                ctx.beginPath();
                ctx.moveTo(gx - 5, -6);
                ctx.lineTo(gx + 3, 0);
                ctx.lineTo(gx - 5, 6);
                ctx.stroke();
            }

            // Alignment notch on rim
            ctx.fillStyle = i === 0 ? "#38bdf8" : "#94a3b8";
            ctx.beginPath();
            ctx.arc(this.radius - 5, 0, 3.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#64748b";
            ctx.beginPath();
            ctx.arc(this.radius * 0.62, 28, 3, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
        ctx.restore();

        // Predictive trajectory dots on outer rim for particles in channel
        for (const p of this.particles) {
            if (p.state === "in_channel") {
                const wa = p.getWorldAngle();
                const tx = this.x + Math.cos(wa) * (this.ringRadius - 18);
                const ty = this.y + Math.sin(wa) * (this.ringRadius - 18);
                ctx.save();
                ctx.strokeStyle = ORE_TYPES[p.oreType].color;
                ctx.globalAlpha = 0.45 + 0.4 * (p.r / this.radius);
                ctx.setLineDash([3, 3]);
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(tx, ty);
                ctx.stroke();
                ctx.setLineDash([]);

                ctx.fillStyle = ORE_TYPES[p.oreType].color;
                ctx.beginPath();
                ctx.arc(tx, ty, 3.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        this.particles.forEach((p) => p.draw(ctx));

        // Central brass feed hub cap
        ctx.beginPath();
        ctx.arc(this.x, this.y, 20, 0, Math.PI * 2);
        ctx.fillStyle = "#92400e";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#fbbf24";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(this.x, this.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = "#0b0f16";
        ctx.fill();

        // Overhead Input Chute & Upcoming Ore Preview
        const pipeX = this.x;
        const pipeTop = this.y - this.ringRadius - 68;
        const pipeBot = this.y - 20;
        ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(pipeX - 18, pipeTop, 36, 56, 6);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "rgba(251, 191, 36, 0.25)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(pipeX, pipeTop + 56);
        ctx.lineTo(pipeX, pipeBot);
        ctx.stroke();

        ctx.fillStyle = "#94a3b8";
        ctx.font = "bold 9px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillText("INPUT", pipeX, pipeTop - 6);
        drawOreShape(ctx, pipeX, pipeTop + 40, 8.5, this.feedQueue[0], 0);
        drawOreShape(ctx, pipeX, pipeTop + 16, 6.5, this.feedQueue[1], 0);

        // Blue active label & angle / progress under ring
        const labelY = this.y + this.ringRadius + 50;
        ctx.fillStyle = this.selected ? "#7dd3fc" : "#cbd5e1";
        ctx.font = "bold 12px Consolas, monospace";
        ctx.textAlign = "center";
        const deg = angleToDegrees(this.angle);
        const laneText = `${this.label} • ${deg}° • ${this.separatedCount}/${this.targetCount}`;
        ctx.fillText(this.selected ? `► ${laneText} [ACTIVE] ◄` : `${laneText} (CLICK)`, this.x, labelY);

        ctx.restore();
    }
}

// ============================================================================
// INPUT, HUD, LEVEL MANAGER, AND MAIN GAME CONTROLLER
// ============================================================================

class InputHandler {
    constructor(canvas, game) {
        this.canvas = canvas;
        this.game = game;
        this.keys = new Set();
        this.buttonRot = { "1": 0, "2": 0 };

        window.addEventListener("keydown", (e) => this.onKeyDown(e));
        window.addEventListener("keyup", (e) => this.onKeyUp(e));
        canvas.addEventListener("mousedown", (e) => this.onCanvasClick(e));

        this.bindHoldButton("btn-rot-left-a", "1", -1);
        this.bindHoldButton("btn-rot-right-a", "1", 1);
        this.bindHoldButton("btn-rot-left-b", "2", -1);
        this.bindHoldButton("btn-rot-right-b", "2", 1);

        document.getElementById("btn-select-a").addEventListener("click", () => {
            this.game.selectDrum("1");
        });
        document.getElementById("btn-select-b").addEventListener("click", () => {
            this.game.selectDrum("2");
        });
    }

    bindHoldButton(elementId, drumId, dir) {
        const btn = document.getElementById(elementId);
        if (!btn) return;
        const start = (e) => {
            e.preventDefault();
            this.game.audio.ensureContext();
            this.game.selectDrum(drumId, true);
            this.buttonRot[drumId] = dir;
            btn.classList.add("pressed");
        };
        const end = () => {
            if (this.buttonRot[drumId] === dir) {
                this.buttonRot[drumId] = 0;
            }
            btn.classList.remove("pressed");
        };
        btn.addEventListener("mousedown", start);
        btn.addEventListener("touchstart", start, { passive: false });
        window.addEventListener("mouseup", end);
        window.addEventListener("touchend", end);
        btn.addEventListener("mouseleave", end);
    }

    onKeyDown(e) {
        const code = e.code;
        if (["ArrowLeft", "ArrowRight", "Space"].includes(code)) {
            e.preventDefault();
        }
        this.game.audio.ensureContext();

        if (!e.repeat) {
            if (code === "Escape") {
                if (this.game.state !== "MAIN_MENU") {
                    this.game.showMenu();
                }
                return;
            }
            if (code === "Space") {
                if (this.game.isPlaying() || this.game.state === "PAUSED") {
                    this.game.togglePause();
                }
                return;
            }
            if (code === "KeyR") {
                if (this.game.isPlaying() || ["PAUSED", "GAME_OVER", "VICTORY"].includes(this.game.state)) {
                    this.game.restartLevel();
                }
                return;
            }
            if (code === "Digit1" && this.game.isPlaying()) {
                this.game.selectDrum("1");
                return;
            }
            if (code === "Digit2" && this.game.isPlaying() && this.game.levelManager.drums.length > 1) {
                this.game.selectDrum("2");
                return;
            }
        }

        this.keys.add(code);
    }

    onKeyUp(e) {
        this.keys.delete(e.code);
    }

    onCanvasClick(e) {
        if (!this.game.isPlaying()) return;
        this.game.audio.ensureContext();
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.canvas.width / rect.width;
        const scaleY = this.canvas.height / rect.height;
        const mx = (e.clientX - rect.left) * scaleX;
        const my = (e.clientY - rect.top) * scaleY;

        for (const drum of this.game.levelManager.drums) {
            if (Math.hypot(mx - drum.x, my - drum.y) <= drum.ringRadius + 34) {
                this.game.selectDrum(drum.id);
                return;
            }
        }
    }

    getRotationForDrum(drumId, selectedDrumId) {
        let dir = this.buttonRot[drumId] || 0;
        if (drumId === selectedDrumId) {
            if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) dir -= 1;
            if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) dir += 1;
        }
        return Math.max(-1, Math.min(1, dir));
    }

    clear() {
        this.keys.clear();
        this.buttonRot["1"] = 0;
        this.buttonRot["2"] = 0;
        document.querySelectorAll(".btn-ctrl.pressed").forEach((el) => el.classList.remove("pressed"));
    }
}

class HUD {
    constructor() {
        this.bar = document.getElementById("hud-bar");
        this.dock = document.getElementById("control-dock");
        this.dockLaneB = document.getElementById("dock-lane-b");
        this.elLevel = document.getElementById("hud-level");
        this.elScore = document.getElementById("hud-score");
        this.elProgress = document.getElementById("hud-progress");
        this.elAngle = document.getElementById("hud-angle");
        this.elLaneGroup = document.getElementById("hud-lane-progress");
        this.elLane1Pill = document.getElementById("hud-lane1-pill");
        this.elLane2Pill = document.getElementById("hud-lane2-pill");
        this.elChuteABand = document.getElementById("hud-chute-a-band");
        this.elChuteAFill = document.getElementById("hud-chute-a-fill");
        this.elChuteAVal = document.getElementById("hud-chute-a-val");
        this.elChuteBCard = document.getElementById("hud-chute-b-card");
        this.elChuteBFill = document.getElementById("hud-chute-b-fill");
        this.elChuteBVal = document.getElementById("hud-chute-b-val");
        this.elClogFill = document.getElementById("hud-clog-fill");
        this.elClogVal = document.getElementById("hud-clog-val");
        this.elAccumFill = document.getElementById("hud-accum-fill");
        this.elAccumVal = document.getElementById("hud-accum-val");
        this.elTimer = document.getElementById("hud-timer");
        this.elAlert = document.getElementById("hud-alert-pill");
        this.btnSelectA = document.getElementById("btn-select-a");
        this.btnSelectB = document.getElementById("btn-select-b");
    }

    setVisible(visible) {
        this.bar.classList.toggle("hidden", !visible);
        this.dock.classList.toggle("hidden", !visible);
    }

    configureForLevel(config, selectedDrumId) {
        this.elLevel.textContent = config.shortName;
        const isDual = config.drums.length > 1;
        this.elChuteBCard.classList.toggle("hidden", !isDual);
        this.elChuteABand.classList.toggle("hidden", !isDual);
        this.dockLaneB.classList.toggle("hidden", !isDual);
        this.elLaneGroup.classList.toggle("hidden", !isDual);
        this.updateSelection(selectedDrumId, isDual);
    }

    updateSelection(selectedDrumId, isDual) {
        this.btnSelectA.classList.toggle("active", selectedDrumId === "1");
        this.btnSelectA.innerHTML =
            selectedDrumId === "1" ? "CENTRIFUGE 1 [ACTIVE] <kbd>1</kbd>" : "CENTRIFUGE 1 <kbd>1</kbd>";
        if (isDual) {
            this.btnSelectB.classList.toggle("active", selectedDrumId === "2");
            this.btnSelectB.innerHTML =
                selectedDrumId === "2" ? "CENTRIFUGE 2 [ACTIVE] <kbd>2</kbd>" : "CENTRIFUGE 2 <kbd>2</kbd>";
        }
    }

    update(levelMgr, score, selectedDrumId) {
        const cfg = levelMgr.config;
        this.elScore.textContent = score.toLocaleString();

        const cappedTotal = levelMgr.drums.reduce(
            (sum, d) => sum + Math.min(d.targetCount, d.separatedCount),
            0
        );
        this.elProgress.textContent = `${cappedTotal} / ${cfg.targetTotal}`;

        const activeDrum = levelMgr.drumsById[selectedDrumId] || levelMgr.drums[0];
        this.elAngle.textContent = `${angleToDegrees(activeDrum.angle)}°`;

        // Separate progress indicators for both lanes in Level 2
        if (levelMgr.drums.length > 1) {
            const d1 = levelMgr.drumsById["1"];
            const d2 = levelMgr.drumsById["2"];
            this.elLane1Pill.textContent = `LANE 1: ${Math.min(d1.targetCount, d1.separatedCount)}/${d1.targetCount}`;
            this.elLane2Pill.textContent = `LANE 2: ${Math.min(d2.targetCount, d2.separatedCount)}/${d2.targetCount}`;

            this.elLane1Pill.className = `lane-pill ${d1.separatedCount >= d1.targetCount ? "done" : selectedDrumId === "1" ? "active-blue" : ""
                }`;
            this.elLane2Pill.className = `lane-pill ${d2.separatedCount >= d2.targetCount ? "done" : selectedDrumId === "2" ? "active-blue" : ""
                }`;
        }

        const chuteA = levelMgr.chutesById["A"];
        if (chuteA) {
            const lvl = Math.round(chuteA.level);
            this.elChuteAVal.textContent = `${lvl}%`;
            this.elChuteAFill.style.width = `${lvl}%`;
        }
        const chuteB = levelMgr.chutesById["B"];
        if (chuteB) {
            const lvl = Math.round(chuteB.level);
            this.elChuteBVal.textContent = `${lvl}%`;
            this.elChuteBFill.style.width = `${lvl}%`;
        }

        const maxClog = Math.round(levelMgr.getMaxClog());
        const maxAccum = Math.round(levelMgr.getMaxAccumulation());
        this.elClogVal.textContent = `${maxClog}%`;
        this.elClogFill.style.width = `${maxClog}%`;
        this.elClogFill.style.background =
            maxClog >= 70 ? "#ef4444" : maxClog >= 35 ? "#eab308" : "#22c55e";

        this.elAccumVal.textContent = `${maxAccum}%`;
        this.elAccumFill.style.width = `${maxAccum}%`;

        const rem = Math.max(0, Math.ceil(levelMgr.timeRemaining));
        const mins = Math.floor(rem / 60);
        const secs = rem % 60;
        this.elTimer.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
        this.elTimer.style.color = rem <= 20 ? "#fca5a5" : "#f1f5f9";

        const status = levelMgr.getSystemStatus();
        this.elAlert.textContent = status.label;
        this.elAlert.className = `hud-status-pill ${status.level}`;
    }
}

class LevelManager {
    constructor(config, game) {
        this.config = config;
        this.game = game;
        this.timeRemaining = config.timerSeconds;
        this.elapsed = 0;

        this.chutes = config.chutes.map((c) => new OutputChute(c));
        this.chutesById = {};
        this.chutes.forEach((c) => {
            this.chutesById[c.id] = c;
        });

        this.drums = config.drums.map((d) => new Centrifuge(d, config.orePool));
        this.drumsById = {};
        this.drums.forEach((d) => {
            this.drumsById[d.id] = d;
        });

        this.totalSeparated = 0;
        this.totalAttempts = 0;
        this.hoppersUnlocked = config.hopperActivationThreshold === 0;
        this.combo = 0;
    }

    getProgressRatio() {
        const capped = this.drums.reduce((s, d) => s + Math.min(d.targetCount, d.separatedCount), 0);
        return Math.min(1, capped / this.config.targetTotal);
    }

    getMaxClog() {
        let m = 0;
        for (const d of this.drums) {
            for (const h of d.hoppers) {
                if (h.clog > m) m = h.clog;
            }
        }
        return m;
    }

    getMaxAccumulation() {
        let m = 0;
        for (const d of this.drums) {
            if (d.accumulation > m) m = d.accumulation;
        }
        return m;
    }

    getSystemStatus() {
        const maxClog = this.getMaxClog();
        const maxAccum = this.getMaxAccumulation();
        const chuteWarn = this.chutes.some((c) => c.overloadTimer > 0.4 || c.starveTimer > 0.4);
        if (
            maxClog >= 70 ||
            maxAccum >= 75 ||
            this.chutes.some((c) => c.overloadTimer > 2 || c.starveTimer > 2.5)
        ) {
            return { label: "CRITICAL", level: "crit" };
        }
        if (maxClog >= 35 || maxAccum >= 45 || chuteWarn) {
            return { label: "WARNING", level: "warn" };
        }
        if (!this.hoppersUnlocked) {
            return { label: "TUTORIAL", level: "" };
        }
        return { label: "NOMINAL", level: "" };
    }

    isObjectiveMet() {
        // Every drum lane must complete its required separation count
        for (const d of this.drums) {
            if (d.separatedCount < d.targetCount) return false;
        }
        // In Level 2, both output chutes must remain operational
        for (const c of this.chutes) {
            if (c.enforceBalance && (c.level >= 96 || c.level <= 10)) {
                return false;
            }
        }
        return true;
    }

    update(dt, input, selectedDrumId) {
        this.elapsed += dt;
        this.timeRemaining -= dt;
        if (this.timeRemaining <= 0) {
            this.timeRemaining = 0;
            this.game.triggerGameOver("Shift timer expired before separation quota was completed.");
            return;
        }

        for (const chute of this.chutes) {
            const failReason = chute.update(dt, this.elapsed);
            if (failReason) {
                this.game.triggerGameOver(failReason);
                return;
            }
        }

        const prog = this.getProgressRatio();

        for (const drum of this.drums) {
            const rotDir = input.getRotationForDrum(drum.id, selectedDrumId);
            if (rotDir !== 0) {
                this.game.audio.playServoTick();
            }
            drum.selected = drum.id === selectedDrumId;

            drum.update(dt, rotDir, prog, {
                onOreSpawn: () => this.game.audio.playEntry(),
                onCorrectSort: (d, bay, particle, exitAngle) => {
                    this.totalAttempts++;
                    this.totalSeparated++;
                    this.combo++;

                    const ore = ORE_TYPES[particle.oreType];
                    const bonus = Math.min(100, (this.combo - 1) * 15);
                    const pts = ore.points + bonus;
                    this.game.score += pts;

                    const chute = this.chutesById[bay.chuteId];
                    if (chute) chute.addThroughput();

                    particle.state = "routed";
                    particle.routeTimer = 0;
                    particle.startX = particle.x;
                    particle.startY = particle.y;
                    const chuteCenter = chute ? chute.getCenter() : bay.getAnchorPoint(30);
                    particle.targetX = chuteCenter.x;
                    particle.targetY = chuteCenter.y;

                    const ex = d.x + Math.cos(exitAngle) * d.ringRadius;
                    const ey = d.y + Math.sin(exitAngle) * d.ringRadius;
                    this.game.spawnSparks(ex, ey, "#22c55e", 10);
                    this.game.spawnText(ex, ey - 10, `+${pts} ${ore.shortLabel}`, "#4ade80");
                    this.game.audio.playSuccess(particle.oreType);

                    if (!this.hoppersUnlocked && this.totalSeparated >= this.config.hopperActivationThreshold) {
                        this.hoppersUnlocked = true;
                        this.drums.forEach((dr) => dr.activateHoppers());
                        this.game.audio.playHopperOnline();
                        this.game.showBanner("AUGER HOPPER ONLINE — AVOID EJECTING ORES INTO THE BOTTOM HOPPER!", true);
                    }

                    if (this.isObjectiveMet()) {
                        this.game.triggerVictory();
                    }
                },
                onMisSort: (d, bay, particle, exitAngle) => {
                    this.totalAttempts++;
                    this.combo = 0;
                    this.game.score = Math.max(0, this.game.score - 40);
                    const ex = d.x + Math.cos(exitAngle) * d.ringRadius;
                    const ey = d.y + Math.sin(exitAngle) * d.ringRadius;
                    this.game.spawnSparks(ex, ey, "#ef4444", 12);
                    this.game.spawnText(ex, ey - 10, "WRONG BAY!", "#fca5a5");
                    this.game.audio.playMiss();
                },
                onHopperHit: (d, hopper, exitAngle, isCritical) => {
                    this.totalAttempts++;
                    this.combo = 0;
                    const ex = d.x + Math.cos(exitAngle) * d.ringRadius;
                    const ey = d.y + Math.sin(exitAngle) * d.ringRadius;
                    this.game.spawnSparks(ex, ey, "#eab308", 16);
                    this.game.spawnText(ex, ey - 12, "HOPPER CLOG +34%!", "#fde047");
                    this.game.audio.playHopperClog();
                    this.game.screenShake = 0.25;
                    if (isCritical) {
                        this.game.triggerGameOver(
                            `Critical Auger Hopper blockage (${hopper.id}) reached 100% capacity!`
                        );
                    }
                },
                onBaffleHit: (d, particle, exitAngle) => {
                    this.totalAttempts++;
                    this.combo = 0;
                    const ex = d.x + Math.cos(exitAngle) * d.ringRadius;
                    const ey = d.y + Math.sin(exitAngle) * d.ringRadius;
                    this.game.spawnSparks(ex, ey, "#94a3b8", 7);
                    this.game.spawnText(ex, ey - 8, "BAFFLE JAM", "#cbd5e1");
                    this.game.audio.playMiss();
                },
                onAccumulationFail: (d) => {
                    this.game.triggerGameOver(
                        `Excessive material accumulation in ${d.label} backed up the feed throat!`
                    );
                }
            });
        }
    }
}

class Game {
    constructor() {
        this.canvas = document.getElementById("game-canvas");
        this.ctx = this.canvas.getContext("2d");
        this.audio = new SoundEngine();
        this.hud = new HUD();
        this.input = new InputHandler(this.canvas, this);

        // Game states: MAIN_MENU, INSTRUCTIONS, TUTORIAL, LEVEL_1, LEVEL_2, PAUSED, VICTORY, GAME_OVER
        this.state = "MAIN_MENU";
        this.activeLevelId = 1;
        this.selectedDrumId = "1";
        this.levelManager = null;
        this.score = 0;
        this.sparks = [];
        this.floatingTexts = [];
        this.screenShake = 0;
        this.bannerTimer = 0;

        this.screens = {
            MAIN_MENU: document.getElementById("screen-menu"),
            INSTRUCTIONS: document.getElementById("screen-instructions"),
            TUTORIAL: document.getElementById("screen-tutorial"),
            PAUSED: document.getElementById("screen-pause"),
            VICTORY: document.getElementById("screen-victory"),
            GAME_OVER: document.getElementById("screen-gameover")
        };
        this.bannerEl = document.getElementById("event-banner");

        this.bindUI();
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
    }

    isPlaying() {
        return this.state === "LEVEL_1" || this.state === "LEVEL_2";
    }

    bindUI() {
        document.getElementById("btn-start-game").addEventListener("click", () => this.showTutorial());
        document.getElementById("btn-instructions").addEventListener("click", () => this.showInstructions());
        document.getElementById("btn-close-instructions").addEventListener("click", () => this.showMenu());
        document.getElementById("btn-start-from-inst").addEventListener("click", () => this.showTutorial());

        document.getElementById("btn-begin-l1").addEventListener("click", () => this.startLevel(1));
        document.getElementById("btn-tut-menu").addEventListener("click", () => this.showMenu());

        const toggleSfx = () => {
            const on = this.audio.toggle();
            document.getElementById("btn-sound-menu").textContent = `SOUND: ${on ? "ON" : "OFF"}`;
            document.getElementById("btn-sound-hud").textContent = `SFX: ${on ? "ON" : "OFF"}`;
        };
        document.getElementById("btn-sound-menu").addEventListener("click", toggleSfx);
        document.getElementById("btn-sound-hud").addEventListener("click", toggleSfx);

        document.getElementById("btn-pause-hud").addEventListener("click", () => this.togglePause());
        document.getElementById("btn-resume").addEventListener("click", () => this.togglePause());
        document.getElementById("btn-restart-hud").addEventListener("click", () => this.restartLevel());
        document.getElementById("btn-restart-pause").addEventListener("click", () => this.restartLevel());
        document.getElementById("btn-replay-victory").addEventListener("click", () => this.restartLevel());
        document.getElementById("btn-retry").addEventListener("click", () => this.restartLevel());

        document.getElementById("btn-next-level").addEventListener("click", () => {
            if (this.activeLevelId === 1) {
                this.startLevel(2);
            } else {
                this.showMenu();
            }
        });

        document.getElementById("btn-menu-hud").addEventListener("click", () => this.showMenu());
        document.getElementById("btn-menu-pause").addEventListener("click", () => this.showMenu());
        document.getElementById("btn-menu-victory").addEventListener("click", () => this.showMenu());
        document.getElementById("btn-menu-gameover").addEventListener("click", () => this.showMenu());
    }

    setState(newState) {
        this.state = newState;
        Object.entries(this.screens).forEach(([key, el]) => {
            el.classList.toggle("hidden", key !== newState);
        });
        const inGame = newState === "LEVEL_1" || newState === "LEVEL_2" || newState === "PAUSED";
        this.hud.setVisible(inGame);
    }

    showMenu() {
        this.input.clear();
        this.hideBanner();
        this.setState("MAIN_MENU");
    }

    showInstructions() {
        this.setState("INSTRUCTIONS");
    }

    showTutorial() {
        this.setState("TUTORIAL");
    }

    startLevel(levelId) {
        this.audio.ensureContext();
        this.input.clear();
        this.activeLevelId = levelId;
        if (levelId === 1) this.score = 0;

        const cfg = LEVEL_CONFIGS[levelId];
        this.selectedDrumId = "1";
        this.levelManager = new LevelManager(cfg, this);
        this.sparks = [];
        this.floatingTexts = [];
        this.screenShake = 0;

        this.hud.configureForLevel(cfg, this.selectedDrumId);
        this.hud.update(this.levelManager, this.score, this.selectedDrumId);
        this.setState(levelId === 1 ? "LEVEL_1" : "LEVEL_2");

        if (levelId === 1) {
            this.showBanner("ROTATE DRUM (A / D) — ALIGN GOLD LEFT & COBALT RIGHT!", false);
        } else {
            this.showBanner("LEVEL 2: PRESS 1/2 OR CLICK DRUMS — BALANCE CHUTE A & CHUTE B!", false);
        }
    }

    restartLevel() {
        this.startLevel(this.activeLevelId);
    }

    togglePause() {
        if (this.isPlaying()) {
            this.input.clear();
            this.setState("PAUSED");
        } else if (this.state === "PAUSED") {
            this.setState(this.activeLevelId === 1 ? "LEVEL_1" : "LEVEL_2");
        }
    }

    selectDrum(drumId, silent = false) {
        if (!this.levelManager || !this.levelManager.drumsById[drumId]) return;
        if (this.selectedDrumId !== drumId) {
            this.selectedDrumId = drumId;
            if (!silent) this.audio.playSelect();
            this.hud.updateSelection(drumId, this.levelManager.drums.length > 1);
        }
    }

    showBanner(text, isDanger) {
        this.bannerEl.textContent = text;
        this.bannerEl.classList.remove("hidden");
        this.bannerEl.classList.toggle("danger", Boolean(isDanger));
        this.bannerTimer = 4.2;
    }

    hideBanner() {
        this.bannerEl.classList.add("hidden");
        this.bannerTimer = 0;
    }

    spawnSparks(x, y, color, count) {
        for (let i = 0; i < count; i++) {
            const a = Math.random() * Math.PI * 2;
            const spd = 60 + Math.random() * 140;
            this.sparks.push(
                new SparkParticle(x, y, Math.cos(a) * spd, Math.sin(a) * spd - 30, color, 0.45 + Math.random() * 0.25)
            );
        }
    }

    spawnText(x, y, text, color) {
        this.floatingTexts.push(new FloatingText(x, y, text, color));
    }

    triggerVictory() {
        this.input.clear();
        this.hideBanner();
        this.audio.playVictory();
        const lm = this.levelManager;
        const eff =
            lm.totalAttempts > 0 ? Math.round((lm.totalSeparated / lm.totalAttempts) * 100) : 100;
        const timeBonus = Math.round(lm.timeRemaining * 10);
        this.score += timeBonus;

        document.getElementById("vic-ores").textContent = lm.totalSeparated;
        document.getElementById("vic-eff").textContent = `${eff}%`;
        document.getElementById("vic-score").textContent = this.score.toLocaleString();

        const nextBtn = document.getElementById("btn-next-level");
        if (this.activeLevelId === 1) {
            document.getElementById("victory-eyebrow").textContent = "LEVEL 1 COMPLETED";
            document.getElementById("victory-title").textContent = "TUTORIAL CENTRIFUGE CLEARED";
            document.getElementById("victory-desc").textContent =
                `Separated ${lm.totalSeparated} ores (+${timeBonus} time bonus). Proceed to Dual-Target Challenge in Level 2.`;
            nextBtn.textContent = "PROCEED TO LEVEL 2";
        } else {
            document.getElementById("victory-eyebrow").textContent = "ALL LEVELS COMPLETED";
            document.getElementById("victory-title").textContent = "GRANARY ELEVATOR MASTERED";
            document.getElementById("victory-desc").textContent =
                `Completed both centrifuge lanes while balancing Chute A and Chute B (+${timeBonus} time bonus)!`;
            nextBtn.textContent = "RETURN TO MAIN MENU";
        }

        this.setState("VICTORY");
    }

    triggerGameOver(reason) {
        this.input.clear();
        this.hideBanner();
        this.audio.playGameOver();
        const lm = this.levelManager;
        document.getElementById("gameover-reason").textContent = reason;
        document.getElementById("go-ores").textContent = lm ? lm.totalSeparated : 0;
        document.getElementById("go-stage").textContent = this.activeLevelId;
        document.getElementById("go-score").textContent = this.score.toLocaleString();
        this.setState("GAME_OVER");
    }

    loop(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
        this.lastTime = now;

        if (this.isPlaying() && this.levelManager) {
            this.levelManager.update(dt, this.input, this.selectedDrumId);
            this.hud.update(this.levelManager, this.score, this.selectedDrumId);

            if (this.bannerTimer > 0) {
                this.bannerTimer -= dt;
                if (this.bannerTimer <= 0) this.hideBanner();
            }
            if (this.screenShake > 0) {
                this.screenShake = Math.max(0, this.screenShake - dt);
            }

            this.sparks.forEach((s) => s.update(dt));
            this.sparks = this.sparks.filter((s) => s.life > 0);
            this.floatingTexts.forEach((f) => f.update(dt));
            this.floatingTexts = this.floatingTexts.filter((f) => f.life > 0);
        }

        this.render();
        requestAnimationFrame((t) => this.loop(t));
    }

    drawIndustrialBackground(ctx) {
        const w = this.canvas.width;
        const h = this.canvas.height;

        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, "#12161f");
        bgGrad.addColorStop(0.55, "#191f2c");
        bgGrad.addColorStop(1, "#0f131a");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Terraced grain silo silhouettes
        ctx.fillStyle = "rgba(30, 38, 52, 0.55)";
        const silos = [
            { x: 40, y: 120, w: 90, h: 520 },
            { x: 145, y: 170, w: 75, h: 470 },
            { x: 1060, y: 165, w: 78, h: 475 },
            { x: 1152, y: 115, w: 92, h: 525 }
        ];
        for (const s of silos) {
            ctx.fillRect(s.x, s.y, s.w, s.h);
            ctx.beginPath();
            ctx.moveTo(s.x - 6, s.y);
            ctx.lineTo(s.x + s.w / 2, s.y - 36);
            ctx.lineTo(s.x + s.w + 6, s.y);
            ctx.closePath();
            ctx.fill();
        }

        // Structural catwalk beams
        ctx.strokeStyle = "rgba(71, 85, 105, 0.28)";
        ctx.lineWidth = 2;
        [95, 625].forEach((yLine) => {
            ctx.beginPath();
            ctx.moveTo(0, yLine);
            ctx.lineTo(w, yLine);
            ctx.stroke();
        });

        // Warm industrial overhead spotlights
        const lights = this.levelManager ? this.levelManager.drums : [{ x: 640, y: 360 }];
        for (const d of lights) {
            const glow = ctx.createRadialGradient(d.x, d.y - 40, 20, d.x, d.y, 260);
            glow.addColorStop(0, "rgba(245, 158, 11, 0.14)");
            glow.addColorStop(1, "rgba(245, 158, 11, 0)");
            ctx.fillStyle = glow;
            ctx.fillRect(d.x - 270, d.y - 270, 540, 540);
        }

        // Hazard trim floor
        ctx.fillStyle = "#161b24";
        ctx.fillRect(0, h - 42, w, 42);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, h - 42, w, 8);
        ctx.clip();
        ctx.fillStyle = "#92400e";
        for (let sx = -40; sx < w + 40; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, h - 34);
            ctx.lineTo(sx + 18, h - 34);
            ctx.lineTo(sx + 10, h - 42);
            ctx.lineTo(sx - 8, h - 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }

    render() {
        const ctx = this.ctx;
        ctx.save();

        if (this.screenShake > 0) {
            const mag = this.screenShake * 18;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
        }

        this.drawIndustrialBackground(ctx);

        if (this.levelManager) {
            const lm = this.levelManager;
            const isDual = lm.chutes.length > 1;

            ctx.fillStyle = "rgba(251, 191, 36, 0.75)";
            ctx.font = "bold 14px Consolas, monospace";
            ctx.textAlign = "left";
            ctx.fillText(lm.config.name, 26, 36);

            lm.chutes.forEach((chute) => chute.draw(ctx));
            lm.drums.forEach((drum) => drum.draw(ctx, isDual, lm.chutesById));

            this.sparks.forEach((s) => s.draw(ctx));
            this.floatingTexts.forEach((f) => f.draw(ctx));

            if (lm.config.id === 1 && !lm.hoppersUnlocked) {
                ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
                ctx.strokeStyle = "#38bdf8";
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.roundRect(26, 56, 318, 92, 7);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = "#7dd3fc";
                ctx.font = "bold 12px Consolas, monospace";
                ctx.textAlign = "left";
                ctx.fillText("TUTORIAL PHASE", 40, 78);
                ctx.fillStyle = "#e2e8f0";
                ctx.font = "12px Segoe UI, sans-serif";
                ctx.fillText("1. Ores drop into the top drum channel.", 40, 100);
                ctx.fillText("2. Rotate CCW (A) for Gold, CW (D) for Cobalt.", 40, 118);
                ctx.fillText(
                    `3. Auger hopper engages at ${lm.config.hopperActivationThreshold} ores (${lm.totalSeparated}/${lm.config.hopperActivationThreshold}).`,
                    40,
                    136
                );
            }
        }

        ctx.restore();
    }
}

window.addEventListener("DOMContentLoaded", () => {
    window.granaryGame = new Game();
});
