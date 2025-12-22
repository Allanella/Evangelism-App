"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Users,
  Calendar,
  Heart,
  Book,
  Zap,
  BarChart3,
  ChevronRight,
  LayoutDashboard
} from "lucide-react"

export default function Home() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    setIsAuthenticated(!!token)
  }, [])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-indigo-50 via-white to-slate-100">
        <div className="max-w-md w-full animate-in fade-in slide-in-from-bottom-6 duration-700">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 text-white shadow-lg mb-4">
              <Zap className="w-8 h-8" />
            </div>
            <h1 className="text-4xl font-black tracking-tight">Kanyanya SDA</h1>
            <p className="text-slate-500 mt-2 font-medium">
              Evangelism & Discipleship Portal
            </p>
          </div>

          <Card className="border-none rounded-[2rem] shadow-xl">
            <CardContent className="p-8 space-y-4">
              <Button
                className="w-full h-14 rounded-2xl text-lg font-bold bg-indigo-600 hover:bg-indigo-700 transition-all"
                onClick={() => router.push("/auth/login")}
              >
                Sign In
              </Button>

              <Button
                variant="ghost"
                className="w-full h-14 rounded-2xl text-slate-600 hover:bg-slate-100 font-semibold"
                onClick={() => router.push("/auth/register")}
              >
                Create Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-24 bg-gradient-to-b from-slate-50 to-white">
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-14 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold mb-6">
          <LayoutDashboard className="w-4 h-4" />
          Church Management System
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
          Kanyanya <span className="text-gradient">SDA Church</span>
        </h1>

        <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Manage evangelism, cell groups, discipleship, and spiritual growth
          using one unified platform.
        </p>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: "Dashboard", desc: "Growth analytics & insights", icon: BarChart3, href: "/dashboard" },
          { title: "Cell Groups", desc: "Manage local fellowships", icon: Users, href: "/cells" },
          { title: "Meetings", desc: "Schedules & planning", icon: Calendar, href: "/meetings" },
          { title: "Follow-ups", desc: "Care & visitation tracking", icon: Heart, href: "/followups" },
          { title: "Baptisms", desc: "Candidate monitoring", icon: Zap, href: "/baptisms" },
          { title: "Bible School", desc: "Training & discipleship", icon: Book, href: "/training" },
        ].map((item, idx) => (
          <Link href={item.href} key={idx} className="group">
            <div className="premium-card p-8 rounded-[2rem] h-full flex flex-col">
              <div className="icon-glow mb-6">
                <item.icon className="w-6 h-6" />
              </div>

              <h3 className="text-2xl font-bold mb-2 group-hover:text-indigo-600 transition-colors">
                {item.title}
              </h3>

              <p className="text-slate-500 mb-6 flex-grow">
                {item.desc}
              </p>

              <div className="flex items-center text-indigo-600 font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                Open <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
