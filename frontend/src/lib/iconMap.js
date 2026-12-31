import {
  Bot,
  BrainCircuit,
  Briefcase,
  CalendarCheck,
  CalendarClock,
  Database,
  Eye,
  FileSpreadsheet,
  Headphones,
  Heart,
  Lightbulb,
  MailCheck,
  MessageCircle,
  MessagesSquare,
  Palette,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserPlus,
  Users,
  Webhook,
  Workflow,
} from "lucide-react";

const icons = {
  Bot,
  BrainCircuit,
  Briefcase,
  CalendarCheck,
  CalendarClock,
  Database,
  Eye,
  FileSpreadsheet,
  Headphones,
  Heart,
  Lightbulb,
  MailCheck,
  MessageCircle,
  MessagesSquare,
  Palette,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserPlus,
  Users,
  Webhook,
  Workflow,
};

export function getIcon(name) {
  const Icon = icons[name];
  if (!Icon) throw new Error(`Unknown icon identifier: ${name}`);
  return Icon;
}
