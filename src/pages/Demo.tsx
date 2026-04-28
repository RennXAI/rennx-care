import { useState } from "react";
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  Calendar, 
  Settings, 
  Bell, 
  Search,
  Plus,
  MoreVertical,
  Send,
  Phone,
  Video,
  ChevronLeft,
  ClipboardCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  FileText,
  Bot
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";

const LOGO = "https://assets.cdn.filesafe.space/C7e7ReTQ4FXMZp9TjxzU/media/69eb1728717d5dd4e18c53ab.png";

type View = "dashboard" | "pipeline" | "conversations" | "scheduling" | "onboarding" | "intake" | "chat-builder";

export default function Demo() {
  const [currentView, setCurrentView] = useState<View>("scheduling");

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0a1628] text-slate-300 flex flex-col border-r border-slate-800 shrink-0 transition-all duration-300">
        <div className="h-16 flex items-center px-6 border-b border-slate-800/50 bg-[#0d1b2a]">
          <Link to="/" className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity">
            <ChevronLeft className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-wider uppercase">Back to Site</span>
          </Link>
        </div>
        
        <div className="p-4">
          <div className="flex items-center gap-3 px-2 mb-6">
            <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-white font-bold">
              L
            </div>
            <div>
              <div className="text-sm font-semibold text-white">RennX Care Demo</div>
              <div className="text-xs text-slate-400">Home Care Agency</div>
            </div>
          </div>

          <nav className="space-y-1">
            <NavItem 
              icon={<LayoutDashboard size={18} />} 
              label="Dashboard" 
              active={currentView === "dashboard"} 
              onClick={() => setCurrentView("dashboard")} 
            />
            <NavItem 
              icon={<Users size={18} />} 
              label="Pipeline" 
              active={currentView === "pipeline"} 
              onClick={() => setCurrentView("pipeline")} 
            />
            <NavItem 
              icon={<MessageSquare size={18} />} 
              label="Conversations" 
              active={currentView === "conversations"} 
              onClick={() => setCurrentView("conversations")} 
              badge="3"
            />
            <NavItem 
              icon={<Calendar size={18} />} 
              label="Scheduling" 
              active={currentView === "scheduling"} 
              onClick={() => setCurrentView("scheduling")} 
            />
            <NavItem 
              icon={<ClipboardCheck size={18} />} 
              label="Onboarding" 
              active={currentView === "onboarding"} 
              onClick={() => setCurrentView("onboarding")} 
            />
            <NavItem 
              icon={<FileText size={18} />} 
              label="Client Intake" 
              active={currentView === "intake"} 
              onClick={() => setCurrentView("intake")} 
            />
            <NavItem 
              icon={<Bot size={18} />} 
              label="Chat Builder" 
              active={currentView === "chat-builder"} 
              onClick={() => setCurrentView("chat-builder")} 
            />
            <NavItem icon={<Settings size={18} />} label="Settings" />
          </nav>
        </div>
        
        <div className="mt-auto p-4 border-t border-slate-800/50">
          <div className="flex items-center gap-3 px-2">
            <Avatar className="h-8 w-8 border border-slate-700">
              <AvatarImage src="https://i.pravatar.cc/150?img=11" />
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">Admin User</div>
              <div className="text-xs text-slate-400 truncate">admin@rennxcare.com</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center text-lg font-semibold text-slate-800 capitalize">
            {currentView}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <Input 
                placeholder="Search clients, caregivers..." 
                className="w-64 pl-9 bg-slate-50 border-slate-200 h-9 text-sm focus-visible:ring-primary"
              />
            </div>
            <Button variant="ghost" size="icon" className="text-slate-500 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border border-white"></span>
            </Button>
            <Button className="h-9 px-4 text-sm font-medium shadow-sm gap-2">
              <Plus className="h-4 w-4" /> New Contact
            </Button>
          </div>
        </header>

        {/* Dynamic View Content */}
        <div className="flex-1 overflow-auto">
          {currentView === "dashboard" && <DashboardView />}
          {currentView === "pipeline" && <PipelineView />}
          {currentView === "conversations" && <ConversationsView />}
          {currentView === "scheduling" && <SchedulingView />}
          {currentView === "onboarding" && <OnboardingView />}
          {currentView === "intake" && <ClientIntakeView />}
          {currentView === "chat-builder" && <ChatBuilderView />}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, badge }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void, badge?: string }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
        active 
          ? "bg-primary text-white shadow-sm" 
          : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
      }`}
    >
      <div className="flex items-center gap-3">
        {icon}
        {label}
      </div>
      {badge && (
        <span className={`px-2 py-0.5 rounded-full text-xs ${active ? "bg-white/20 text-white" : "bg-primary text-white"}`}>
          {badge}
        </span>
      )}
    </button>
  );
}

// --- Views ---

function DashboardView() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Active Clients" value="42" trend="+12% this month" />
        <StatCard title="New Inquiries" value="18" trend="+5% this week" />
        <StatCard title="Caregivers Pending" value="7" trend="3 need review" />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0">
                <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center text-primary shrink-0">
                  <Bell className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">New lead from Website</p>
                  <p className="text-xs text-slate-500 mt-1">Sarah Jenkins requested a care assessment.</p>
                  <p className="text-xs text-slate-400 mt-1">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Tasks</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50">
              <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" />
              <span className="text-sm text-slate-700 font-medium">Call John Smith</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50">
              <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" />
              <span className="text-sm text-slate-700 font-medium">Review Mary's resume</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 bg-slate-50">
              <input type="checkbox" className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" />
              <span className="text-sm text-slate-700 font-medium">Send intake forms</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend }: { title: string, value: string, trend: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <div className="text-sm font-medium text-slate-500 mb-2">{title}</div>
      <div className="text-3xl font-bold text-slate-800 mb-2">{value}</div>
      <div className="text-xs font-medium text-emerald-600 bg-emerald-50 inline-block px-2 py-1 rounded-md">{trend}</div>
    </div>
  );
}

function PipelineView() {
  const stages = [
    { name: "New Inquiry", count: 3, color: "bg-blue-500" },
    { name: "Assessment Scheduled", count: 2, color: "bg-amber-500" },
    { name: "Forms Sent", count: 1, color: "bg-purple-500" },
    { name: "Active Client", count: 5, color: "bg-emerald-500" }
  ];

  return (
    <div className="h-full flex flex-col p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="bg-white text-slate-700 border-slate-200">
            Client Pipeline
          </Button>
          <Button variant="ghost" size="sm" className="text-slate-500">
            Caregiver Pipeline
          </Button>
        </div>
        <Button size="sm" variant="outline" className="gap-2">
          <Settings className="h-4 w-4" /> Manage Pipelines
        </Button>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
        {stages.map((stage, i) => (
          <div key={i} className="flex-shrink-0 w-80 flex flex-col bg-slate-100/50 rounded-xl border border-slate-200/60 overflow-hidden">
            <div className="p-3 border-b border-slate-200/60 flex justify-between items-center bg-slate-100">
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${stage.color}`}></div>
                <h3 className="font-semibold text-slate-700 text-sm">{stage.name}</h3>
              </div>
              <span className="text-xs font-medium text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">{stage.count}</span>
            </div>
            
            <div className="flex-1 p-3 space-y-3 overflow-y-auto">
              {[...Array(stage.count)].map((_, j) => (
                <div key={j} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-slate-800 text-sm group-hover:text-primary transition-colors">
                      {["Sarah Jenkins", "Robert Davis", "Emily Chen", "Michael Wilson", "Amanda Taylor"][Math.floor(Math.random() * 5)]}
                    </h4>
                    <span className="text-xs font-medium text-slate-500">${[1500, 2500, 3200, 4000][Math.floor(Math.random() * 4)]}</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-3 line-clamp-2">Looking for 24/7 care for elderly mother with dementia.</p>
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
                    <div className="flex -space-x-2">
                      <Avatar className="h-6 w-6 border-2 border-white">
                        <AvatarImage src={`https://i.pravatar.cc/150?img=${i*10+j}`} />
                      </Avatar>
                    </div>
                    <Badge variant="secondary" className="text-[10px] bg-slate-100 text-slate-600 hover:bg-slate-200 font-medium px-1.5 py-0">
                      {["Hot Lead", "Follow Up", "Waiting", "New"][Math.floor(Math.random() * 4)]}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ConversationsView() {
  return (
    <div className="h-full flex bg-white m-6 rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Chat List */}
      <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50 shrink-0">
        <div className="p-4 border-b border-slate-200 bg-white">
          <Input placeholder="Search messages..." className="h-9 bg-slate-50 border-slate-200 text-sm" />
        </div>
        <div className="flex-1 overflow-y-auto">
          {[
            { name: "Sarah Jenkins", msg: "When can we schedule the assessment?", time: "10:42 AM", unread: true, platform: "SMS" },
            { name: "Robert Davis", msg: "Thanks for the information.", time: "Yesterday", unread: false, platform: "Email" },
            { name: "Emily Chen", msg: "I've uploaded my resume.", time: "Mon", unread: false, platform: "Web Chat" },
            { name: "Michael Wilson", msg: "Yes, tomorrow works.", time: "Mon", unread: false, platform: "SMS" },
          ].map((chat, i) => (
            <div key={i} className={`p-4 border-b border-slate-100 cursor-pointer transition-colors ${i === 0 ? "bg-blue-50/50" : "hover:bg-slate-100/50 bg-white"}`}>
              <div className="flex justify-between items-start mb-1">
                <h4 className={`text-sm ${chat.unread ? "font-bold text-slate-900" : "font-semibold text-slate-700"}`}>{chat.name}</h4>
                <span className={`text-xs ${chat.unread ? "text-primary font-medium" : "text-slate-400"}`}>{chat.time}</span>
              </div>
              <div className="flex justify-between items-center">
                <p className={`text-xs truncate max-w-[180px] ${chat.unread ? "text-slate-800 font-medium" : "text-slate-500"}`}>{chat.msg}</p>
                {chat.unread && <div className="w-2 h-2 bg-primary rounded-full"></div>}
              </div>
              <div className="mt-2 flex">
                <Badge variant="outline" className="text-[9px] px-1.5 py-0 h-4 border-slate-200 text-slate-500 uppercase tracking-wider">{chat.platform}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        <div className="h-16 border-b border-slate-200 flex items-center justify-between px-6 shrink-0 bg-white">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://i.pravatar.cc/150?img=5" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-sm font-bold text-slate-800">Sarah Jenkins</h3>
              <p className="text-xs text-slate-500">via SMS • +1 (555) 019-2834</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-slate-500 hover:text-primary"><Phone className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="text-slate-500 hover:text-primary"><Video className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="text-slate-500 hover:text-primary"><MoreVertical className="h-4 w-4" /></Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
          <div className="flex justify-center">
            <span className="text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full">Today, 9:30 AM</span>
          </div>
          
          <div className="flex items-start gap-3">
            <Avatar className="h-8 w-8 shrink-0 mt-1">
              <AvatarImage src="https://i.pravatar.cc/150?img=5" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
            <div className="bg-white border border-slate-200 text-slate-700 p-3.5 rounded-2xl rounded-tl-none shadow-sm max-w-[80%] text-sm">
              Hi, I'm looking for care for my mother. She needs help with daily tasks.
            </div>
          </div>
          
          <div className="flex items-start gap-3 flex-row-reverse">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs shrink-0 mt-1 shadow-sm">
              L
            </div>
            <div className="bg-primary text-white p-3.5 rounded-2xl rounded-tr-none shadow-sm max-w-[80%] text-sm">
              Hello Sarah. We can certainly help with that. Our caregivers are trained to assist with daily living activities. Would you like to schedule a free assessment call?
            </div>
          </div>
          
          <div className="flex items-start gap-3 flex-row-reverse">
             <div className="h-8 w-8 rounded-full bg-transparent shrink-0 mt-1"></div>
            <div className="bg-amber-100 border border-amber-200 text-amber-800 p-2.5 rounded-xl rounded-tr-none shadow-sm max-w-[80%] text-xs font-medium flex items-center gap-2">
              <span className="bg-amber-500 text-white px-1.5 py-0.5 rounded text-[9px] uppercase tracking-wider font-bold">Bot</span>
              Automated response sent via Missed Call Text-Back
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Avatar className="h-8 w-8 shrink-0 mt-1">
              <AvatarImage src="https://i.pravatar.cc/150?img=5" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
            <div className="bg-white border border-slate-200 text-slate-700 p-3.5 rounded-2xl rounded-tl-none shadow-sm max-w-[80%] text-sm">
              Yes, that would be great. When can we schedule the assessment?
            </div>
          </div>
        </div>

        <div className="p-4 bg-white border-t border-slate-200">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all shadow-sm">
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-primary shrink-0"><Plus className="h-5 w-5" /></Button>
            <input 
              type="text" 
              placeholder="Type an SMS message..." 
              className="flex-1 bg-transparent border-none focus:outline-none text-sm text-slate-700 placeholder:text-slate-400 px-2"
            />
            <Button size="sm" className="rounded-lg px-4 gap-2 shadow-sm font-medium shrink-0">
              Send <Send className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SchedulingView() {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dates = Array.from({ length: 35 }, (_, i) => i - 2); // Mock dates
  
  const events = [
    { day: 2, title: "Care Assessment", time: "10:00 AM", client: "Sarah Jenkins", color: "bg-blue-100 text-blue-700 border-blue-200" },
    { day: 2, title: "Caregiver Interview", time: "2:00 PM", client: "Emily Chen", color: "bg-purple-100 text-purple-700 border-purple-200" },
    { day: 4, title: "Initial Visit", time: "9:30 AM", client: "Robert Davis", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { day: 5, title: "Care Assessment", time: "1:00 PM", client: "Michael Wilson", color: "bg-blue-100 text-blue-700 border-blue-200" },
    { day: 8, title: "Follow-up Call", time: "11:00 AM", client: "Amanda Taylor", color: "bg-amber-100 text-amber-700 border-amber-200" },
  ];

  return (
    <div className="h-full flex flex-col p-6 bg-white m-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold text-slate-800">October 2026</h2>
          <div className="flex gap-1">
            <Button variant="outline" size="icon" className="h-8 w-8"><ChevronLeft className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon" className="h-8 w-8"><ChevronLeft className="h-4 w-4 rotate-180" /></Button>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="bg-white text-slate-700 border-slate-200">Month</Button>
          <Button variant="ghost" size="sm" className="text-slate-500">Week</Button>
          <Button variant="ghost" size="sm" className="text-slate-500">Day</Button>
          <Button size="sm" className="gap-2 ml-4">
            <Plus className="h-4 w-4" /> New Appointment
          </Button>
        </div>
      </div>

      <div className="flex-1 border border-slate-200 rounded-lg overflow-hidden flex flex-col">
        <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200">
          {days.map(day => (
            <div key={day} className="py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>
        
        <div className="flex-1 grid grid-cols-7 grid-rows-5">
          {dates.map((date, i) => {
            const isCurrentMonth = date > 0 && date <= 31;
            const dayEvents = events.filter(e => e.day === date);
            
            return (
              <div key={i} className={`border-r border-b border-slate-100 p-2 min-h-[100px] ${!isCurrentMonth ? "bg-slate-50/50" : ""}`}>
                <div className={`text-xs font-medium mb-1 ${!isCurrentMonth ? "text-slate-300" : date === 2 ? "bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center" : "text-slate-600"}`}>
                  {date > 0 ? (date > 31 ? date - 31 : date) : 30 + date}
                </div>
                
                <div className="space-y-1 mt-2">
                  {dayEvents.map((event, j) => (
                    <div key={j} className={`px-2 py-1.5 rounded border text-[10px] leading-tight cursor-pointer hover:opacity-80 transition-opacity ${event.color}`}>
                      <div className="font-semibold">{event.time}</div>
                      <div className="truncate">{event.title}</div>
                      <div className="truncate opacity-80">{event.client}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function OnboardingView() {
  const caregivers = [
    { name: "Emily Chen", status: "Pending Docs", phone: "+1 (555) 123-4567", applied: "Oct 12", docs: { app: "verified", bg: "verified", tb: "missing", cpr: "verified" } },
    { name: "Robert Davis", status: "Ready to Assign", phone: "+1 (555) 987-6543", applied: "Oct 10", docs: { app: "verified", bg: "verified", tb: "verified", cpr: "verified" } },
    { name: "Amanda Taylor", status: "Interviewing", phone: "+1 (555) 456-7890", applied: "Oct 14", docs: { app: "verified", bg: "pending", tb: "missing", cpr: "missing" } },
    { name: "Michael Wilson", status: "Pending Docs", phone: "+1 (555) 234-5678", applied: "Oct 11", docs: { app: "verified", bg: "verified", tb: "verified", cpr: "pending" } },
    { name: "Sarah Jenkins", status: "New Applicant", phone: "+1 (555) 345-6789", applied: "Oct 15", docs: { app: "verified", bg: "missing", tb: "missing", cpr: "missing" } },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Ready to Assign": return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200">Ready</Badge>;
      case "Pending Docs": return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200">Pending Docs</Badge>;
      case "Interviewing": return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200">Interviewing</Badge>;
      default: return <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-100 border-slate-200">New</Badge>;
    }
  };

  const getDocIcon = (state: string) => {
    switch (state) {
      case "verified": return <div className="flex items-center gap-1 text-emerald-600 text-xs font-medium"><CheckCircle2 className="h-3.5 w-3.5" /> Verified</div>;
      case "pending": return <div className="flex items-center gap-1 text-amber-600 text-xs font-medium"><Clock className="h-3.5 w-3.5" /> Pending</div>;
      case "missing": return <div className="flex items-center gap-1 text-red-500 text-xs font-medium"><AlertCircle className="h-3.5 w-3.5" /> Missing</div>;
      default: return null;
    }
  };

  return (
    <div className="h-full flex flex-col p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Applicants" value="24" trend="+4 this week" />
        <StatCard title="Pending Review" value="5" trend="Action required" />
        <StatCard title="Missing Documents" value="12" trend="Automated reminders sent" />
        <StatCard title="Ready to Assign" value="7" trend="Fully compliant" />
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-semibold text-slate-800">Caregiver Compliance & Onboarding</h3>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="bg-white"><Search className="h-4 w-4 mr-2" /> Filter</Button>
            <Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> Add Caregiver</Button>
          </div>
        </div>
        
        <div className="overflow-auto flex-1">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200 sticky top-0">
              <tr>
                <th className="px-6 py-3 font-medium">Caregiver</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Application</th>
                <th className="px-6 py-3 font-medium">Background / Live Scan</th>
                <th className="px-6 py-3 font-medium">TB Test</th>
                <th className="px-6 py-3 font-medium">CPR / First Aid</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {caregivers.map((cg, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={`https://i.pravatar.cc/150?img=${i + 20}`} />
                        <AvatarFallback>{cg.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-slate-800">{cg.name}</div>
                        <div className="text-xs text-slate-500">Applied {cg.applied}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(cg.status)}</td>
                  <td className="px-6 py-4">{getDocIcon(cg.docs.app)}</td>
                  <td className="px-6 py-4">{getDocIcon(cg.docs.bg)}</td>
                  <td className="px-6 py-4">{getDocIcon(cg.docs.tb)}</td>
                  <td className="px-6 py-4">{getDocIcon(cg.docs.cpr)}</td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-blue-50">Review</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ClientIntakeView() {
  const intakes = [
    { name: "Sarah Jenkins", form: "Comprehensive Care Assessment", status: "Completed", date: "Today, 10:30 AM", type: "Dementia Care" },
    { name: "Robert Davis", form: "Initial Intake & Liability", status: "Pending", date: "Yesterday", type: "Post-Op" },
    { name: "Emily Chen", form: "Comprehensive Care Assessment", status: "Completed", date: "Oct 12", type: "Companionship" },
    { name: "Michael Wilson", form: "Initial Intake & Liability", status: "Viewed", date: "Oct 11", type: "24/7 Care" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed": return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-emerald-200">Completed</Badge>;
      case "Pending": return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-amber-200">Pending</Badge>;
      case "Viewed": return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-blue-200">Viewed</Badge>;
      default: return <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-100 border-slate-200">{status}</Badge>;
    }
  };

  return (
    <div className="h-full flex flex-col p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Forms Sent (30d)" value="48" trend="+12% vs last month" />
        <StatCard title="Completion Rate" value="85%" trend="Average time: 2.4 hrs" />
        <StatCard title="Pending Review" value="3" trend="Requires attention" />
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-semibold text-slate-800">Recent Intake Submissions</h3>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="bg-white"><Search className="h-4 w-4 mr-2" /> Filter</Button>
            <Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> Send Intake Form</Button>
          </div>
        </div>
        
        <div className="overflow-auto flex-1">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200 sticky top-0">
              <tr>
                <th className="px-6 py-3 font-medium">Client</th>
                <th className="px-6 py-3 font-medium">Care Type</th>
                <th className="px-6 py-3 font-medium">Form Package</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Last Updated</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {intakes.map((intake, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-800">{intake.name}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{intake.type}</td>
                  <td className="px-6 py-4 text-slate-600">{intake.form}</td>
                  <td className="px-6 py-4">{getStatusBadge(intake.status)}</td>
                  <td className="px-6 py-4 text-slate-500">{intake.date}</td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-blue-50">View Details</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ChatBuilderView() {
  const [botName, setBotName] = useState("RennX Assistant");
  const [greeting, setGreeting] = useState("Hi there! How can we help you today?");
  const [themeColor, setThemeColor] = useState("bg-primary");

  return (
    <div className="h-full flex flex-col p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">AI Chatbot Builder</h2>
          <p className="text-sm text-slate-500">Customize your website's automated chat assistant.</p>
        </div>
        <Button className="gap-2"><CheckCircle2 className="h-4 w-4" /> Save & Publish</Button>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Configuration Panel */}
        <div className="w-1/2 bg-white border border-slate-200 rounded-xl shadow-sm p-6 overflow-y-auto space-y-8">
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-800 border-b border-slate-100 pb-2">Appearance</h3>
            
            <div className="space-y-2">
              <Label>Bot Name</Label>
              <Input value={botName} onChange={(e) => setBotName(e.target.value)} />
            </div>
            
            <div className="space-y-2">
              <Label>Theme Color</Label>
              <div className="flex gap-3">
                {["bg-primary", "bg-blue-500", "bg-emerald-600", "bg-amber-500", "bg-purple-600", "bg-slate-800"].map(color => (
                  <button 
                    key={color}
                    onClick={() => setThemeColor(color)}
                    className={`w-8 h-8 rounded-full ${color} ${themeColor === color ? 'ring-2 ring-offset-2 ring-primary' : 'border border-slate-200'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-slate-800 border-b border-slate-100 pb-2">Messaging</h3>
            
            <div className="space-y-2">
              <Label>Greeting Message</Label>
              <Textarea 
                value={greeting} 
                onChange={(e) => setGreeting(e.target.value)}
                rows={3}
                className="resize-none"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-slate-800 border-b border-slate-100 pb-2">AI Settings</h3>
            
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-semibold">Enable AI Responses</Label>
                <p className="text-xs text-slate-500">Let AI handle initial inquiries</p>
              </div>
              <Switch checked={true} />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-sm font-semibold">Human Handoff</Label>
                <p className="text-xs text-slate-500">Transfer to staff during business hours</p>
              </div>
              <Switch checked={true} />
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="w-1/2 bg-slate-100 border border-slate-200 rounded-xl shadow-inner p-6 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-50 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          {/* Mock Website / Widget Container */}
          <div className="w-[350px] h-[500px] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden relative z-10 border border-slate-200">
            {/* Chat Header */}
            <div className={`${themeColor} p-4 text-white flex items-center gap-3 shrink-0 transition-colors`}>
              <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm">{botName}</h4>
                <p className="text-xs text-white/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Online
                </p>
              </div>
            </div>
            
            {/* Chat Body */}
            <div className="flex-1 p-4 space-y-4 bg-slate-50 overflow-y-auto">
              <div className="flex gap-2">
                <div className={`h-6 w-6 rounded-full ${themeColor} flex items-center justify-center shrink-0 mt-1 transition-colors`}>
                  <Bot className="h-3 w-3 text-white" />
                </div>
                <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none text-sm text-slate-700 shadow-sm">
                  {greeting}
                </div>
              </div>
              <div className="flex gap-2 flex-row-reverse">
                <div className="bg-slate-200 p-3 rounded-2xl rounded-tr-none text-sm text-slate-800 shadow-sm">
                  I'm looking for care for my mother.
                </div>
              </div>
              <div className="flex gap-2">
                <div className={`h-6 w-6 rounded-full ${themeColor} flex items-center justify-center shrink-0 mt-1 transition-colors`}>
                  <Bot className="h-3 w-3 text-white" />
                </div>
                <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none text-sm text-slate-700 shadow-sm">
                  I can help with that! We offer various care options. Would you like to schedule a free assessment?
                </div>
              </div>
            </div>
            
            {/* Chat Input */}
            <div className="p-3 bg-white border-t border-slate-100 flex gap-2 items-center">
              <Input placeholder="Type your message..." className="h-9 text-sm bg-slate-50 border-slate-200" readOnly />
              <Button size="icon" className={`h-9 w-9 shrink-0 ${themeColor} hover:opacity-90 transition-colors`}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
