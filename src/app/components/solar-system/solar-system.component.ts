import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  ViewChild
} from '@angular/core';
import * as THREE from 'three';

interface PlanetDef {
  name: string;
  color: number;
  radius: number;
  orbitRadius: number;
  speed: number;
  startAngle: number;
  tilt: number;
}

@Component({
  selector: 'app-solar-system',
  standalone: true,
  imports: [],
  templateUrl: './solar-system.component.html',
  styleUrl: './solar-system.component.css'
})
export class SolarSystemComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvasHost', { static: true }) canvasHost!: ElementRef<HTMLDivElement>;

  // Colori ufficiali del linguaggio Julia
  private readonly JULIA_RED = 0xcb3c33;
  private readonly JULIA_GREEN = 0x389826;
  private readonly JULIA_PURPLE = 0x9558b2;
  private readonly JULIA_BLUE = 0x4063d8;
  private readonly SUN_YELLOW = 0xffd53d;

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private sun!: THREE.Mesh;
  private planetGroup = new THREE.Group();
  private sceneGroup = new THREE.Group();
  private starField!: THREE.Points;

  private planets: { def: PlanetDef; pivot: THREE.Object3D; mesh: THREE.Mesh }[] = [];

  private frameId = 0;
  private clock = new THREE.Clock();
  private resizeObserver?: ResizeObserver;

  private readonly planetDefs: PlanetDef[] = [
    { name: 'Rosso',   color: this.JULIA_RED,    radius: 0.34, orbitRadius: 2.4, speed: 0.55, startAngle: 0.3,  tilt: 0.10 },
    { name: 'Verde',   color: this.JULIA_GREEN,  radius: 0.42, orbitRadius: 3.4, speed: 0.38, startAngle: 2.1,  tilt: -0.06 },
    { name: 'Viola',   color: this.JULIA_PURPLE, radius: 0.30, orbitRadius: 4.3, speed: 0.27, startAngle: 4.0,  tilt: 0.14 },
    { name: 'Blu',     color: this.JULIA_BLUE,   radius: 0.50, orbitRadius: 5.4, speed: 0.18, startAngle: 5.4,  tilt: -0.11 }
  ];

  constructor(private ngZone: NgZone) {}

  ngAfterViewInit(): void {
    this.initScene();
    this.animate();

    this.resizeObserver = new ResizeObserver(() => this.onResize());
    this.resizeObserver.observe(this.canvasHost.nativeElement);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frameId);
    this.resizeObserver?.disconnect();
    this.renderer?.dispose();
    this.scene?.traverse(obj => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mat = obj.material as THREE.Material | THREE.Material[];
        if (Array.isArray(mat)) {
          mat.forEach(m => m.dispose());
        } else {
          mat.dispose();
        }
      }
    });
  }

  @HostListener('window:resize')
  onResize(): void {
    const host = this.canvasHost.nativeElement;
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  private initScene(): void {
    const host = this.canvasHost.nativeElement;
    const width = host.clientWidth;
    const height = host.clientHeight;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x05060f);

    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    this.camera.position.set(0, 4.2, 10.5);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    host.appendChild(this.renderer.domElement);

    this.scene.add(this.sceneGroup);
    this.sceneGroup.add(this.planetGroup);

    this.buildStarField();
    this.buildSun();
    this.buildOrbits();
    this.buildPlanets();

    // Luce ambientale soffusa + luce puntiforme dal Sole
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.25));
    const sunLight = new THREE.PointLight(0xffe9a8, 3.2, 60, 1.6);
    sunLight.position.set(0, 0, 0);
    this.scene.add(sunLight);
  }

  private buildStarField(): void {
    const starCount = 600;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const radius = 20 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.5;
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.05,
      transparent: true,
      opacity: 0.7
    });
    this.starField = new THREE.Points(geometry, material);
    this.scene.add(this.starField);
  }

  private buildSun(): void {
    const geometry = new THREE.SphereGeometry(0.95, 32, 32);
    const material = new THREE.MeshBasicMaterial({ color: this.SUN_YELLOW });
    this.sun = new THREE.Mesh(geometry, material);
    this.sceneGroup.add(this.sun);

    // Bagliore esterno del Sole
    const glowGeometry = new THREE.SphereGeometry(1.25, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: this.SUN_YELLOW,
      transparent: true,
      opacity: 0.18,
      side: THREE.BackSide
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    this.sceneGroup.add(glow);
  }

  private buildOrbits(): void {
    this.planetDefs.forEach(def => {
      const curve = new THREE.EllipseCurve(0, 0, def.orbitRadius, def.orbitRadius, 0, Math.PI * 2);
      const points = curve.getPoints(128).map(p => new THREE.Vector3(p.x, 0, p.y));
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color: 0x8892b0,
        transparent: true,
        opacity: 0.25
      });
      const orbitLine = new THREE.LineLoop(geometry, material);
      orbitLine.rotation.x = def.tilt;
      this.sceneGroup.add(orbitLine);
    });
  }

  private buildPlanets(): void {
    this.planetDefs.forEach(def => {
      const pivot = new THREE.Object3D();
      pivot.rotation.x = def.tilt;
      pivot.rotation.y = def.startAngle;

      const geometry = new THREE.SphereGeometry(def.radius, 24, 24);
      const material = new THREE.MeshStandardMaterial({
        color: def.color,
        roughness: 0.55,
        metalness: 0.15,
        emissive: def.color,
        emissiveIntensity: 0.12
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(def.orbitRadius, 0, 0);

      pivot.add(mesh);
      this.planetGroup.add(pivot);
      this.planets.push({ def, pivot, mesh });
    });
  }

  private animate = (): void => {
    this.ngZone.runOutsideAngular(() => {
      const loop = () => {
        this.frameId = requestAnimationFrame(loop);
        const elapsed = this.clock.getElapsedTime();

        this.planets.forEach(({ def, pivot, mesh }) => {
          pivot.rotation.y = def.startAngle + elapsed * def.speed;
          mesh.rotation.y += 0.01;
        });

        this.sun.rotation.y += 0.0015;
        this.sceneGroup.rotation.y = Math.sin(elapsed * 0.05) * 0.15;
        this.starField.rotation.y += 0.0002;

        this.renderer.render(this.scene, this.camera);
      };
      loop();
    });
  };
}
