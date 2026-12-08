---
{
 "title": "Where the deadlines are strict",
 "topic": "Embedded and real-time systems",
 "slug": "embedded-and-real-time-systems",
 "track": "robotics",
 "order": 14,
 "level": 2,
 "category": "How it works",
 "minutes": 3,
 "hook": "A late web page is annoying. A late motor command can drop the robot.",
 "byte": "Real time does not mean fast. It means the answer arrives before its deadline, every time.",
 "teaser": "Next stop: robot learning, teaching behaviour instead of writing it.",
 "explain": "why robots split work between microcontrollers and computers",
 "sources": [
  {
   "title": "SparkFun: serial communication",
   "url": "https://learn.sparkfun.com/tutorials/serial-communication/all"
  },
  {
   "title": "FreeRTOS",
   "url": "https://www.freertos.org/"
  }
 ],
 "glossary": [
  {
   "term": "RTOS",
   "def": "An operating system designed to meet timing deadlines predictably."
  },
  {
   "term": "Bus",
   "def": "Shared wiring that several devices use to talk."
  }
 ],
 "quiz": [
  {
   "q": "Which bus is common in vehicles and robots for its noise resistance?",
   "options": [
    "CAN",
    "HDMI",
    "Audio jack"
   ],
   "answer": 0,
   "why": "It uses a differential pair and message priorities."
  },
  {
   "q": "What best describes a real-time system?",
   "options": [
    "It is always the fastest on average",
    "It meets deadlines predictably",
    "It needs no clock"
   ],
   "answer": 1,
   "why": "A fast average with rare long pauses is not enough."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "Where should a motor control loop running 1000 times a second usually live?",
    "options": [
     "In a web browser",
     "On a cloud server",
     "On a microcontroller"
    ],
    "answer": 2,
    "why": "It needs steady timing close to the hardware."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Most robots have two kinds of brain.

## Two jobs, two chips

A **microcontroller** (such as an STM32 or the chip on an Arduino) runs one program with little memory and very predictable timing. It reads encoders and drives motors.

A **single-board computer** (such as a Raspberry Pi or Jetson) runs Linux, handles cameras, maps and ROS. It is powerful, but ordinary Linux can pause your program to do something else.

==Put hard deadlines on the microcontroller and heavy thinking on the computer==.

{{predict}}

When one microcontroller has several timed jobs, an **RTOS** such as FreeRTOS schedules them by priority. Linux can be made far more predictable with real-time patches and care, but it takes effort.

## How the chips talk

- **UART**: a simple link between two devices.
- **I2C**: a few slow sensors on two wires.
- **SPI**: faster sensors and displays.
- **CAN**: reliable links between motor controllers.
- **EtherCAT**: tightly synchronised industrial joints.

I2C shares two wires and gives each device an address. SPI is quicker but needs a select line per device. CAN survives electrical noise and lets urgent messages win.

## A small example

On a two wheeled robot, the Pi might decide "move forward at 0.3 metres per second" twenty times a second and send that over UART. The microcontroller turns it into wheel speeds, reads the encoders and corrects each motor a thousand times a second. If the Pi freezes, the wheels still stop safely.

## Safety habits

- Add a **watchdog**: if the computer stops sending commands, the microcontroller stops the motors.
- Have a physical emergency stop that does not depend on software.
- Share a ground between boards that talk over simple signals, and keep motor power separate from logic power.

==A robot should fail into a safe state, not keep doing the last thing it was told==.
