
'use client';

import {
  Camera,
  Cpu,
  HardDrive,
  MemoryStick,
  Monitor,
  Router as RouterIcon,
  Wifi,
  Cable,
  PlugZap,
} from 'lucide-react';

export function getProductIcon(iconKey: string) {
  switch (iconKey) {
    // Storage
    case 'ssd':
    case 'nvme':
      return <HardDrive className="w-3.5 h-3.5" />;

    // RAM
    case 'ram':
      return <MemoryStick className="w-3.5 h-3.5" />;

    // CPU cabinet
    case 'cpu-cabin':
      return <Cpu className="w-3.5 h-3.5" />;

    // Displays
    case 'monitor':
      return <Monitor className="w-3.5 h-3.5" />;

    // Routers & networking
    case 'router':
      return <RouterIcon className="w-3.5 h-3.5" />;
    case 'modem':
      return <PlugZap className="w-3.5 h-3.5" />;
    case 'wifi-extender':
      return <Wifi className="w-3.5 h-3.5" />;
    case 'cat6-cable':
    case 'connectors':
      return <Cable className="w-3.5 h-3.5" />;

    // CCTV
    case 'dvr':
    case 'nvr':
    case 'wifi-camera':
    case 'dome-camera':
    case 'bullet-camera':
    case 'jack':
      return <Camera className="w-3.5 h-3.5" />;

    // Fallback
    default:
      return <Cpu className="w-3.5 h-3.5" />;
  }
}
