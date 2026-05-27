"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { useLang, useXP } from "@/lib/store";

// ── Project data ──────────────────────────────────────────────────────────────
const PROJECTS = {
  lineFollower: {
    name: "Line Follower Robot",
    nameBn: "লাইন ফলোয়ার রোবট",
    difficulty: "beginner",
    color: "#00d4ff",
    description: "Follows a black line using IR sensors. Simple, powerful, classic.",
    descBn: "IR সেন্সর দিয়ে কালো লাইন অনুসরণ করে। সহজ, শক্তিশালী, ক্লাসিক।",
    components: [
      { id: "ir_left", name: "IR Sensor (Left)", fn: "Detects black line on left side", code: "if (digitalRead(IR_LEFT) == LOW) turnRight();", realWorld: "Line following, edge detection" },
      { id: "ir_right", name: "IR Sensor (Right)", fn: "Detects black line on right side", code: "if (digitalRead(IR_RIGHT) == LOW) turnLeft();", realWorld: "Conveyor belt guidance" },
      { id: "motor_l", name: "Left DC Motor", fn: "Drives left wheel for movement", code: "analogWrite(ENA, 180); // 70% speed", realWorld: "Wheeled locomotion" },
      { id: "motor_r", name: "Right DC Motor", fn: "Drives right wheel for movement", code: "analogWrite(ENB, 180); // 70% speed", realWorld: "Differential steering" },
      { id: "arduino", name: "Arduino Uno", fn: "Processes sensor data & controls motors", code: "void loop() { readSensors(); navigate(); }", realWorld: "Robot brain / controller" },
      { id: "l298n", name: "L298N Motor Driver", fn: "Amplifies Arduino signals to drive motors", code: "digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);", realWorld: "Power electronics" },
      { id: "battery", name: "9V Battery", fn: "Powers all electronics", code: "// Ensure 9V goes to L298N VCC, 5V to Arduino", realWorld: "Portable power supply" },
    ],
    code: `// NexInnovator — Line Follower Robot
#define IR_LEFT  2
#define IR_RIGHT 3
#define ENA 9  // Left motor speed
#define ENB 10 // Right motor speed
#define IN1 4; #define IN2 5
#define IN3 6; #define IN4 7

void setup() {
  pinMode(IR_LEFT, INPUT);
  pinMode(IR_RIGHT, INPUT);
  pinMode(ENA, OUTPUT); pinMode(ENB, OUTPUT);
  pinMode(IN1,OUTPUT);  pinMode(IN2,OUTPUT);
  pinMode(IN3,OUTPUT);  pinMode(IN4,OUTPUT);
}

void forward() {
  digitalWrite(IN1,HIGH); digitalWrite(IN2,LOW);
  digitalWrite(IN3,HIGH); digitalWrite(IN4,LOW);
  analogWrite(ENA,180);   analogWrite(ENB,180);
}
void turnLeft() {
  analogWrite(ENA,60); analogWrite(ENB,180);
}
void turnRight() {
  analogWrite(ENA,180); analogWrite(ENB,60);
}
void loop() {
  bool L = digitalRead(IR_LEFT) == LOW;
  bool R = digitalRead(IR_RIGHT) == LOW;
  if (!L && !R) forward();
  else if (L && !R) turnLeft();
  else if (!L && R) turnRight();
  else { analogWrite(ENA,0); analogWrite(ENB,0); }
}`,
  },
  obstacleAvoider: {
    name: "Obstacle Avoiding Robot",
    nameBn: "বাধা পরিহার রোবট",
    difficulty: "beginner",
    color: "#10b981",
    description: "Uses ultrasonic sensor to detect and dodge obstacles autonomously.",
    descBn: "আল্ট্রাসোনিক সেন্সর দিয়ে স্বায়ত্তভাবে বাধা সনাক্ত করে এবং এড়িয়ে যায়।",
    components: [
      { id: "ultrasonic", name: "HC-SR04 Ultrasonic", fn: "Sends ultrasonic pulse, measures echo return time to calculate distance", code: "distance = pulseIn(ECHO_PIN, HIGH) / 58.0;", realWorld: "Parking sensors, self-driving cars" },
      { id: "servo", name: "SG90 Servo Motor", fn: "Rotates ultrasonic sensor left/right to scan wider area", code: "scanServo.write(90); // look forward\nscanServo.write(0);  // look left", realWorld: "Camera gimbal, radar systems" },
      { id: "motor_l", name: "Left DC Motor", fn: "Left wheel drive", code: "analogWrite(ENA, speed);", realWorld: "Differential drive robot" },
      { id: "motor_r", name: "Right DC Motor", fn: "Right wheel drive", code: "analogWrite(ENB, speed);", realWorld: "Differential drive robot" },
      { id: "arduino", name: "Arduino Uno", fn: "Decision-making brain", code: "if (distance < 20) stopAndTurn();", realWorld: "Embedded control systems" },
    ],
    code: `// NexInnovator — Obstacle Avoider
#include <Servo.h>
Servo scanServo;
#define TRIG 8
#define ECHO 9

long getDistance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void loop() {
  long d = getDistance();
  if (d > 30) {
    forward();
  } else {
    stopMotors();
    delay(300);
    // Scan left and right
    scanServo.write(0);   delay(500);
    long dLeft = getDistance();
    scanServo.write(180); delay(500);
    long dRight = getDistance();
    scanServo.write(90);
    // Turn toward more space
    if (dLeft > dRight) turnLeft(600);
    else turnRight(600);
  }
}`,
  },
  bluetoothCar: {
    name: "Bluetooth Controlled Car",
    nameBn: "ব্লুটুথ নিয়ন্ত্রিত গাড়ি",
    difficulty: "beginner",
    color: "#7c3aed",
    description: "Control via smartphone Bluetooth. The gateway to wireless robotics.",
    descBn: "স্মার্টফোন ব্লুটুথের মাধ্যমে নিয়ন্ত্রণ করুন। ওয়্যারলেস রোবোটিক্সের প্রবেশদ্বার।",
    components: [
      { id: "hc05", name: "HC-05 Bluetooth", fn: "Receives serial commands from Android phone via Bluetooth 2.0", code: "char cmd = Serial.read(); // 'F','B','L','R','S'", realWorld: "Wireless communication, IoT" },
      { id: "motor_l", name: "Left Motor", fn: "Left drive wheel", code: "if(cmd=='F') { forward(); }", realWorld: "Wheeled locomotion" },
      { id: "motor_r", name: "Right Motor", fn: "Right drive wheel", code: "if(cmd=='L') { turnLeft(); }", realWorld: "Differential steering" },
      { id: "arduino", name: "Arduino Uno", fn: "Parses Bluetooth commands and controls motors", code: "switch(cmd) { case 'F': forward(); break; }", realWorld: "Command processing" },
      { id: "l298n", name: "L298N Driver", fn: "Motor power amplifier", code: "// Handles 12V motor current safely", realWorld: "Power electronics buffer" },
    ],
    code: `// NexInnovator — Bluetooth Car
// Use "Bluetooth RC Controller" app on Android
#define ENA 5; #define ENB 6
#define IN1 7; #define IN2 8
#define IN3 9; #define IN4 10

void setup() {
  Serial.begin(9600); // HC-05 baud rate
  // Set all motor pins as OUTPUT
}

void loop() {
  if (Serial.available()) {
    char cmd = Serial.read();
    switch (cmd) {
      case 'F': forward(200);  break;
      case 'B': backward(200); break;
      case 'L': turnLeft(200); break;
      case 'R': turnRight(200);break;
      case 'S': stopMotors();  break;
    }
  }
}`,
  },
  selfBalancing: {
    name: "Self-Balancing Robot",
    nameBn: "স্ব-ব্যালেন্সিং রোবট",
    difficulty: "advanced",
    color: "#f0a500",
    description: "Uses PID control + MPU6050 gyroscope to balance on 2 wheels like a Segway.",
    descBn: "Segway-এর মতো ২ চাকায় ব্যালেন্স করতে PID কন্ট্রোল + MPU6050 জাইরোস্কোপ ব্যবহার করে।",
    components: [
      { id: "mpu6050", name: "MPU6050 IMU", fn: "6-DOF IMU: measures tilt angle and angular velocity at 1000Hz", code: "mpu.getAngle(&angle); // degrees from vertical", realWorld: "Drones, smartphones, VR headsets" },
      { id: "pid", name: "PID Controller (SW)", fn: "Software PID loop calculates motor correction every 10ms", code: "output = Kp*error + Ki*integral + Kd*derivative;", realWorld: "Industrial control, autopilot" },
      { id: "motor_l", name: "Left BLDC Motor", fn: "Precise speed control for balance", code: "setMotorSpeed(output);", realWorld: "Electric vehicles, robotics" },
      { id: "motor_r", name: "Right BLDC Motor", fn: "Precise speed control for balance", code: "setMotorSpeed(output);", realWorld: "Precision locomotion" },
      { id: "arduino", name: "Arduino Mega", fn: "Runs PID loop at 100Hz — needs fast processor", code: "// Main loop runs every 10ms", realWorld: "Real-time control systems" },
    ],
    code: `// NexInnovator — Self-Balancing Robot PID
#include <Wire.h>
#include <MPU6050.h>
MPU6050 mpu;
float Kp=15, Ki=0.5, Kd=1.2;
float setpoint=0, error, prevError=0;
float integral=0, derivative, output;

void loop() {
  float angle = getAngle(); // from MPU6050
  error = setpoint - angle;
  integral += error * 0.01;  // dt = 10ms
  derivative = (error - prevError) / 0.01;
  output = Kp*error + Ki*integral + Kd*derivative;
  prevError = error;
  // Clamp output
  output = constrain(output, -255, 255);
  setMotors(output);
  delay(10); // 100Hz control loop
}`,
  },
};

