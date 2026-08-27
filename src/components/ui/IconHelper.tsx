import React from 'react';
import {
  UserCheck,
  Compass,
  FileCheck,
  Users,
  Hotel,
  Cpu,
  Activity,
  Stethoscope,
  BookOpen,
  Building,
  GraduationCap,
  PlaneTakeoff,
  Home,
  Award,
  ShieldCheck,
  Shield,
  FileText,
  MessagesSquare,
  Globe,
  Briefcase,
  Building2,
  Eye,
  Target,
  Clock,
  TrendingUp,
  MapPin,
  Calendar,
  School,
  Presentation,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  UploadCloud,
  Send,
  ExternalLink,
  Check,
  Binary,
  Landmark,
} from 'lucide-react';

interface IconHelperProps {
  name: string;
  className?: string;
}

export const IconHelper: React.FC<IconHelperProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name.toLowerCase()) {
    case 'user-check':
      return <UserCheck className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'file-check':
      return <FileCheck className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'users-2':
      return <Users className={className} />;
    case 'hotel':
      return <Hotel className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'activity':
      return <Activity className={className} />;
    case 'stethoscope':
      return <Stethoscope className={className} />;
    case 'book-open':
      return <BookOpen className={className} />;
    case 'building':
      return <Building className={className} />;
    case 'building-2':
      return <Building2 className={className} />;
    case 'graduation-cap':
      return <GraduationCap className={className} />;
    case 'plane-takeoff':
      return <PlaneTakeoff className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'shield-check':
      return <ShieldCheck className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'file-text':
      return <FileText className={className} />;
    case 'messages-square':
      return <MessagesSquare className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'eye':
      return <Eye className={className} />;
    case 'target':
      return <Target className={className} />;
    case 'clock':
      return <Clock className={className} />;
    case 'trending-up':
      return <TrendingUp className={className} />;
    case 'map-pin':
      return <MapPin className={className} />;
    case 'calendar':
      return <Calendar className={className} />;
    case 'school':
      return <School className={className} />;
    case 'presentation':
      return <Presentation className={className} />;
    case 'check-circle':
      return <CheckCircle className={className} />;
    case 'alert-circle':
      return <AlertCircle className={className} />;
    case 'binary':
      return <Binary className={className} />;
    case 'landmark':
      return <Landmark className={className} />;
    case 'arrow-right':
      return <ArrowRight className={className} />;
    default:
      return <HelpCircle className={className} />;
  }
};

export {
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  UploadCloud,
  Send,
  ExternalLink,
  Check,
  AlertCircle,
  CheckCircle,
  Building,
  GraduationCap,
  Globe,
};
