

// lucide-icons.d.ts
declare module 'lucide-react' {
    import {SVGProps} from 'react';

    // Find the list of all icons here: https://lucide.dev/icons/
    type IconName = 'bell' | 'home' | 'user' | 'settings' | 'search' | 'menu' | 'x' | 'chevron-left' | 'chevron-right' | 'chevron-down' | 'chevron-up' | 'arrow-left' | 'arrow-right' | 'plus' | 'minus' | 'edit' | 'trash' | 'copy' | 'log-out' | 'graduation-cap' | 'book-open' | 'calendar' | 'users' | 'layout-dashboard' | 'book-open-check' | 'activity' | 'bar-chart-3' | 'clock' | 'wand-2' | 'plus-circle' | 'file-text' | 'arrow-up-down' | 'more-horizontal' | 'upload' | 'download' | 'sparkles' | 'panel-left' | 'user-check' | 'user-cog' | 'trash-2' | 'check' | 'briefcase' | 'save' | 'folder-kanban' | 'book-copy' | 'file-clock' | 'clipboard-check' | 'library' | 'line-chart' | 'life-buoy' | 'circle-dollar-sign' | 'receipt' | 'trending-down' | 'percent' | 'settings' | 'shield-check' | 'layers' | 'flag' | 'git-branch' | 'git-commit' | 'check-circle' | 'bot' | 'send' | 'loader-2' | 'folder' | 'folder-open' | 'star' | 'link' | 'book' | 'book-check' | 'book-x' | 'sofa' | 'printer' | 'refresh-cw' | 'calendar-icon' | 'file' | 'file-image' | 'file-spreadsheet' | 'file-video' | 'message-square' | 'shield-alert' | 'languages' | 'check-check' | 'phone' | 'video' | 'paperclip' | 'archive';

    export type LucideIcon = (props: SVGProps<SVGSVGElement> & {
        size?: number;
        color?: string;
        strokeWidth?: number;
        absoluteStrokeWidth?: boolean;
    }) => JSX.Element;

    type Icon = {
        [key in IconName]: LucideIcon;
    };

    export const Mail: LucideIcon;
    export const Calendar: LucideIcon;
    export const User: LucideIcon;
    export const Settings: LucideIcon;
    export const Search: LucideIcon;
    export const Menu: LucideIcon;
    export const X: LucideIcon;
    export const ChevronLeft: LucideIcon;
    export const ChevronRight: LucideIcon;
    export const ChevronDown: LucideIcon;
    export const ChevronUp: LucideIcon;
    export const ArrowLeft: LucideIcon;
    export const ArrowRight: LucideIcon;
    export const Plus: LucideIcon;
    export const Minus: LucideIcon;
    export const Edit: LucideIcon;
    export const Trash: LucideIcon;
    export const Copy: LucideIcon;
    export const LogOut: LucideIcon;
    export const GraduationCap: LucideIcon;
    export const BookOpen: LucideIcon;
    export const Users: LucideIcon;
    export const LayoutDashboard: LucideIcon;
    export const BookOpenCheck: LucideIcon;
    export const Activity: LucideIcon;
    export const BarChart3: LucideIcon;
    export const Clock: LucideIcon;
    export const Wand2: LucideIcon;
    export const PlusCircle: LucideIcon;
    export const FileText: LucideIcon;
    export const ArrowUpDown: LucideIcon;
    export const MoreHorizontal: LucideIcon;
    export const Upload: LucideIcon;
    export const Download: LucideIcon;
    export const Sparkles: LucideIcon;
    export const PanelLeft: LucideIcon;
    export const UserCheck: LucideIcon;
    export const UserCog: LucideIcon;
    export const Trash2: LucideIcon;
    export const Check: LucideIcon;
    export const Briefcase: LucideIcon;
    export const Save: LucideIcon;
    export const FolderKanban: LucideIcon;
    export const BookCopy: LucideIcon;
    export const FileClock: LucideIcon;
    export const ClipboardCheck: LucideIcon;
    export const Library: LucideIcon;
    export const LineChart: LucideIcon;
    export const LifeBuoy: LucideIcon;
    export const CircleDollarSign: LucideIcon;
    export const Receipt: LucideIcon;
    export const TrendingDown: LucideIcon;
    export const Percent: LucideIcon;
    export const ShieldCheck: LucideIcon;
    export const Layers: LucideIcon;
    export const Flag: LucideIcon;
    export const GitBranch: LucideIcon;
    export const GitCommit: LucideIcon;
    export const CheckCircle: LucideIcon;
    export const Bot: LucideIcon;
    export const Send: LucideIcon;
    export const Loader2: LucideIcon;
    export const Folder: LucideIcon;
    export const FolderOpen: LucideIcon;
    export const Star: LucideIcon;
    export const Link: LucideIcon;
    export const Book: LucideIcon;
    export const BookCheck: LucideIcon;
    export const BookX: LucideIcon;
    export const Sofa: LucideIcon;
    export const Printer: LucideIcon;
    export const RefreshCw: LucideIcon;
    export const CalendarIcon: LucideIcon;
    export const File: LucideIcon;
    export const FileImage: LucideIcon;
    export const FileSpreadsheet: LucideIcon;
    export const FileVideo: LucideIcon;
    export const Bell: LucideIcon;
    export const MessageSquare: LucideIcon;
    export const ShieldAlert: LucideIcon;
    export const Languages: LucideIcon;
    export const CheckCheck: LucideIcon;
    export const Phone: LucideIcon;
    export const Video: LucideIcon;
    export const Paperclip: LucideIcon;
    export const Archive: LucideIcon;
    export const Home: LucideIcon;
    // Add other icons as needed...
}
