"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Calendar, Heart, Book, Zap, BarChart3, ChevronRight, LayoutDashboard } from "lucide-react"

export default function Home() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    setIsAuthenticated(!!token)
  }, [])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
        <div className="max-w-md w-full animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="text-center mb-10">
            <div className="inline-block p-3 rounded-2xl bg-white shadow-sm mb-4">
               <Zap className="w-10 h-10 text-indigo-600" />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Kanyanya SDA</h1>
            <p className="text-slate-500 mt-2 font-medium">Evangelism & Discipleship Portal</p>
          </div>

          <Card className="border-none shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-[2rem] overflow-hidden">
            <CardContent className="p-8 space-y-4">
              <Button 
                className="w-full h-14 rounded-2xl text-lg font-bold bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200 shadow-lg transition-all" 
                onClick={() => router.push("/auth/login")}
              >
                Sign In to System
              </Button>
              <Button
                variant="ghost"
                className="w-full h-14 rounded-2xl text-slate-600 hover:bg-slate-50 font-semibold"
                onClick={() => router.push("/auth/register")}
              >
                Create New Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-bold mb-6">
          <LayoutDashboard className="w-4 h-4" />
          CHURCH MANAGEMENT v2.0
        </div>
        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
          Kanyanya <span className="text-gradient">SDA Church</span>
        </h1>
        <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Streamline your evangelism efforts, track spiritual journeys, and empower your cell groups with our integrated platform.
        </p>
      </div>

      {/* Main Grid */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: "Dashboard", desc: "Real-time growth analytics", icon: BarChart3, href: "/dashboard" },
          { title: "Cell Groups", desc: "Manage local small groups", icon: Users, href: "/cells" },
          { title: "Meetings", desc: "Church & council schedules", icon: Calendar, href: "/meetings" },
          { title: "Follow-ups", desc: "Pastoral care & visits", icon: Heart, href: "/followups" },
          { title: "Baptisms", desc: "Candidate tracking", icon: Zap, href: "/baptisms" },
          { title: "Bible School", desc: "Discipleship modules", icon: Book, href: "/training" },
        ].map((item, idx) => (
          <Link href={item.href} key={idx} className="group">
            <div className="premium-card p-8 rounded-[2rem] h-full flex flex-col">
              <div className="icon-glow mb-6">
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-500 mb-6 flex-grow">
                {item.desc}
              </p>
              <div className="flex items-center text-indigo-600 font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                Open Section <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}