type ProjectKey = keyof typeof PROJECTS;
type ViewMode = "normal" | "wireframe" | "exploded" | "signal";

// ── Three.js scene builder ────────────────────────────────────────────────────
function initThreeScene(
  canvas: HTMLCanvasElement,
  projectKey: ProjectKey,
  mode: ViewMode,
  onComponentClick: (comp: { name: string; fn: string; code: string; realWorld: string }) => void
) {
  // Dynamic import Three.js from CDN via script tag approach
  const project = PROJECTS[projectKey];

  const W = canvas.clientWidth || 600;
  const H = canvas.clientHeight || 400;

  // Use canvas 2D as fallback — animated interactive diagram
  const ctx = canvas.getContext("2d")!;
  canvas.width = W;
  canvas.height = H;

  let animFrame: number;
  let t = 0;

  // Component hit zones
  const hitZones: { x: number; y: number; w: number; h: number; comp: typeof project.components[0] }[] = [];

  function draw() {
    t += 0.02;
    ctx.clearRect(0, 0, W, H);

    // Background
    const grad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H));
    grad.addColorStop(0, "#0f1e35");
    grad.addColorStop(1, "#050d1a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = "rgba(0,212,255,0.05)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    hitZones.length = 0;

    // Draw project-specific robot
    if (projectKey === "lineFollower") drawLineFollower(ctx, W, H, t, mode, hitZones, project.components, onComponentClick);
    else if (projectKey === "obstacleAvoider") drawObstacleAvoider(ctx, W, H, t, mode, hitZones, project.components, onComponentClick);
    else if (projectKey === "bluetoothCar") drawBluetoothCar(ctx, W, H, t, mode, hitZones, project.components, onComponentClick);
    else if (projectKey === "selfBalancing") drawSelfBalancing(ctx, W, H, t, mode, hitZones, project.components, onComponentClick);

    // Mode label
    ctx.fillStyle = project.color;
    ctx.font = "bold 11px 'Orbitron', monospace";
    ctx.textAlign = "left";
    ctx.fillText(`MODE: ${mode.toUpperCase()}`, 16, H - 16);

    animFrame = requestAnimationFrame(draw);
  }

  // Click handler
  function handleClick(e: MouseEvent) {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    for (const zone of hitZones) {
      if (mx >= zone.x && mx <= zone.x + zone.w && my >= zone.y && my <= zone.y + zone.h) {
        onComponentClick(zone.comp);
        break;
      }
    }
  }
  canvas.addEventListener("click", handleClick);

  draw();

  return () => {
    cancelAnimationFrame(animFrame);
    canvas.removeEventListener("click", handleClick);
  };
}

