import React from 'react';
import {
  Award,
  BookOpen,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Database,
  FileText,
  HardDrive,
  Infinity as InfinityIcon,
  Lock,
  PenTool,
  Printer,
  RefreshCw,
  Ruler,
  Scissors,
  Settings,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  Wallet,
  WifiOff,
  Wrench,
} from 'lucide-react';

interface EditorialIconProps {
  name: string;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export const EditorialIcon: React.FC<EditorialIconProps> = ({
  name,
  size = 20,
  className = '',
  strokeWidth = 1.65,
}) => {
  const key = name.trim().toLowerCase();
  const props = { size, className, strokeWidth, 'aria-hidden': true as const };

  switch (key) {
    case 'wifi_off':
    case 'offline_bolt':
    case 'offline_pin':
      return <WifiOff {...props} />;
    case 'print':
      return <Printer {...props} />;
    case 'straighten':
    case 'ruler':
    case 'tune':
      return <Ruler {...props} />;
    case 'scissors':
    case 'precision_manufacturing':
    case 'engineering':
      return <Scissors {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'verified_user':
    case 'shield_check':
      return <ShieldCheck {...props} />;
    case 'lock':
      return <Lock {...props} />;
    case 'storage':
    case 'database':
      return <Database {...props} />;
    case 'hard_drive':
      return <HardDrive {...props} />;
    case 'sync_alt':
      return <RefreshCw {...props} />;
    case 'brush':
      return <PenTool {...props} />;
    case 'accessibility_new':
      return <UserCheck {...props} />;
    case 'receipt_long':
      return <ClipboardList {...props} />;
    case 'badge':
      return <Wrench {...props} />;
    case 'inventory_2':
      return <Boxes {...props} />;
    case 'account_balance_wallet':
      return <Wallet {...props} />;
    case 'settings_suggest':
      return <Settings {...props} />;
    case 'sliders':
      return <SlidersHorizontal {...props} />;
    case 'book':
      return <BookOpen {...props} />;
    case 'file':
      return <FileText {...props} />;
    case 'award':
      return <Award {...props} />;
    case 'infinity':
      return <InfinityIcon {...props} />;
    case 'check_circle':
    default:
      return <CheckCircle2 {...props} />;
  }
};
