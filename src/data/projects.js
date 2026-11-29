import countdownBotImg from '../images/countdownBot.webp'
import florrImg from '../images/FlorrThumbnail.webp'
import gardenGuardianImg from '../images/GardenGuardian.webp'
import capsuleClashImg from '../images/capsule-clash.webp'
import ivrImg from '../images/vex_thumbnail.webp'
import knossosImg from '../images/knossosCapitalist.webp'
import flap2fitImg from '../images/flap2fitThumbnail.webp'

// Whole years since starting VEX in August 2024; updates automatically.
const vexStart = new Date(2024, 7, 1)
const now = new Date()
const vexYears =
  now.getFullYear() - vexStart.getFullYear() - (now.getMonth() < vexStart.getMonth() ? 1 : 0) + 1
const ordinal = (n) => {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}
import headshotImg from '../images/headshot.jpg'

const placeholder = `${import.meta.env.BASE_URL}thumbnails/placeholder.svg`

export const site = {
  name: "Brody Blask's Portfolio",
  intro: "Hi, I'm a sophomore studying Computer Science at the University of Illinois Urbana-Champaign. I am interested in a career in Software, Network, or Cloud Engineering. My hobbies related to tech include Game Dev, Homelabbing, VEX robotics, and 3D printing. When I'm not on a computer, I love to play soccer, golf, and basketball, lift weights, fish, and hang out with friends. Check out some of the projects I've made, and please reach out if you're interested in chatting!",
  github: 'https://github.com/brody-b9801',
  linkedin: 'https://www.linkedin.com/in/brody-blask/',
  email: 'brodymb2@illinois.edu',
  photo: headshotImg,
}

export const sections = [
  {
    title: 'Game Dev',
    description: "Games I've designed and built. I primarily use Unity (C#, HLSL, HTML/CSS/JS for custom WebGL templates), but also have experience using Godot for my job at the stu/dio (C#/GDScript). I have also taken several Game Studies and Design courses at UIUC, gaining experience with analog game design, and used Dextrous to prototype card games. Finally, I have used Blender to model, rig, and texture 3D assets for many of my projects.",
    projects: [
      {
        title: 'Capsule Clash',
        description: "My proudest project, a 3D multiplayer FPS built over 3.5 years using Unity 6, C#, HLSL, FishNet, Steamworks.NET, and Blender",
        url: 'https://brody-b9801.github.io/Capsule-Clash/',
        embedUrl: 'https://brody-b9801.github.io/Capsule-Clash/',
        thumbnail: capsuleClashImg,
      },
      {
        title: 'Flap2Fit',
        description: 'A motion-controlled 3D Unity game built in just a few days with MediaPipe webcam tracking and a custom WebGL template.',
        url: 'https://brody-b9801.github.io/Flap2Fit/',
        embedUrl: 'https://brody-b9801.github.io/Flap2Fit/',
        repo: 'https://github.com/brody-b9801/Flap2Fit',
        thumbnail: flap2fitImg,
      },
      {
        title: 'Garden Guardian',
        description: 'Defend your garden from hordes of flies! Built in 48 hours using Unity 6 and HLSL for the GameBuilders Fall game jam',
        url: 'https://brody-b9801.itch.io/garden-guardian',
        embedUrl: 'https://itch.io/embed-upload/19036942',
        thumbnail: gardenGuardianImg,
        alt: 'Garden Guardian title art: a spider in a garden of tulips and grass beside a watering can',
        thumbnailBg: '#3c5b3d',
      },
      {
        title: 'Knossos Capitalist',
        description: 'My CLCV 220 (Classical Civilizations) final project, a palatial economy simulator built in Unity.',
        url: 'https://brody-b9801.itch.io/knossos-capitalist',
        embedUrl: 'https://brody-b9801.github.io/Knossos-Capitalist/',
        thumbnail: knossosImg,
        alt: 'Knossos Capitalist title art: the Minoan palace of Knossos under a blue banner',
        thumbnailBg: '#6385eb',
      },
    ],
  },
  {
    title: 'Robotics',
    description: `I am in my ${ordinal(vexYears)} year of doing VEX. In high school, I was a programmer and builder for 1413C, competing as a part of Saint Charles East Robotics Club. In college, I started as a programmer for ILLIN1, competing for Illini VEX Robotics. Second semester of my freshman year, I was promoted to Programming Team Lead, overseeing the ILLIN1 Programming Team. Sophomore year, I was selected as the VEX U Director, overseeing both our ILLIN1 and ILLIN2 competition teams. I have used C++ and Python for VEX programming, and have learned PID, motion algorithms, Monte Carlo Localization, and Extended Kalman Filters.`,
    projects: [
      {
        title: 'IVR Localization',
        description: 'Monte Carlo Localization and odometry in C++, with a React telemetry viewer, and Python tools for parsing the STEP field model and simulating MCL.',
        url: 'https://brody-b9801.github.io/IVR-Localization/',
        embedUrl: 'https://brody-b9801.github.io/IVR-Localization/',
        thumbnail: ivrImg,
        alt: 'Illini VEX Robotics logo',
      },
    ],
  },
  {
    title: 'Fullstack Projects',
    description: 'I have experience using React and vanilla HTML/CSS to build frontends, and TypeScript/JavaScript and Python to build secure and efficient backends. I also have experience building with Cloudflare (Workers, Durable Objects, R2, and Pages) and some experience with AWS (Lambda and the S3 API).',
    projects: [
      {
        title: 'Countdown Bot',
        description: 'A small Discord bot to count down the days until an event, built with Discord.py and a SQLite database, self-hosted as a systemd service.',
        url: 'https://brody-b9801.github.io/CountdownBot/',
        embedUrl: 'https://brody-b9801.github.io/CountdownBot/',
        thumbnail: countdownBotImg,
        alt: 'A pixel-art flamingo in a party hat beside the Discord logo',
      },
      {
        title: 'Legacy Florr.io',
        description: "Made florr.io's retired single-player build multiplayer by hosting its WebAssembly server in Node, relaying WebSockets over Cloudflare Tunnel.",
        url: 'https://brody-b9801.github.io/Legacy-florr.io/',
        embedUrl: 'https://brody-b9801.github.io/Legacy-florr.io/',
        thumbnail: florrImg,
        alt: 'Two florr.io players surrounded by petals, under the title Multiplayer Legacy Florr',
      },
    ],
  },
  {
    title: 'Analog Games',
    hidden: true,
    description: 'Board and card games, no screen required.',
    projects: [],
  },
  {
    title: 'Links',
    hidden: true,
    description: 'Other places to find me and my work.',
    projects: [],
  },
]