// ── Per-robot drawing functions ───────────────────────────────────────────────
type HZ = { x: number; y: number; w: number; h: number; comp: any }[];

function drawComponent(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number,
  label: string, color: string, icon: string, hitZones: HZ, comp: any, glow = false) {
  const r = 10;
  // Glow
  if (glow) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 20;
  }
  // Box
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.fillStyle = `${color}18`;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  // Icon
  ctx.font = `${Math.min(w, h) * 0.35}px serif`;
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff";
  ctx.fillText(icon, x + w / 2, y + h * 0.52);
  // Label
  ctx.font = `bold 9px 'Orbitron', monospace`;
  ctx.fillStyle = color;
  ctx.fillText(label.substring(0, 10), x + w / 2, y + h - 7);
  hitZones.push({ x, y, w, h, comp });
}

function drawWire(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number,
  color: string, animated = false, t = 0) {
  ctx.strokeStyle = animated ? `hsla(${(t * 100) % 360},100%,70%,0.8)` : `${color}60`;
  ctx.lineWidth = animated ? 2.5 : 1.5;
  ctx.setLineDash(animated ? [8, 4] : []);
  ctx.lineDashOffset = animated ? -t * 20 : 0;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  const mx = (x1 + x2) / 2;
  ctx.bezierCurveTo(mx, y1, mx, y2, x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawLineFollower(ctx: CanvasRenderingContext2D, W: number, H: number, t: number,
  mode: ViewMode, hitZones: HZ, comps: any[], onClick: any) {
  const cx = W / 2, cy = H / 2;
  const exp = mode === "exploded" ? 40 : 0;
  const wire = mode !== "wireframe";

  // Ground line
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 180, H - 40);
  ctx.lineTo(cx + 180, H - 40);
  ctx.stroke();
  // Black line on ground
  ctx.strokeStyle = "rgba(255,255,255,0.6)";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(cx - 60, H - 40);
  ctx.lineTo(cx + 60, H - 40);
  ctx.stroke();

  // Chassis
  ctx.fillStyle = mode === "wireframe" ? "transparent" : "rgba(15,30,53,0.9)";
  ctx.strokeStyle = "#00d4ff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cx - 80, cy - 40, 160, 80, 12);
  ctx.fill(); ctx.stroke();

  // Wheels
  for (const [wx, wy] of [[cx - 80, cy - 30 - exp], [cx - 80, cy + 10 + exp], [cx + 60, cy - 30 - exp], [cx + 60, cy + 10 + exp]]) {
    ctx.fillStyle = mode === "wireframe" ? "transparent" : "#1a2d4a";
    ctx.strokeStyle = "#7c3aed";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(wx as number, wy as number, 18, 10, Math.PI / 2, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Wheel spin animation
    ctx.strokeStyle = "rgba(124,58,237,0.5)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      const a = t * 3 + (i * Math.PI * 2) / 3;
      ctx.beginPath();
      ctx.moveTo(wx as number, wy as number);
      ctx.lineTo((wx as number) + Math.cos(a) * 8, (wy as number) + Math.sin(a) * 8);
      ctx.stroke();
    }
  }

  // Components
  const c = comps;
  drawComponent(ctx, cx - 30 - exp * 0.5, cy - 30, 60, 40, "ARDUINO", "#00d4ff", "🧠", hitZones, c[4]);
  drawComponent(ctx, cx - 100 - exp, cy - 15, 50, 30, "IR LEFT", "#10b981", "👁️", hitZones, c[0], true);
  drawComponent(ctx, cx + 50 + exp, cy - 15, 50, 30, "IR RIGHT", "#10b981", "👁️", hitZones, c[1], true);
  drawComponent(ctx, cx - 30 - exp * 0.3, cy - 80 - exp, 60, 30, "L298N", "#f0a500", "⚡", hitZones, c[5]);
  drawComponent(ctx, cx + 30 + exp * 0.5, cy + 20, 50, 25, "BATTERY", "#ff4d6d", "🔋", hitZones, c[6]);

  // Signal flow animation
  if (mode === "signal") {
    drawWire(ctx, cx - 100, cy, cx - 30, cy - 10, "#10b981", true, t);
    drawWire(ctx, cx + 100, cy, cx + 30, cy - 10, "#10b981", true, t + 1);
    drawWire(ctx, cx, cy - 30, cx, cy - 80, "#00d4ff", true, t + 0.5);
    drawWire(ctx, cx, cy - 65, cx - 80, cy - 30, "#f0a500", true, t + 0.3);
  } else if (wire) {
    drawWire(ctx, cx - 75, cy, cx - 30, cy, "#10b981");
    drawWire(ctx, cx + 75, cy, cx + 30, cy, "#10b981");
    drawWire(ctx, cx, cy - 30, cx, cy - 65, "#00d4ff");
  }

  // Sensor pulse
  if (mode !== "wireframe") {
    const pulseR = Math.abs(Math.sin(t * 3)) * 20 + 5;
    ctx.strokeStyle = "rgba(16,185,129,0.3)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx - 75, cy - 5, pulseR, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawObstacleAvoider(ctx: CanvasRenderingContext2D, W: number, H: number, t: number,
  mode: ViewMode, hitZones: HZ, comps: any[], onClick: any) {
  const cx = W / 2, cy = H / 2;
  const exp = mode === "exploded" ? 35 : 0;

  // Chassis
  ctx.fillStyle = mode === "wireframe" ? "transparent" : "rgba(16,185,129,0.08)";
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cx - 75, cy - 45, 150, 90, 15);
  ctx.fill(); ctx.stroke();

  // Servo + ultrasonic
  const servoX = cx - 20;
  const servoY = cy - 80 - exp;
  drawComponent(ctx, servoX - 10, servoY - 15, 50, 30, "SERVO", "#7c3aed", "🔄", hitZones, comps[1]);

  // Ultrasonic — rotate with servo animation
  const scanAngle = Math.sin(t * 0.8) * 0.5;
  ctx.save();
  ctx.translate(cx, servoY - 10);
  ctx.rotate(scanAngle);

  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 2;
  ctx.fillStyle = "rgba(16,185,129,0.15)";
  ctx.beginPath();
  ctx.roundRect(-25, -15, 50, 30, 6);
  ctx.fill(); ctx.stroke();
  ctx.font = "14px serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff";
  ctx.fillText("📡", 0, 5);

  // Scan beam
  ctx.strokeStyle = `rgba(16,185,129,${0.4 - Math.abs(Math.sin(t * 2)) * 0.3})`;
  ctx.lineWidth = 1;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.lineTo(Math.sin(i * 0.3) * 80, -80);
    ctx.stroke();
  }
  ctx.restore();

  // Hitzone for ultrasonic
  hitZones.push({ x: cx - 25, y: servoY - 25, w: 50, h: 30, comp: comps[0] });

  drawComponent(ctx, cx - 30, cy - 20, 60, 40, "ARDUINO", "#00d4ff", "🧠", hitZones, comps[4]);
  drawComponent(ctx, cx - 80 - exp, cy - 10, 40, 28, "MOTOR L", "#f0a500", "⚙️", hitZones, comps[2]);
  drawComponent(ctx, cx + 40 + exp, cy - 10, 40, 28, "MOTOR R", "#f0a500", "⚙️", hitZones, comps[3]);

  // Obstacle
  ctx.fillStyle = "rgba(255,77,109,0.1)";
  ctx.strokeStyle = "rgba(255,77,109,0.4)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(cx - 30, cy - 180, 60, 40, 8);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ff4d6d";
  ctx.font = "11px 'Orbitron', monospace";
  ctx.textAlign = "center";
  ctx.fillText("OBSTACLE", cx, cy - 155);

  if (mode === "signal") {
    drawWire(ctx, cx, cy - 45, cx, servoY, "#10b981", true, t);
    drawWire(ctx, cx - 60, cy, cx - 30, cy, "#f0a500", true, t + 0.5);
    drawWire(ctx, cx + 60, cy, cx + 30, cy, "#f0a500", true, t + 1);
  }
}

