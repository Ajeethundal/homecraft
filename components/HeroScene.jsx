"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export function HeroScene() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 18 });
  const rotateY = useTransform(smoothX, [-70, 70], [-10, 10]);
  const rotateX = useTransform(smoothY, [-70, 70], [10, -10]);

  const handleMove = (event) => {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const nextX = event.clientX - bounds.left - bounds.width / 2;
    const nextY = event.clientY - bounds.top - bounds.height / 2;
    pointerX.set(nextX);
    pointerY.set(nextY);
  };

  const reset = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div className="heroSceneWrap" onMouseMove={handleMove} onMouseLeave={reset}>
      <div className="sceneGlow sceneGlowOne" />
      <div className="sceneGlow sceneGlowTwo" />

      <motion.div
        className="heroSceneCard"
        style={reduceMotion ? undefined : { rotateX, rotateY }}
        transition={{ type: "spring", stiffness: 140, damping: 20 }}
      >
        <motion.div
          className="heroSceneBadge top"
          animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 5.4, repeat: Infinity, ease: "easeInOut" }
          }
        >
          Premium first impression
        </motion.div>

        <motion.div
          className="heroSceneBadge bottom"
          animate={reduceMotion ? undefined : { y: [0, 12, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 4.6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          Lead-focused landing flow
        </motion.div>

        <div className="heroSceneBase" />
        <div className="heroScenePlate" />

        <motion.div
          className="heroScenePanel heroSceneBack"
          animate={reduceMotion ? undefined : { y: [0, -10, 0], rotateZ: [0, -1.2, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 5.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Image
            src="/images/resort-1.jpg"
            alt="Modern modular retreat by Home Craft"
            fill
            className="sceneImage"
            sizes="(max-width: 900px) 90vw, 40vw"
          />
        </motion.div>

        <motion.div
          className="heroScenePanel heroSceneFront"
          animate={reduceMotion ? undefined : { y: [0, -18, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 6.2, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <div className="sceneCopy">
            <p>Featured hero format</p>
            <h3>Architectural wood-toned prefab living for high-value leads.</h3>
          </div>
          <Image
            src="/images/aframe.png"
            alt="Home Craft A-frame model"
            fill
            priority
            className="sceneImage"
            sizes="(max-width: 900px) 92vw, 44vw"
          />
        </motion.div>

        <motion.div
          className="heroScenePanel heroSceneMini"
          animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Image
            src="/images/resort-4.jpg"
            alt="Home Craft modular courtyard retreat"
            fill
            className="sceneImage"
            sizes="(max-width: 900px) 55vw, 18vw"
          />
        </motion.div>

        <motion.div
          className="heroScenePanel heroSceneExtra"
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 5.1, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Image
            src="/images/project-2.png"
            alt="Multi-unit modular concept from Home Craft"
            fill
            className="sceneImage"
            sizes="(max-width: 900px) 48vw, 16vw"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
