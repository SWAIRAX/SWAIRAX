import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import type * as Three from "three";

const inChristmasSeason = () => {
  const now = new Date();
  return now.getMonth() === 11 && now.getDate() >= 1 && now.getDate() <= 26;
};

const SantaFlight = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const dragOrigin = useRef<{ pointerX: number; pointerY: number; x: number; y: number; left: number; top: number; width: number; height: number } | null>(null);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [anchored, setAnchored] = useState(false);
  const [dragging, setDragging] = useState(false);

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const flight = event.currentTarget.parentElement;
    if (!flight) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = flight.getBoundingClientRect();
    dragOrigin.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: drag.x,
      y: drag.y,
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
    setAnchored(true);
    setDragging(true);
  };

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const origin = dragOrigin.current;
    if (!origin) return;
    const maxX = Math.max(0, window.innerWidth - origin.width - origin.left);
    const maxY = Math.max(0, window.innerHeight - origin.height - origin.top);
    const minX = Math.min(0, -origin.left);
    const minY = Math.min(0, -origin.top);
    const nextX = Math.max(minX, Math.min(maxX, event.clientX - origin.pointerX));
    const nextY = Math.max(minY, Math.min(maxY, event.clientY - origin.pointerY));
    setDrag({ x: origin.x + nextX, y: origin.y + nextY });
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragOrigin.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let dispose: (() => void) | undefined;

    const mount = async () => {
      const [three, { GLTFLoader }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader"),
      ]);
      if (disposed) return;

      let frame = 0;
      let santa: Three.Group | null = null;
      let santaBaseY = 0;
      let mixer: Three.AnimationMixer | null = null;
      let rightArm: Three.Object3D | null = null;
      let rightForearm: Three.Object3D | null = null;
      let lastFrame = 0;
      const scene = new three.Scene();
      const camera = new three.PerspectiveCamera(32, 1, 0.1, 50);
      camera.position.set(0, 0.95, 4.2);
      camera.lookAt(0, 0.95, 0);

      let renderer: Three.WebGLRenderer;
      try {
        renderer = new three.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      } catch {
        return;
      }
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputEncoding = three.sRGBEncoding;
      host.appendChild(renderer.domElement);

      scene.add(new three.HemisphereLight(0xfff5e8, 0x596475, 1.7));
      const keyLight = new three.DirectionalLight(0xfff0da, 2.1);
      keyLight.position.set(-2, 4, 5);
      scene.add(keyLight);
      const fillLight = new three.DirectionalLight(0x9cbce5, 0.75);
      fillLight.position.set(3, 1, -2);
      scene.add(fillLight);

      const resize = () => {
        const width = Math.max(host.clientWidth, 1);
        const height = Math.max(host.clientHeight, 1);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };
      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(host);

      new GLTFLoader().load("/santa-claus-rigged.glb", (gltf) => {
        if (disposed) return;
        santa = gltf.scene;
        santa.traverse((object) => {
          if (object instanceof three.Mesh) object.frustumCulled = false;
        });
        // This GLB is already authored at 1.8 m tall with its feet at y=0.
        // Keep its native root scale and center the camera on its midpoint.
        santa.position.set(0, 0, 0);
        santaBaseY = 0;
        scene.add(santa);
        mixer = new three.AnimationMixer(santa);
        const walk = gltf.animations.find((clip) => /walk/i.test(clip.name)) ?? gltf.animations[0];
        if (walk) mixer.clipAction(walk).play();
        rightArm = santa.getObjectByName("RightArm") ?? null;
        rightForearm = santa.getObjectByName("RightForeArm") ?? null;
      }, undefined, (error) => console.error("Santa GLB failed to load", error));

      const animate = (now: number) => {
        frame = window.requestAnimationFrame(animate);
        if (mixer) mixer.update(Math.min((now - lastFrame) / 1000, 0.05));
        lastFrame = now;
        if (santa) {
          santa.position.y = santaBaseY + Math.sin(now * 0.0008) * 0.035;
          santa.rotation.z = Math.sin(now * 0.0012) * 0.025;
          const wave = 1.05 + Math.sin(now * 0.004) * 0.35;
          if (rightArm) rightArm.rotation.z += wave;
          if (rightForearm) rightForearm.rotation.x += 0.7 + Math.sin(now * 0.006) * 0.45;
        }
        renderer.render(scene, camera);
      };
      frame = window.requestAnimationFrame(animate);

      dispose = () => {
        window.cancelAnimationFrame(frame);
        observer.disconnect();
        scene.traverse((object) => {
          if (object instanceof three.Mesh) {
            object.geometry.dispose();
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((material) => {
              Object.values(material).forEach((value) => {
                if (value instanceof three.Texture) value.dispose();
              });
              material.dispose();
            });
          }
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    void mount();
    return () => {
      disposed = true;
      dispose?.();
    };
  }, []);

  return createPortal(
    <div className={`christmas-santa-flight${dragging ? " is-dragging" : ""}`} style={{ animationPlayState: anchored ? "paused" : "running" }}>
      <div
        ref={hostRef}
        className="christmas-santa-drag-target"
        role="button"
        tabIndex={0}
        aria-label="Drag Santa to move him out of the way"
        title="Drag Santa to move him out of the way"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{ transform: `translate3d(${drag.x}px, ${drag.y}px, 0)` }}
      />
    </div>,
    document.body,
  );
};

/** Site wide seasonal layer, enabled December 1–26 in the visitor's local time. */
const ChristmasSeason = () => {
  const [active, setActive] = useState(inChristmasSeason);

  useEffect(() => {
    const update = () => setActive(inChristmasSeason());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("christmas-active", active);
    document.body.classList.toggle("christmas-active", active);
    return () => {
      document.documentElement.classList.remove("christmas-active");
      document.body.classList.remove("christmas-active");
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="christmas-season" aria-hidden="true">
      <div className="christmas-garland">
        {Array.from({ length: 15 }, (_, index) => <i key={index} className={`christmas-bulb bulb-${index % 4}`} />)}
      </div>
      <SantaFlight />
      <div className="christmas-snow">
        {Array.from({ length: 34 }, (_, index) => (
          <i key={index} style={{ left: `${(index * 47 + 3) % 100}%`, animationDelay: `${(index % 13) * -1.8}s`, animationDuration: `${14 + (index % 9) * 1.6}s`, opacity: 0.2 + (index % 5) * 0.08 }} />
        ))}
      </div>
    </div>
  );
};

export default ChristmasSeason;