function drawBluetoothCar(ctx: CanvasRenderingContext2D, W: number, H: number, t: number,
  mode: ViewMode, hitZones: HZ, comps: any[], onClick: any) {
  const cx = W / 2, cy = H / 2;
  const exp = mode === "exploded" ? 35 : 0;

  // Chassis
  ctx.fillStyle = mode === "wireframe" ? "transparent" : "rgba(124,58,237,0.08)";
  ctx.strokeStyle = "#7c3aed";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cx - 80, cy - 40, 160, 80, 12);
  ctx.fill(); ctx.stroke();

  // Bluetooth waves animation
  const btX = cx + 60 + exp;
  const btY = cy - 60 - exp;
  for (let i = 1; i <= 3; i++) {
    const r = i * 15 + Math.sin(t * 2) * 5;
    ctx.strokeStyle = `rgba(124,58,237,${0.5 / i})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(btX + 25, btY + 15, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  drawComponent(ctx, btX, btY, 50, 30, "HC-05", "#7c3aed", "📶", hitZones, comps[0], true);

  // Phone icon
  ctx.fillStyle = "rgba(124,58,237,0.1)";
  ctx.strokeStyle = "rgba(124,58,237,0.4)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(W - 80, cy - 50, 50, 80, 8);
  ctx.fill(); ctx.stroke();
  ctx.font = "24px serif";
  ctx.textAlign = "center";
  ctx.fillText("📱", W - 55, cy + 5);
  ctx.font = "9px 'Orbitron', monospace";
  ctx.fillStyle = "#7c3aed";
  ctx.fillText("PHONE", W - 55, cy + 25);

  drawComponent(ctx, cx - 30, cy - 20, 60, 40, "ARDUINO", "#00d4ff", "🧠", hitZones, comps[3]);
  drawComponent(ctx, cx - 30, cy - 80 - exp, 60, 28, "L298N", "#f0a500", "⚡", hitZones, comps[4]);
  drawComponent(ctx, cx - 90 - exp, cy - 10, 40, 28, "MOTOR L", "#10b981", "⚙️", hitZones, comps[1]);
  drawComponent(ctx, cx + 50 + exp, cy - 10, 40, 28, "MOTOR R", "#10b981", "⚙️", hitZones, comps[2]);

  if (mode === "signal") {
    // BT signal: phone → HC05 → Arduino → motors
    drawWire(ctx, W - 80, cy, btX + 50, btY + 15, "#7c3aed", true, t);
    drawWire(ctx, btX, btY + 15, cx + 30, cy - 10, "#7c3aed", true, t + 0.5);
    drawWire(ctx, cx - 30, cy, cx - 70, cy, "#10b981", true, t + 1);
    drawWire(ctx, cx + 30, cy, cx + 70, cy, "#10b981", true, t + 1);
  }
}

function drawSelfBalancing(ctx: CanvasRenderingContext2D, W: number, H: number, t: number,
  mode: ViewMode, hitZones: HZ, comps: any[], onClick: any) {
  const cx = W / 2, cy = H / 2 + 20;
  const exp = mode === "exploded" ? 40 : 0;

  // Tilt angle simulation
  const tilt = Math.sin(t * 0.7) * 0.15;

  ctx.save();
  ctx.translate(cx, cy + 40);
  ctx.rotate(tilt);

  // Body
  ctx.fillStyle = mode === "wireframe" ? "transparent" : "rgba(240,165,0,0.08)";
  ctx.strokeStyle = "#f0a500";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-35, -120, 70, 120, 8);
  ctx.fill(); ctx.stroke();

  // MPU6050 on body
  ctx.fillStyle = "rgba(0,212,255,0.15)";
  ctx.strokeStyle = "#00d4ff";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(-25, -110, 50, 30, 6);
  ctx.fill(); ctx.stroke();
  ctx.font = "14px serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff";
  ctx.fillText("🧭", 0, -90);

  // Tilt indicator arrow
  ctx.strokeStyle = "#00d4ff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -95);
  ctx.lineTo(Math.sin(tilt * 10) * 30, -95);
  ctx.stroke();

  // PID label
  ctx.font = "bold 9px 'Orbitron', monospace";
  ctx.fillStyle = "#f0a500";
  ctx.fillText("PID ACTIVE", 0, -50);

  // Arduino
  ctx.fillStyle = "rgba(0,212,255,0.12)";
  ctx.strokeStyle = "#00d4ff";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(-25, -70, 50, 35, 6);
  ctx.fill(); ctx.stroke();
  ctx.font = "14px serif";
  ctx.fillStyle = "#fff";
  ctx.fillText("🧠", 0, -47);

  ctx.restore();

  // Wheels
  for (const side of [-1, 1]) {
    const wx = cx + side * 50;
    const wy = cy + 40;
    ctx.fillStyle = mode === "wireframe" ? "transparent" : "#1a2d4a";
    ctx.strokeStyle = "#f0a500";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(wx, wy, 28, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Wheel rotation
    for (let i = 0; i < 6; i++) {
      const a = t * (tilt > 0 ? 4 : -4) + (i * Math.PI) / 3;
      ctx.strokeStyle = "rgba(240,165,0,0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.lineTo(wx + Math.cos(a) * 24, wy + Math.sin(a) * 24);
      ctx.stroke();
    }
  }

  // Hitzone registrations
  hitZones.push({ x: cx - 30, y: cy - 80, w: 60, h: 35, comp: comps[0] }); // MPU
  hitZones.push({ x: cx - 30, y: cy - 35, w: 60, h: 35, comp: comps[1] }); // PID
  hitZones.push({ x: cx - 70, y: cy + 15, w: 56, h: 56, comp: comps[2] }); // Motor L
  hitZones.push({ x: cx + 15, y: cy + 15, w: 56, h: 56, comp: comps[3] }); // Motor R

  if (mode === "signal") {
    // MPU → Arduino → Motors signal flow
    drawWire(ctx, cx - 25, cy - 90, cx - 25, cy - 45, "#00d4ff", true, t);
    drawWire(ctx, cx - 35, cy, cx - 44, cy + 15, "#f0a500", true, t + 0.5);
    drawWire(ctx, cx + 35, cy, cx + 44, cy + 15, "#f0a500", true, t + 1);
  }
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function RobotLabPage() {
  const { t, lang } = useLang();
  const { addXP } = useXP();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  const [activeProject, setActiveProject] = useState<ProjectKey>("lineFollower");
  const [viewMode, setViewMode] = useState<ViewMode>("normal");
  const [selectedComp, setSelectedComp] = useState<{ name: string; fn: string; code: string; realWorld: string } | null>(null);
  const [exploredComps, setExploredComps] = useState<Set<string>>(new Set());

  const handleComponentClick = useCallback((comp: { name: string; fn: string; code: string; realWorld: string }) => {
    setSelectedComp(comp);
    setExploredComps(prev => {
      const next = new Set(prev);
      if (!next.has(comp.name)) { next.add(comp.name); addXP(15); }
      return next;
    });
  }, [addXP]);

  useEffect(() => {
    if (!canvasRef.current) return;
    if (cleanupRef.current) cleanupRef.current();
    cleanupRef.current = initThreeScene(canvasRef.current, activeProject, viewMode, handleComponentClick);
    return () => { if (cleanupRef.current) cleanupRef.current(); };
  }, [activeProject, viewMode, handleComponentClick]);

  const project = PROJECTS[activeProject];
  const MODE_BTNS: { id: ViewMode; label: string; icon: string }[] = [
    { id: "normal", label: "Normal", icon: "🤖" },
    { id: "wireframe", label: "Wireframe", icon: "🔲" },
    { id: "exploded", label: "Exploded", icon: "💥" },
    { id: "signal", label: "Signal Flow", icon: "⚡" },
  ];

  return (
    <div style={{ paddingTop: "3rem", paddingBottom: "5rem" }}>
      <div className="nex-container" style={{ maxWidth: 1100 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <span className="nex-badge badge-cyan" style={{ marginBottom: 16, display: "inline-block" }}>
            🔬 {t("Interactive 3D Robot Lab", "ইন্টারেক্টিভ ৩D রোবট ল্যাব")}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: 12 }}>
            {t("Click parts. ", "অংশে ক্লিক করুন। ")}
            <span className="gradient-text">{t("Learn everything.", "সব জানুন।")}</span>
          </h1>
          <p style={{ color: "var(--text-sub)", maxWidth: 520, margin: "0 auto" }}>
            {t("4 visualization modes. Every component clickable. Real code for every part.", "৪টি ভিজুয়ালাইজেশন মোড। প্রতিটি উপাদান ক্লিকযোগ্য। প্রতিটি অংশের বাস্তব কোড।")}
          </p>
        </div>

        {/* Project selector */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: "1.5rem" }}>
          {(Object.keys(PROJECTS) as ProjectKey[]).map(key => {
            const p = PROJECTS[key];
            return (
              <button
                key={key}
                onClick={() => { setActiveProject(key); setSelectedComp(null); }}
                style={{
                  padding: "8px 16px", borderRadius: 9999,
                  border: `1px solid ${activeProject === key ? p.color : "var(--border)"}`,
                  background: activeProject === key ? `${p.color}18` : "transparent",
                  color: activeProject === key ? p.color : "var(--text-muted)",
                  cursor: "pointer", fontFamily: "Orbitron, monospace",
                  fontSize: "0.72rem", fontWeight: 700, transition: "all 150ms",
                }}
              >
                {lang === "en" ? p.name.split(" ").slice(0, 2).join(" ") : p.nameBn.split(" ").slice(0, 2).join(" ")}
              </button>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.5rem" }}>
          {/* Canvas area */}
          <div>
            {/* View mode buttons */}
            <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
              {MODE_BTNS.map(m => (
                <button
                  key={m.id}
                  onClick={() => setViewMode(m.id)}
                  style={{
                    padding: "6px 14px", borderRadius: 9999,
                    border: `1px solid ${viewMode === m.id ? project.color : "var(--border)"}`,
                    background: viewMode === m.id ? `${project.color}18` : "transparent",
                    color: viewMode === m.id ? project.color : "var(--text-muted)",
                    cursor: "pointer", fontSize: "0.72rem",
                    fontFamily: "Orbitron, monospace", fontWeight: 700,
                  }}
                >
                  {m.icon} {m.label}
                </button>
              ))}
            </div>

            <div style={{
              position: "relative", borderRadius: 16, overflow: "hidden",
              border: `1px solid ${project.color}30`,
              boxShadow: `0 0 40px ${project.color}15`,
            }}>
              <canvas
                ref={canvasRef}
                style={{ width: "100%", height: 420, display: "block", cursor: "crosshair" }}
              />
              <div style={{
                position: "absolute", top: 14, left: 14,
                background: "rgba(5,13,26,0.85)", backdropFilter: "blur(10px)",
                border: "1px solid var(--border)", borderRadius: 8,
                padding: "6px 12px",
              }}>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: project.color }}>
                  {lang === "en" ? project.name : project.nameBn}
                </p>
                <p style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginTop: 2 }}>
                  {t("Click any component to learn", "যেকোনো উপাদানে ক্লিক করুন")}
                </p>
              </div>
              <div style={{
                position: "absolute", top: 14, right: 14,
                background: "rgba(5,13,26,0.85)", backdropFilter: "blur(10px)",
                border: "1px solid var(--border)", borderRadius: 8,
                padding: "6px 12px",
              }}>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: "var(--amber)" }}>
                  {exploredComps.size} {t("explored · +", "অন্বেষিত · +")}
                  {exploredComps.size * 15} XP
                </p>
              </div>
            </div>

            {/* Component list */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
              {project.components.map(c => (
                <button
                  key={c.id}
                  onClick={() => handleComponentClick(c)}
                  style={{
                    padding: "4px 12px", borderRadius: 9999, fontSize: "0.72rem",
                    fontFamily: "Orbitron, monospace",
                    border: `1px solid ${exploredComps.has(c.name) ? project.color : "var(--border)"}`,
                    background: exploredComps.has(c.name) ? `${project.color}15` : "transparent",
                    color: exploredComps.has(c.name) ? project.color : "var(--text-muted)",
                    cursor: "pointer", transition: "all 150ms",
                  }}
                >
                  {exploredComps.has(c.name) ? "✓ " : ""}{c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Info panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {/* Component detail */}
            {selectedComp ? (
              <div className="nex-card" style={{ borderLeft: `3px solid ${project.color}` }}>
                <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: project.color, marginBottom: 8 }}>
                  📌 COMPONENT
                </p>
                <h3 style={{ fontSize: "1rem", marginBottom: 8, color: "var(--text)" }}>{selectedComp.name}</h3>
                <p style={{ fontSize: "0.84rem", color: "var(--text-sub)", lineHeight: 1.7, marginBottom: 14 }}>
                  ⚙️ {selectedComp.fn}
                </p>
                <div style={{ marginBottom: 14 }}>
                  <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem", color: "var(--text-muted)", marginBottom: 6 }}>💻 CODE</p>
                  <pre style={{
                    background: "#020c1b", border: "1px solid var(--border)",
                    borderRadius: 8, padding: "10px 12px",
                    fontFamily: "JetBrains Mono, monospace", fontSize: "0.72rem",
                    color: "#7dd3fc", overflowX: "auto", lineHeight: 1.6,
                    margin: 0, whiteSpace: "pre-wrap",
                  }}>{selectedComp.code}</pre>
                </div>
                <div style={{
                  padding: "8px 12px", background: "var(--bg-elevated)",
                  border: "1px solid var(--border)", borderRadius: 8,
                }}>
                  <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.65rem", color: "var(--emerald)", marginBottom: 4 }}>🌍 REAL WORLD</p>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-sub)" }}>{selectedComp.realWorld}</p>
                </div>
              </div>
            ) : (
              <div style={{
                padding: "2rem", textAlign: "center",
                background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16,
              }}>
                <p style={{ fontSize: "2.5rem", marginBottom: 12 }}>👆</p>
                <p style={{ color: "var(--text-sub)", fontSize: "0.88rem" }}>
                  {t("Click any component in the diagram to see its function, code, and real-world use.",
                    "ফাংশন, কোড এবং বাস্তব ব্যবহার দেখতে ডায়াগ্রামে যেকোনো উপাদানে ক্লিক করুন।")}
                </p>
              </div>
            )}

            {/* Project code */}
            <div className="nex-card">
              <p style={{ fontFamily: "Orbitron, monospace", fontSize: "0.68rem", color: "var(--cyan)", marginBottom: 10 }}>
                📋 FULL CODE
              </p>
              <pre style={{
                background: "#020c1b", border: "1px solid var(--border)",
                borderRadius: 8, padding: "10px 12px", fontFamily: "JetBrains Mono, monospace",
                fontSize: "0.65rem", color: "#7dd3fc", overflow: "auto",
                maxHeight: 200, lineHeight: 1.7, margin: 0,
              }}>{project.code}</pre>
              <button
                onClick={() => { navigator.clipboard.writeText(project.code); }}
                style={{
                  marginTop: 8, width: "100%", padding: "8px",
                  background: "transparent", border: "1px solid var(--border)",
                  borderRadius: 8, color: "var(--text-muted)", cursor: "pointer",
                  fontFamily: "Orbitron, monospace", fontSize: "0.7rem",
                }}
              >
                📋 {t("COPY FULL CODE", "কোড কপি করুন")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
