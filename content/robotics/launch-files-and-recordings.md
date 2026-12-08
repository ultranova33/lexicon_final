---
{
 "title": "Start everything with one command",
 "topic": "Launch files and recordings",
 "slug": "launch-files-and-recordings",
 "track": "robotics",
 "order": 21,
 "level": 1,
 "category": "How it works",
 "minutes": 3,
 "hook": "Your robot needs nine terminals to start. There has to be a better way.",
 "byte": "A recording lets you replay yesterday's bug as many times as you like.",
 "teaser": "Next stop: quality of service in ROS 2.",
 "explain": "how launch files, parameters and bag files help development",
 "sources": [
  {
   "title": "ROS 2 tutorials: launch",
   "url": "https://docs.ros.org/en/humble/Tutorials/Intermediate/Launch/Launch-Main.html"
  }
 ],
 "glossary": [
  {
   "term": "Launch file",
   "def": "A script that starts and configures several nodes."
  },
  {
   "term": "Bag",
   "def": "A recording of ROS messages."
  }
 ],
 "quiz": [
  {
   "q": "Why keep tuning values in parameter files?",
   "options": [
    "To hide them from yourself",
    "To change behaviour without editing code",
    "To slow the robot"
   ],
   "answer": 1,
   "why": "Different robots can use different files."
  },
  {
   "q": "What does a launch file save you from?",
   "options": [
    "Writing any code ever",
    "Charging the battery",
    "Starting each node by hand"
   ],
   "answer": 2,
   "why": "One command brings up the whole system."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A robot misbehaves once in the corridor. What helps most to study it later?",
    "options": [
     "A bag recording of the topics",
     "A memory of roughly what happened",
     "Restarting the computer"
    ],
    "answer": 0,
    "why": "The data can be replayed and inspected."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

A real robot runs many nodes with many settings. Three tools keep that manageable.

{{predict}}

## Launch files

A launch file, often written in Python, says which nodes to start and how:

```
def generate_launch_description():
    return LaunchDescription([
        Node(package='demo_nodes_cpp', executable='talker'),
        Node(package='demo_nodes_cpp', executable='listener'),
    ])
```

Run it with `ros2 launch my_robot bringup.launch.py`. Launch files can include one another, accept arguments such as `use_sim_time:=true`, rename topics and place nodes in namespaces.

## Parameters

Settings such as maximum speed belong in YAML files, not buried in code. Load them at launch, and inspect or change many of them while running:

```
ros2 param list
ros2 param get /controller max_speed
```

==Keep parameter files in version control==, so you can see what changed when behaviour changes.

## Bags

`ros2 bag` records messages to disk and plays them back:

```
ros2 bag record /scan /odom /tf /tf_static /cmd_vel
ros2 bag play my_bag
```

During playback your nodes receive data as if the robot were running, so you can test a new filter on the same input repeatedly. Use simulated time so timestamps stay consistent.

## Record wisely

Camera streams fill disks quickly. Record what you need, but include transforms; a bag without them is often useless.

## A day with these tools

You bring up the robot with one launch command, drive it down the corridor while recording, and notice it swerves near a glass door. Back at your desk you replay the bag, watch the scan in RViz and see the laser passing straight through the glass. You change a parameter in a file, replay the same data and compare. No battery was needed for the second half of the day.

## Naming recordings

Put the date, place and symptom in the folder name. A month later, "corridor swerve near glass door" is findable, while a string of numbers is not.

## Habits that pay

- One launch file brings up the whole robot.
- The same files work in simulation and on hardware, with an argument to switch.
- Save a bag from every field test, with a note of what happened.

==A bug you can replay is half solved==. The other half is knowing which topic to look at first, which practice teaches.
