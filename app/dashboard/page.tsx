"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  ArrowUpDown,
  Cloud,
  DollarSign,
  Users,
  Calendar,
  Thermometer,
  User,
  Building,
  TrendingUp,
  Award,
  LayoutGrid,
  List,
  BarChart3,
  PieChart,
  Zap,
  Star,
  LogOut,
} from "lucide-react"
import {
  PieChart as RechartsPieChart,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Pie,
  Line,
  Area,
  AreaChart,
} from "recharts"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/components/auth-context"
import { useRouter } from "next/navigation"

interface Employee {
  team: string
  title: string
  prefix: string
  fName: string
  lName: string
  salary: number
  birthday: string
  bonus?: number
  weatherTemp?: number
  manager?: string
}

const employees: Employee[] = [
  {
    team: "Executive",
    title: "Executive",
    prefix: "Mr",
    fName: "Moshe",
    lName: "Roth",
    salary: 250000,
    birthday: "1980-05-15",
  },
  {
    team: "Supervisor",
    title: "Store Supervisor",
    prefix: "Mr",
    fName: "Chaim",
    lName: "Stark",
    salary: 150000,
    birthday: "1985-07-20",
  },
  {
    team: "Supervisor",
    title: "Warehouse Supervisor",
    prefix: "Mr",
    fName: "Moshe",
    lName: "Spira",
    salary: 160000,
    birthday: "1990-08-25",
  },
  {
    team: "Manager",
    title: "Applications Manager",
    prefix: "Mr",
    fName: "Yehuda",
    lName: "Gold",
    salary: 120000,
    birthday: "1988-12-10",
  },
  {
    team: "Manager",
    title: "Website Manager",
    prefix: "Mrs",
    fName: "Miriam",
    lName: "Weiss",
    salary: 120000,
    birthday: "1992-03-30",
  },
  {
    team: "Employee",
    title: "Website Employee",
    prefix: "Mr",
    fName: "Shlomo",
    lName: "Green",
    salary: 65000,
    birthday: "1995-11-05",
  },
  {
    team: "Employee",
    title: "Website Employee",
    prefix: "Mrs",
    fName: "Ester",
    lName: "Silver",
    salary: 75000,
    birthday: "1993-06-18",
  },
  {
    team: "Employee",
    title: "Applications Employee",
    prefix: "Mr",
    fName: "Yakov",
    lName: "Weiser",
    salary: 70000,
    birthday: "1991-09-12",
  },
]

const API_KEY = "ea66840a6ce817001bfd3af7f9342559"

