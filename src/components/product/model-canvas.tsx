"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ACESFilmicToneMapping,
  Box3,
  DirectionalLight,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Sphere,
  Vector3,
  WebGLRenderer,
  type Material,
  type Mesh,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { modelHint, stageClass } from "./model-viewer";

const VIEWS = { reset: [0.9, 0.55, 1], front: [0, 0.12, 1], top: [0, 1, 0.001] } as const;

interface Viewer {
  view: (name: keyof typeof VIEWS) => void;
  zoom: (factor: number) => void;
  rotate: (x: number, y: number) => void;
}

/** Interactive GLB model: drag to rotate, pinch or scroll to zoom. */
export function ModelCanvas({ code, src, poster }: { code: string; src: string; poster: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<Viewer>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const canvas = canvasRef.current!;
    const box = boxRef.current!;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      queueMicrotask(() => setStatus("error"));
      return;
    }
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new Scene();
    const environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;
    const sun = new DirectionalLight(0xffffff, 1.6);
    sun.position.set(4, 8, 6);
    scene.add(sun);

    const camera = new PerspectiveCamera(32, 2, 0.01, 1000);
    const controls = new OrbitControls(camera, canvas);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI * 0.52;

    // Draws only while something moves.
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (controls.update()) requestDraw();
      renderer.render(scene, camera);
    };
    const requestDraw = () => {
      frame ||= requestAnimationFrame(draw);
    };
    controls.addEventListener("change", requestDraw);

    const resize = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = box;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      requestDraw();
    });
    resize.observe(box);

    const sphere = new Sphere();
    const place = (name: keyof typeof VIEWS) => {
      const angle = Math.min(camera.fov, camera.fov * camera.aspect) * (Math.PI / 180);
      const distance = (sphere.radius / Math.sin(angle / 2)) * 0.82;
      camera.position.copy(sphere.center).add(new Vector3(...VIEWS[name]).normalize().multiplyScalar(distance));
      controls.target.copy(sphere.center);
      controls.minDistance = distance * 0.35;
      controls.maxDistance = distance * 1.8;
      controls.update();
      requestDraw();
    };
    const orbit = (change: (offset: Vector3) => void) => {
      const offset = camera.position.clone().sub(controls.target);
      change(offset);
      camera.position.copy(controls.target).add(offset);
      controls.update();
      requestDraw();
    };

    let active = true;
    new GLTFLoader().load(
      src,
      ({ scene: model }) => {
        if (!active) return;
        scene.add(model);
        new Box3().setFromObject(model).getBoundingSphere(sphere);
        place("reset");
        viewer.current = {
          view: place,
          zoom: (factor) =>
            orbit((o) =>
              o.setLength(Math.min(controls.maxDistance, Math.max(controls.minDistance, o.length() * factor))),
            ),
          rotate: (x, y) =>
            orbit((o) => {
              o.applyAxisAngle(new Vector3(0, 1, 0), x);
              o.y += y * o.length();
            }),
        };
        setStatus("ready");
      },
      undefined,
      () => active && setStatus("error"),
    );

    return () => {
      active = false;
      viewer.current = null;
      cancelAnimationFrame(frame);
      resize.disconnect();
      controls.dispose();
      scene.traverse((node) => {
        const mesh = node as Mesh;
        mesh.geometry?.dispose();
        for (const material of [mesh.material].flat() as Material[]) material?.dispose();
      });
      environment.dispose();
      renderer.dispose();
    };
  }, [src]);

  if (status === "error") {
    return (
      <div className={stageClass}>
        <Image src={poster} alt={`${code} 3D model`} fill sizes="90vw" className="object-cover" />
        <p role="status" className="absolute inset-x-0 bottom-0 bg-white/90 p-3 text-center text-sm">
          The interactive view is unavailable. Showing a still image.
        </p>
      </div>
    );
  }

  const tool =
    "flex h-[42px] items-center justify-center gap-1.5 rounded-[3px] border border-[#d4d8d7] bg-white text-[13px] font-bold text-[#222b2d] hover:border-brand hover:text-brand-dark sm:h-[41px] sm:text-sm";
  const views: { label: string; view: keyof typeof VIEWS; icon?: IconName }[] = [
    { label: "Front", view: "front" },
    { label: "Top", view: "top" },
    { label: "Reset", view: "reset", icon: "reset" },
  ];
  const zooms: { label: string; icon: IconName; factor: number }[] = [
    { label: "Zoom out", icon: "minus", factor: 1.23 },
    { label: "Zoom in", icon: "plus", factor: 1 / 1.23 },
  ];
  const toggleFullscreen = () =>
    void (document.fullscreenElement
      ? document.exitFullscreen()
      : boxRef.current?.requestFullscreen?.().catch(() => {}));

  return (
    <>
      <div ref={boxRef} className={stageClass}>
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="img"
          aria-label={`${code} 3D model. Arrow keys rotate, plus and minus zoom, Home resets.`}
          onKeyDown={(event) => {
            const v = viewer.current;
            const actions: Record<string, (() => void) | undefined> = {
              ArrowLeft: () => v?.rotate(-0.15, 0),
              ArrowRight: () => v?.rotate(0.15, 0),
              ArrowUp: () => v?.rotate(0, 0.1),
              ArrowDown: () => v?.rotate(0, -0.1),
              "+": () => v?.zoom(1 / 1.2),
              "-": () => v?.zoom(1.2),
              Home: () => v?.view("reset"),
            };
            if (!actions[event.key]) return;
            event.preventDefault();
            actions[event.key]!();
          }}
          className="block size-full cursor-grab touch-pan-y active:cursor-grabbing"
        />
        {status === "loading" && (
          <p role="status" className="absolute inset-0 grid place-items-center text-body">
            Opening 3D model…
          </p>
        )}
        <p className="pointer-events-none absolute left-3 top-4 flex items-center gap-[13px] text-[#222b2d] md:left-6 md:top-5">
          <strong className="tracking-[-0.03em] md:text-[19px]">{code}</strong>
          <span className="border-l border-[#bfc5c3] pl-[13px] text-xs font-bold text-[#485354] md:text-sm">
            3D Model
          </span>
        </p>
        <button
          type="button"
          aria-label="Expand model"
          title="Expand model"
          onClick={toggleFullscreen}
          className={cn(tool, "absolute right-2 top-2 w-[42px] md:right-[18px] md:top-[17px]")}
        >
          <Icon name="expand" className="size-[18px]" />
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-2.5 gap-y-2 border-t border-[#d8dcdb] px-[9px] py-2.5 md:px-[18px] md:py-3">
        <div className="flex gap-1 sm:gap-1.5">
          {views.map(({ label, view, icon }) => (
            <button
              key={view}
              type="button"
              onClick={() => viewer.current?.view(view)}
              className={cn(tool, "px-2.5 sm:px-[13px]")}
            >
              {icon && <Icon name={icon} className="size-[18px]" />}
              {label}
            </button>
          ))}
        </div>
        <p className="text-xs text-[#4a5557] max-md:order-last max-md:w-full max-md:text-center md:text-sm">
          {modelHint}
        </p>
        <div className="flex gap-1 sm:gap-1.5">
          {zooms.map(({ label, icon, factor }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              title={label}
              onClick={() => viewer.current?.zoom(factor)}
              className={cn(tool, "w-[37px] sm:w-[41px]")}
            >
              <Icon name={icon} className="size-[18px]" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
