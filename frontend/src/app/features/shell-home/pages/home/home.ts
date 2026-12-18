import { Component, OnInit, OnDestroy, ViewChild, inject, effect, signal, HostListener } from '@angular/core';
import { PrimaryNavigationComponent } from '../../../../shared/ui/primary-navigation/primary-navigation';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PageSeoService } from '../../../../core/seo/page-seo.service';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { HeroSceneComponent } from '../../components/hero-scene/hero-scene';
import { AskConsoleComponent } from '../../components/ask-console/ask-console';
import { HOME_PROOF } from '../../data/home-proof';
import { HOME_SERVICES } from '../../data/home-services';
import { ShellService, ShellView } from '../../../../core/shell/shell.service';
import { SfxService } from '../../../../core/sfx/sfx.service';
import { AskService } from '../../../../core/shell/ask.service';
import { NetworkPerfService } from '../../../../core/network-perf/network-perf.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    PrimaryNavigationComponent,
    HeroSceneComponent,
    AskConsoleComponent,
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.scss', './home-mobile.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild(HeroSceneComponent) heroScene?: HeroSceneComponent;
  readonly proof = HOME_PROOF;
  readonly services = HOME_SERVICES;

  private shell = inject(ShellService);
  private router = inject(Router);
  private sfx = inject(SfxService);
  private net = inject(NetworkPerfService);
  ask = inject(AskService);
  private sanitizer = inject(DomSanitizer);
  private seo = inject(PageSeoService);

  /** Soft robot indicator only — never blocks the shell. */
  loading = signal(false);
  /** Shell is interactive immediately (Slow-4G friendly). */
  stageReady = true;
  /** Mount Three.js after landing shell paints — never blocks first view. */
  enable3d = false;
  /** Only Save-Data: show tap CTA (everyone else auto-loads Bud in the background). */
  needsBudOptIn = false;
  /** Always allow intro; hero-scene skips walk when the GLB is already Cache-API warm. */
  playIntro = true;
  muted = false;
  playMode = false;
  randomMode = false;
  showNowPlaying = false;
  /** Bud's model is on screen — until then its speech bubble stays hidden. */
  budReady = false;

  /** Classy “last played” — Miles Davis · Kind of Blue. */
  nowPlaying = {
    title: 'Kind of Blue',
    artist: 'Miles Davis',
    note: 'last played · late night coding',
    spotifyUrl: 'https://open.spotify.com/album/1weenld61qoidwYuZ1GESA',
    embedUrl: 'https://open.spotify.com/embed/album/1weenld61qoidwYuZ1GESA?utm_source=generator&theme=0',
  };
  spotifyEmbed: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.nowPlaying.embedUrl);

  private sub: any;
  private destroyed = false;

  constructor() {
    effect(() => {
      const v = this.shell.view();
      if (this.stageReady) {
        this.heroScene?.setMood(v);
        this.syncPhoneRobot(v);
      }
    });
  }

  @HostListener('window:resize')
  onResize(): void {
    if (this.stageReady) this.syncPhoneRobot(this.shell.view());
  }

  /** Phone: pause Bud off Home. */
  private syncPhoneRobot(v: ShellView): void {
    const phone = this.net.isPhone();
    if (!this.enable3d || !this.heroScene) return;
    if (!phone) {
      this.heroScene.ensureStarted();
      this.heroScene.setPaused(false);
      this.heroScene.setMood(v);
    } else if (v === 'home') {
      this.heroScene.ensureStarted();
      this.heroScene.setPaused(false);
    } else {
      this.heroScene.setPaused(true);
    }
  }

  /** Explicit start (Save-Data tap, or resume when returning to Home). */
  loadBud(fromUser = true): void {
    if (typeof window !== 'undefined' && Boolean(window.matchMedia?.('(max-width: 900px), (pointer: coarse)')?.matches)) return;
    if (this.enable3d) return;
    this.needsBudOptIn = false;
    this.enable3d = true;
    this.loading.set(true);
    if (fromUser) this.sfx.play('click');
    queueMicrotask(() => this.syncPhoneRobot(this.shell.view()));
  }

  /**
   * Landing is the entry point: paint copy + nav first, then warm Bud.
   * Slow-4G waits longer so the landing stays snappy; Save-Data waits for a tap.
   */
  private scheduleBudAutoLoad(): void {
    if (typeof window !== 'undefined' && Boolean(window.matchMedia?.('(max-width: 900px), (pointer: coarse)')?.matches)) return;
    if (this.net.saveData()) {
      this.needsBudOptIn = true;
      return;
    }
    const delay = this.net.budStartDelayMs();
    this.net.whenIdle(() => {
      if (this.destroyed || this.enable3d) return;
      // Visitors land on Home — only start 3D while still on the landing
      if (this.shell.view() !== 'home') return;
      this.loadBud(false);
    }, delay);
  }

  get view(): ShellView {
    return this.shell.view();
  }

  get mood(): string {
    return this.shell.mood;
  }

  ngOnInit(): void {
    this.stageReady = true;
    this.loading.set(false);
    this.syncFromUrl();
    this.sub = this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.syncFromUrl());
    this.scheduleBudAutoLoad();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.sub?.unsubscribe();
  }

  /** Home only renders at `/`; other views are their own routes. */
  private syncFromUrl(): void {
    if (this.router.url.split('?')[0] !== '/') return;
    this.seo.set(
      'Pratyush Mishra · Full-stack developer, web apps for businesses',
      'Pratyush Mishra, full-stack developer in Bengaluru, builds web apps for businesses and keeps them running. See client work, then get a free quote.',
    );
    this.shell.setView('home');
  }

  setView(v: ShellView): void {
    this.shell.setView(v);
    const path = v === 'home' ? '/' : v === 'work' ? '/work' : `/${v}`;
    this.router.navigateByUrl(path);
    // Back to landing: start Bud if we deferred while they browsed
    if (v === 'home' && !this.enable3d && !this.needsBudOptIn) {
      this.net.whenIdle(() => {
        if (!this.destroyed && !this.enable3d && this.shell.view() === 'home') {
          this.loadBud(false);
        }
      }, this.net.isSlow() ? 600 : 200);
    }
  }

  onLoading(v: boolean): void {
    // Soft indicator only — shell stays usable
    this.loading.set(v);
  }

  onReady(): void {
    this.loading.set(false);
    this.stageReady = true;
    this.budReady = true;
    this.shell.markIntroDone();
    this.heroScene?.setMood(this.shell.view());
    this.syncPhoneRobot(this.shell.view());
  }

  toggleMute(): void {
    this.muted = this.sfx.toggleMute();
  }

  togglePlayMode(): void {
    this.playMode = !this.playMode;
    this.sfx.play('click');
    this.heroScene?.setPlayMode(this.playMode);
  }

  toggleRandomMode(): void {
    this.randomMode = !this.randomMode;
    this.sfx.play('click');
    this.heroScene?.setRandomMode(this.randomMode);
  }

  toggleNowPlaying(): void {
    this.showNowPlaying = !this.showNowPlaying;
    this.sfx.play(this.showNowPlaying ? 'open' : 'click');
  }

  closeNowPlaying(): void {
    this.showNowPlaying = false;
  }

  toggleAsk(): void {
    this.sfx.play('open');
    this.ask.toggle();
  }

  /** Open the chat; with a key, Bud answers that question first. */
  triggerQnA(key?: string): void {
    this.sfx.play('open');
    this.ask.show(key);
  }
}