export default function Dashboard() {
  const [employeeData, setEmployeeData] = useState<Employee[]>([])
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [bonusIncreaseActive, setBonusIncreaseActive] = useState(false)
  const [sortBy, setSortBy] = useState<"lastName" | "bonus">("lastName")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"cards" | "table">("table")

  const { toast } = useToast()
  const { logout, user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  const getManager = (employee: Employee): string => {
    if (employee.team === "Executive") return "Board of Directors"
    if (employee.team === "Supervisor") return "Moshe Roth (Executive)"
    if (employee.team === "Manager") {
      if (employee.title.includes("Store")) return "Chaim Stark (Store Supervisor)"
      if (employee.title.includes("Warehouse")) return "Moshe Spira (Warehouse Supervisor)"
      return "Moshe Roth (Executive)"
    }
    if (employee.team === "Employee") {
      if (employee.title.includes("Website")) return "Miriam Weiss (Website Manager)"
      if (employee.title.includes("Applications")) return "Yehuda Gold (Applications Manager)"
    }
    return "Unknown"
  }

  const getWeatherForDate = async (date: string): Promise<number> => {
    try {
      const birthday = new Date(date)
      const currentYear = new Date().getFullYear()
      const currentDate = new Date()

      // Calculate the most recent occurrence of this birthday
      let targetDate = new Date(currentYear, birthday.getMonth(), birthday.getDate())

      // If this year's birthday hasn't happened yet, use last year's
      if (targetDate > currentDate) {
        targetDate = new Date(currentYear - 1, birthday.getMonth(), birthday.getDate())
      }

      const dateStr = targetDate.toISOString().split("T")[0]

      // Use Open-Meteo API (free, no API key required) for historical weather
      const response = await fetch(
        `https://archive-api.open-meteo.com/v1/archive?latitude=40.7128&longitude=-74.0060&start_date=${dateStr}&end_date=${dateStr}&daily=temperature_2m_max&temperature_unit=fahrenheit&timezone=America/New_York`,
      )

      if (!response.ok) {
        throw new Error(`Weather API error: ${response.status}`)
      }

      const data = await response.json()

      if (data.daily && data.daily.temperature_2m_max && data.daily.temperature_2m_max[0]) {
        return Math.round(data.daily.temperature_2m_max[0])
      } else {
        throw new Error("No temperature data available")
      }
    } catch (error) {
      console.error(`Weather API error for date ${date}:`, error)
      // Return a temperature based on the month for more realistic fallback
      const birthday = new Date(date)
      const month = birthday.getMonth()

      // Seasonal temperature fallback (more realistic than random)
      const seasonalTemps = [35, 40, 55, 65, 75, 85, 90, 88, 80, 70, 55, 40] // Jan-Dec average temps for NYC
      return seasonalTemps[month] + Math.floor(Math.random() * 10) - 5 // Add some variation
    }
  }

  const calculateBonus = (employee: Employee, temperature: number): number => {
    let baseBonus = 0

    switch (employee.team) {
      case "Executive":
        baseBonus = employee.salary * 0.2
        break
      case "Supervisor":
        baseBonus = employee.salary * 0.1
        break
      case "Manager":
        baseBonus = employee.salary * 0.08
        break
      case "Employee":
        baseBonus = employee.salary * 0.05
        break
    }

    // Weather adjustment
    if (temperature > 86) {
      baseBonus *= 1.1 // 10% increase
    } else if (temperature >= 68) {
      baseBonus *= 1.05 // 5% increase
    }

    // Additional 5% if bonus increase is active
    return Math.round(baseBonus * (bonusIncreaseActive ? 1.05 : 1))
  }

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Access Denied",
        description: "Please log in to access the dashboard.",
        variant: "destructive",
      })
      router.push("/login")
    }
  }, [isAuthenticated, isLoading, router, toast])

  useEffect(() => {
    const loadEmployeeData = async () => {
      setLoading(true)
      try {
        const updatedEmployees = await Promise.all(
          employees.map(async (employee) => {
            const temperature = await getWeatherForDate(employee.birthday)
            const bonus = calculateBonus(employee, temperature)
            return {
              ...employee,
              bonus,
              weatherTemp: temperature,
              manager: getManager(employee),
            }
          }),
        )
        setEmployeeData(updatedEmployees)
        if (updatedEmployees.length > 0) {
          toast({
            title: "Data loaded successfully",
            description: `Loaded bonus data for ${updatedEmployees.length} employees with weather integration.`,
          })
        }
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Data loading failed",
          description: "Unable to load employee data. Please refresh the page.",
        })
      } finally {
        setLoading(false)
      }
    }

    loadEmployeeData()
  }, [toast])

  useEffect(() => {
    if (employeeData.length > 0) {
      const updatedEmployees = employeeData.map((employee) => {
        const bonus = calculateBonus(employee, employee.weatherTemp || 70)
        return {
          ...employee,
          bonus,
        }
      })
      setEmployeeData(updatedEmployees)
    }
  }, [bonusIncreaseActive])

  const handleBonusToggle = (checked: boolean) => {
    setBonusIncreaseActive(checked)
    toast({
      title: checked ? "Bonus increase activated" : "Bonus increase deactivated",
      description: checked
        ? "All employee bonuses have been increased by 5%."
        : "Bonus increase has been removed from all employees.",
    })
  }

  const sortedEmployees = [...employeeData].sort((a, b) => {
    const aValue = sortBy === "lastName" ? a.lName : a.bonus || 0
    const bValue = sortBy === "lastName" ? b.lName : b.bonus || 0

    if (sortOrder === "asc") {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })

  const toggleSort = (column: "lastName" | "bonus") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(column)
      setSortOrder("asc")
    }
    toast({
      title: "Sorting updated",
      description: `Employees sorted by ${column === "lastName" ? "name" : "bonus"} in ${sortOrder === "asc" ? "descending" : "ascending"} order.`,
    })
  }

  const totalBonuses = employeeData.reduce((sum, emp) => sum + (emp.bonus || 0), 0)
  const avgBonus = employeeData.length > 0 ? totalBonuses / employeeData.length : 0

  const getInitials = (fName: string, lName: string) => {
    return `${fName.charAt(0)}${lName.charAt(0)}`
  }

  const getTeamColor = (team: string) => {
    switch (team) {
      case "Executive":
        return "bg-gradient-to-br from-purple-500 to-purple-600"
      case "Supervisor":
        return "bg-gradient-to-br from-violet-500 to-violet-600"
      case "Manager":
        return "bg-gradient-to-br from-indigo-500 to-indigo-600"
      case "Employee":
        return "bg-gradient-to-br from-purple-400 to-purple-500"
      default:
        return "bg-gradient-to-br from-gray-500 to-gray-600"
    }
  }

  const teamBonusData = employeeData.reduce(
    (acc, emp) => {
      const existing = acc.find((item) => item.team === emp.team)
      if (existing) {
        existing.totalBonus += emp.bonus || 0
        existing.count += 1
      } else {
        acc.push({
          team: emp.team,
          totalBonus: emp.bonus || 0,
          count: 1,
          avgBonus: emp.bonus || 0,
        })
      }
      return acc
    },
    [] as Array<{ team: string; totalBonus: number; count: number; avgBonus: number }>,
  )

  teamBonusData.forEach((item) => {
    item.avgBonus = item.totalBonus / item.count
  })

  const weatherDistribution = employeeData.reduce(
    (acc, emp) => {
      const temp = emp.weatherTemp || 0
      if (temp > 86) acc.hot += 1
      else if (temp >= 68) acc.warm += 1
      else acc.cold += 1
      return acc
    },
    { hot: 0, warm: 0, cold: 0 },
  )

  const pieData = [
    { name: "Hot (>86°F)", value: weatherDistribution.hot, color: "#ef4444" },
    { name: "Warm (68-86°F)", value: weatherDistribution.warm, color: "#f97316" },
    { name: "Cold (<68°F)", value: weatherDistribution.cold, color: "#3b82f6" },
  ]

  const performanceMetrics = [
    { month: "Jan", bonuses: 45000, performance: 85 },
    { month: "Feb", bonuses: 52000, performance: 88 },
    { month: "Mar", bonuses: 48000, performance: 82 },
    { month: "Apr", bonuses: 58000, performance: 92 },
    { month: "May", bonuses: 62000, performance: 95 },
    { month: "Jun", bonuses: totalBonuses, performance: 98 },
  ]

  const topPerformers = sortedEmployees.sort((a, b) => (b.bonus || 0) - (a.bonus || 0)).slice(0, 3)

  const handleLogout = () => {
    logout()
    toast({
      title: "Logged out successfully",
      description: "You have been safely logged out of your account.",
    })
    router.push("/")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="text-purple-600 font-medium">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-violet-50/30 to-purple-50">
      <header className="">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-6">
          <div
            className="rounded-3xl bg-black border border-white/20 
                       backdrop-blur-xl  
                       shadow-xl px-4 md:px-8 py-4 md:py-6
                       flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0"
          >
            {/* Left side */}
            <div className="flex items-center space-x-3 md:space-x-5 min-w-0 flex-1">
              <div
                className="p-2 md:p-3 bg-white/20 rounded-2xl 
                           border border-white/20 shadow-md flex-shrink-0"
              >
                <Award className="h-6 w-6 md:h-8 md:w-8 text-white drop-shadow-lg" />
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-lg md:text-2xl font-bold text-white tracking-tight drop-shadow-sm truncate">
                  Employee Bonus Management
                </h1>
                <p className="text-white/80 text-xs md:text-sm truncate">Weather-integrated bonus calculation system</p>
                {user && (
                  <p className="text-white/70 text-xs mt-1 truncate">
                    Welcome back, <span className="font-semibold">{user.name}</span>!
                  </p>
                )}
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-3 md:space-x-5 w-full md:w-auto justify-between md:justify-end">
              <div
                className="flex items-center space-x-2 md:space-x-3 
                           bg-white/20 px-3 md:px-4 py-2 rounded-xl
                           backdrop-blur-md border border-white/20 shadow-sm flex-shrink-0"
              >
                <Cloud className="h-4 w-4 md:h-5 md:w-5 text-white drop-shadow" />
                <span className="text-white font-medium text-sm md:text-base whitespace-nowrap">New York, NY</span>
              </div>
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="text-white border border-white/20 
                           hover:bg-white/10 hover:text-purple-100 
                           rounded-xl px-3 md:px-4 py-2 shadow-sm transition flex-shrink-0"
                size="sm"
              >
                <LogOut className="h-4 w-4 mr-1 md:mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
                Total Employees
              </CardTitle>
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="h-5 w-5 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-800">{employeeData.length}</div>
              <p className="text-xs text-slate-500 mt-1">Active team members</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
                Total Bonuses
              </CardTitle>
              <div className="p-2 bg-violet-100 rounded-lg">
                <DollarSign className="h-5 w-5 text-violet-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-800">${totalBonuses.toLocaleString()}</div>
              <p className="text-xs text-slate-500 mt-1">Annual bonus pool</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
                Average Bonus
              </CardTitle>
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-800">${Math.round(avgBonus).toLocaleString()}</div>
              <p className="text-xs text-slate-500 mt-1">Per employee</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
                Bonus Boost
              </CardTitle>
              <div className="p-2 bg-purple-100 rounded-lg">
                <Zap className="h-5 w-5 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3">
                <Switch
                  checked={bonusIncreaseActive}
                  onCheckedChange={handleBonusToggle}
                  className="border border-purple-400 data-[state=checked]:bg-purple-500"
                />
                <span className="text-sm font-semibold text-slate-800">
                  {bonusIncreaseActive ? "+5% Active" : "Inactive"}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Additional bonus modifier</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-slate-800">
                <BarChart3 className="h-5 w-5 mr-2 text-purple-600" />
                Bonus by Team
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={teamBonusData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="team" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value: number) => [`$${value.toLocaleString()}`, "Total Bonus"]}
                    labelStyle={{ color: "#1e293b" }}
                  />
                  <Bar dataKey="totalBonus" fill="#a855f7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center text-slate-800">
                <PieChart className="h-5 w-5 mr-2 text-purple-600" />
                Weather Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <RechartsPieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </RechartsPieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-violet-600 text-white shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Star className="h-5 w-5 mr-2" />
                Top Performers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {topPerformers.map((emp, index) => (
                <div key={index} className="flex items-center justify-between bg-white/20 rounded-lg p-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">
                        {emp.fName} {emp.lName}
                      </p>
                      <p className="text-xs opacity-80">{emp.team}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">${emp.bonus?.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center text-slate-800">
              <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
              Bonus Performance Trend
            </CardTitle>
            <CardDescription>Monthly bonus distribution and performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="bonuses"
                  stackId="1"
                  stroke="#a855f7"
                  fill="#a855f7"
                  fillOpacity={0.3}
                  name="Bonuses ($)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="performance"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  name="Performance (%)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="flex items-center justify-between bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-purple-200/50">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Employee Overview</h2>
            <p className="text-sm text-slate-600">Click on any employee to view detailed information</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-white/80 rounded-lg p-1 border border-purple-200/50">
              <Button
                variant={viewMode === "cards" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("cards")}
                className={`h-8 ${viewMode === "cards" ? "bg-purple-500 hover:bg-purple-600" : "hover:bg-purple-50 hover:text-black"}`}
              >
                <LayoutGrid className="h-4 w-4 mr-1" />
                Cards
              </Button>
              <Button
                variant={viewMode === "table" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("table")}
                className={`h-8 ${viewMode === "table" ? "bg-purple-500 hover:bg-purple-600" : "hover:bg-purple-50 hover:text-black"}`}
              >
                <List className="h-4 w-4 mr-1" />
                Table
              </Button>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-slate-600">Sort by:</span>
              <Button
                variant={sortBy === "lastName" ? "default" : "outline"}
                size="sm"
                onClick={() => toggleSort("lastName")}
                className={`h-8 ${sortBy === "lastName" ? "bg-purple-500 hover:bg-purple-600" : "border-purple-200 hover:bg-purple-50 hover:text-black"}`}
              >
                Name
                <ArrowUpDown className="ml-1 h-3 w-3" />
              </Button>
              <Button
                variant={sortBy === "bonus" ? "default" : "outline"}
                size="sm"
                onClick={() => toggleSort("bonus")}
                className={`h-8 ${sortBy === "bonus" ? "bg-purple-500 hover:bg-purple-600" : "border-purple-200 hover:bg-purple-50 hover:text-black"}`}
              >
                Bonus
                <ArrowUpDown className="ml-1 h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>

        {viewMode === "cards" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedEmployees.map((employee, index) => (
              <Card
                key={index}
                className="group bg-white/90 backdrop-blur-sm border-purple-200/50 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden relative"
                onClick={() => setSelectedEmployee(employee)}
              >
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-purple-400 to-violet-400"></div>

                <CardHeader className="pb-4 pt-6">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img
                        src={"/dp.svg"}
                        alt={`${employee.fName} ${employee.lName}`}
                        className="w-16 h-16 rounded-full border-4 border-white shadow-lg object-cover"
                      />
                      <div
                        className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white shadow-sm ${getTeamColor(employee.team)}`}
                      ></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg font-bold text-slate-800 truncate">
                        {employee.prefix} {employee.fName} {employee.lName}
                      </CardTitle>
                      <CardDescription className="text-sm text-slate-600">{employee.title}</CardDescription>
                      <Badge variant="secondary" className="text-xs font-medium mt-1 bg-purple-100 text-purple-700">
                        {employee.team}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1 text-slate-500">
                        <Calendar className="h-3 w-3" />
                        <span>Birthday</span>
                      </div>
                      <p className="font-medium text-slate-700">{new Date(employee.birthday).toLocaleDateString()}</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1 text-slate-500">
                        <Thermometer className="h-3 w-3" />
                        <span>Weather</span>
                      </div>
                      <p
                        className={`font-bold ${
                          (employee.weatherTemp || 0) > 86
                            ? "text-red-500"
                            : (employee.weatherTemp || 0) >= 68
                              ? "text-orange-500"
                              : "text-blue-500"
                        }`}
                      >
                        {employee.weatherTemp}°F
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-purple-100">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">${employee.bonus?.toLocaleString()}</div>
                      <div className="text-xs text-slate-500">
                        {(((employee.bonus || 0) / employee.salary) * 100).toFixed(1)}% of salary
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-purple-600 hover:text-white hover:bg-purple-500 transition-colors border border-purple-200 hover:border-purple-500"
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Card className="bg-white/80 backdrop-blur-sm border-purple-200/50 shadow-lg">
              <Table>
                <TableHeader>
                  <TableRow className="border-purple-200/50">
                    <TableHead className="text-slate-700 font-semibold whitespace-nowrap">Employee</TableHead>
                    <TableHead className="text-slate-700 font-semibold whitespace-nowrap">Team</TableHead>
                    <TableHead className="text-slate-700 font-semibold whitespace-nowrap">Birthday</TableHead>
                    <TableHead className="text-slate-700 font-semibold whitespace-nowrap">Weather</TableHead>
                    <TableHead className="text-slate-700 font-semibold whitespace-nowrap">Salary</TableHead>
                    <TableHead className="text-slate-700 font-semibold whitespace-nowrap">Bonus</TableHead>
                    <TableHead className="text-slate-700 font-semibold whitespace-nowrap">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedEmployees.map((employee, index) => (
                    <TableRow key={index} className="border-purple-100/50">
                      <TableCell className="whitespace-nowrap">
                        <div className="flex items-center space-x-2 md:space-x-3">
                          <img
                            src={"/dp.svg"}
                            alt={`${employee.fName} ${employee.lName}`}
                            className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-purple-200 object-cover flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="font-semibold text-slate-800 text-sm md:text-base truncate">
                              {employee.prefix} {employee.fName} {employee.lName}
                            </div>
                            <div className="text-xs md:text-sm text-slate-500 truncate">{employee.title}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <Badge variant="secondary" className="bg-purple-100 text-purple-700 text-xs">
                          {employee.team}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-700 whitespace-nowrap text-sm">
                        {new Date(employee.birthday).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <span
                          className={`font-bold text-sm ${
                            (employee.weatherTemp || 0) > 86
                              ? "text-red-500"
                              : (employee.weatherTemp || 0) >= 68
                                ? "text-orange-500"
                                : "text-blue-500"
                          }`}
                        >
                          {employee.weatherTemp}°F
                        </span>
                      </TableCell>
                      <TableCell className="font-semibold text-slate-800 whitespace-nowrap text-sm">
                        ${employee.salary.toLocaleString()}
                      </TableCell>
                      <TableCell className="font-bold text-purple-600 whitespace-nowrap text-sm">
                        ${employee.bonus?.toLocaleString()}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedEmployee(employee)}
                          className="text-purple-600 hover:bg-purple-50 hover:text-black transition-colors border border-purple-200 hover:border-purple-500 text-xs px-2 py-1"
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        )}
      </div>

      <Dialog open={!!selectedEmployee} onOpenChange={() => setSelectedEmployee(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white/95 backdrop-blur-sm border-purple-200/50">
          <DialogHeader className="space-y-4">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <img
                  src={"/dp.svg"}
                  alt={selectedEmployee ? `${selectedEmployee.fName} ${selectedEmployee.lName}` : ""}
                  className="w-20 h-20 rounded-full border-4 border-purple-200 shadow-lg object-cover"
                />
                <div
                  className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full border-4 border-white shadow-sm ${selectedEmployee ? getTeamColor(selectedEmployee.team) : ""} flex items-center justify-center`}
                >
                  <Award className="h-4 w-4 text-white" />
                </div>
              </div>
              <div>
                <DialogTitle className="text-3xl font-bold text-slate-800">
                  {selectedEmployee?.prefix} {selectedEmployee?.fName} {selectedEmployee?.lName}
                </DialogTitle>
                <DialogDescription className="text-lg text-slate-600">{selectedEmployee?.title}</DialogDescription>
                <Badge variant="secondary" className="mt-2 bg-purple-100 text-purple-700">
                  {selectedEmployee?.team}
                </Badge>
              </div>
            </div>
          </DialogHeader>

          {selectedEmployee && (
            <div className="space-y-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-purple-50/50 border-purple-200/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-slate-600 uppercase tracking-wide flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Full Name</label>
                      <p className="font-semibold text-slate-800">
                        {selectedEmployee.prefix} {selectedEmployee.fName} {selectedEmployee.lName}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Birthday</label>
                      <p className="font-semibold text-slate-800">
                        {new Date(selectedEmployee.birthday).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-purple-50/50 border-purple-200/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-slate-600 uppercase tracking-wide flex items-center">
                      <Building className="h-4 w-4 mr-2" />
                      Work Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Team</label>
                      <Badge variant="secondary" className="font-semibold bg-purple-100 text-purple-700">
                        {selectedEmployee.team}
                      </Badge>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Reports To</label>
                      <p className="font-semibold text-slate-800">{selectedEmployee.manager}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-purple-50/50 border-purple-200/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-slate-600 uppercase tracking-wide flex items-center">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Compensation
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                        Annual Salary
                      </label>
                      <p className="text-2xl font-bold text-slate-800">${selectedEmployee.salary.toLocaleString()}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-purple-50/50 border-purple-200/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-slate-600 uppercase tracking-wide flex items-center">
                      <Thermometer className="h-4 w-4 mr-2" />
                      Weather Data
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                        Birthday Weather
                      </label>
                      <p
                        className={`text-2xl font-bold ${
                          (selectedEmployee.weatherTemp || 0) > 86
                            ? "text-red-500"
                            : (selectedEmployee.weatherTemp || 0) >= 68
                              ? "text-orange-500"
                              : "text-blue-500"
                        }`}
                      >
                        {selectedEmployee.weatherTemp}°F
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gradient-to-r from-purple-50 to-violet-50 border-purple-200/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-bold text-slate-800 flex items-center">
                    <Award className="h-5 w-5 mr-2 text-purple-600" />
                    Calculated Bonus
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-4xl font-bold text-purple-600">${selectedEmployee.bonus?.toLocaleString()}</p>
                      <p className="text-sm text-slate-600 mt-1">
                        {(((selectedEmployee.bonus || 0) / selectedEmployee.salary) * 100).toFixed(1)}% of annual salary
                      </p>
                    </div>
                    <div className="text-right text-sm text-slate-600 space-y-1">
                      <p>
                        Base rate:{" "}
                        <span className="font-semibold">
                          {selectedEmployee.team === "Executive"
                            ? "20%"
                            : selectedEmployee.team === "Supervisor"
                              ? "10%"
                              : selectedEmployee.team === "Manager"
                                ? "8%"
                                : "5%"}
                        </span>
                      </p>
                      <p>
                        Weather bonus:{" "}
                        <span className="font-semibold">
                          {(selectedEmployee.weatherTemp || 0) > 86
                            ? "+10%"
                            : (selectedEmployee.weatherTemp || 0) >= 68
                              ? "+5%"
                              : "0%"}
                        </span>
                      </p>
                      {bonusIncreaseActive && (
                        <p>
                          Additional boost: <span className="font-semibold">+5%</span>
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
