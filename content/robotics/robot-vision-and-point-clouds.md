---
{
 "title": "Turning pixels and points into objects",
 "topic": "Robot vision and point clouds",
 "slug": "robot-vision-and-point-clouds",
 "track": "robotics",
 "order": 12,
 "level": 3,
 "category": "How it works",
 "minutes": 3,
 "hook": "A camera gives millions of numbers. Which of them are the mug?",
 "byte": "Before a camera can measure anything accurately, you have to measure the camera.",
 "teaser": "Next stop: simulation, where you can break robots for free.",
 "explain": "how robots find objects in images and point clouds",
 "sources": [
  {
   "title": "Point Cloud Library tutorials",
   "url": "https://pointclouds.org/documentation/tutorials/"
  },
  {
   "title": "OpenCV: camera calibration",
   "url": "https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html"
  }
 ],
 "glossary": [
  {
   "term": "Point cloud",
   "def": "A set of 3D points describing surfaces."
  },
  {
   "term": "Calibration",
   "def": "Finding a camera's focal length, centre and lens distortion."
  }
 ],
 "quiz": [
  {
   "q": "What does ICP do?",
   "options": [
    "Compresses video",
    "Aligns one point cloud with another",
    "Charges the battery"
   ],
   "answer": 1,
   "why": "It repeatedly matches nearest points and refines the transform."
  },
  {
   "q": "In visual servoing the robot",
   "options": [
    "Ignores the camera once moving",
    "Only records video",
    "Corrects its motion using live camera feedback"
   ],
   "answer": 2,
   "why": "Vision sits inside the control loop."
  }
 ],
 "prerequisites": [],
 "blocks": [
  {
   "type": "predict",
   "data": {
    "q": "A point cloud has far too many points to process in time. What is a common first step?",
    "options": [
     "Voxel grid downsampling",
     "Adding more points",
     "Converting it to text"
    ],
    "answer": 0,
    "why": "One representative point per small cube keeps the shape and cuts the load."
   }
  }
 ],
 "checked": false,
 "sourced": false
}
---

Robot vision answers practical questions: what is there, where is it, and how should the gripper approach?

## Calibrate first

A lens bends straight lines, and the software needs to know the focal length and image centre. Showing the camera a printed chessboard from several angles lets a library such as OpenCV solve for these. ==Without calibration, measurements taken from images can be quietly wrong==. To use the result on a robot you also need to know where the camera sits relative to the body or hand.

## Finding things

An **object detector**, usually a neural network, draws boxes around what it recognises. A box in a flat image is not yet a position in the room, so depth from an RGB-D camera or LiDAR is added.

## Working with point clouds

A typical pipeline, often built with the **Point Cloud Library (PCL)**:

1. Remove points that are too far away or isolated noise.
2. Downsample with a **voxel grid**.
3. Find the large flat plane, such as a table, and remove it.
4. Cluster what remains into separate objects.

{{predict}}

To get an exact pose, **ICP** (Iterative Closest Point) lines up a known model with the observed points. It needs a reasonable starting guess, or it can settle on a wrong alignment.

## Closing the loop with vision

**Visual servoing** keeps looking while moving: measure the error between the gripper and target in the camera view, move to shrink it, repeat. ==Live visual feedback forgives small calibration errors that a single look and move would not==.

## What goes wrong

Shiny and transparent objects often have holes in depth data. Lighting changes confuse detectors. Test in the conditions your robot will really face, not only on your desk.
