"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts"
import {
  Home,
  Activity,
  Users,
  UserCheck,
  Lightbulb,
  BarChart3,
  CheckSquare,
  Calendar,
  Bot,
  Phone,
  TrendingUp,
  ChevronDown,
  Facebook,
  Chrome,
  Search,
  Plus,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react"

const sampleLeads = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    status: "Warm",
    source: "Facebook",
    value: 25000,
    lastContact: "2024-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    status: "WIP",
    source: "Google",
    value: 35000,
    lastContact: "2024-01-14",
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike@example.com",
    status: "Cold",
    source: "Website",
    value: 15000,
    lastContact: "2024-01-13",
  },
  {
    id: 4,
    name: "Sarah Wilson",
    email: "sarah@example.com",
    status: "Warm",
    source: "Referral",
    value: 45000,
    lastContact: "2024-01-12",
  },
  {
    id: 5,
    name: "David Brown",
    email: "david@example.com",
    status: "Junk",
    source: "Facebook",
    value: 0,
    lastContact: "2024-01-11",
  },
]

const leadQualityData = [
  { name: "WIP", value: 55, color: "#fbbf24" },
  { name: "Warm", value: 45, color: "#10b981" },
  { name: "Cold", value: 45, color: "#ef4444" },
  { name: "RNR", value: 50, color: "#6b7280" },
]

const initialBookingsData = [
  { month: "April", bookings: 2, revenue: 30000 },
  { month: "May", bookings: 3, revenue: 45000 },
  { month: "June", bookings: 1, revenue: 15000 },
  { month: "July", bookings: 2, revenue: 30000 },
  { month: "Aug", bookings: 3, revenue: 45000 },
  { month: "Sep", bookings: 2, revenue: 30000 },
]

// Heat map intensity: 0 = none (gray), 1-2 = low (red), 3-5 = high (green)
const heatMapData = [
  { time: "17-19", days: [1, 1, 3, 1, 1, 0] },
  { time: "15-17", days: [1, 1, 1, 3, 1, 0] },
  { time: "13-15", days: [1, 3, 1, 1, 1, 0] },
  { time: "11-13", days: [1, 1, 1, 1, 3, 0] },
  { time: "9-11", days: [1, 1, 1, 1, 1, 0] },
]

const allLeadsData = {
  "Source 1": {
    leads: sampleLeads.slice(0, 3),
    metrics: {
      totalLeads: 400,
      incomingLeads: 100,
      warm: 25,
      wip: 30,
      junk: 20,
      cold: 25,
      siteVisits: 25,
      bookings: 20,
    },
    leadQuality: [
      { name: "WIP", value: 30, color: "#fbbf24" },
      { name: "Warm", value: 25, color: "#10b981" },
      { name: "Cold", value: 25, color: "#ef4444" },
      { name: "RNR", value: 20, color: "#6b7280" },
    ],
    bookingsData: [
      { month: "April", bookings: 2, revenue: 30000 },
      { month: "May", bookings: 3, revenue: 45000 },
      { month: "June", bookings: 1, revenue: 15000 },
      { month: "July", bookings: 2, revenue: 30000 },
      { month: "Aug", bookings: 3, revenue: 45000 },
      { month: "Sep", bookings: 2, revenue: 30000 },
    ],
    budget: { spent: 300000, leads: 800, qualified: 200, cpql: 1500, facebook: 180000, google: 120000 },
  },
  "Source 2": {
    leads: sampleLeads.slice(2, 5),
    metrics: {
      totalLeads: 400,
      incomingLeads: 100,
      warm: 20,
      wip: 25,
      junk: 30,
      cold: 20,
      siteVisits: 20,
      bookings: 25,
    },
    leadQuality: [
      { name: "WIP", value: 25, color: "#fbbf24" },
      { name: "Warm", value: 20, color: "#10b981" },
      { name: "Cold", value: 20, color: "#ef4444" },
      { name: "RNR", value: 30, color: "#6b7280" },
    ],
    bookingsData: [
      { month: "April", bookings: 1, revenue: 15000 },
      { month: "May", bookings: 2, revenue: 30000 },
      { month: "June", bookings: 3, revenue: 45000 },
      { month: "July", bookings: 4, revenue: 60000 },
      { month: "Aug", bookings: 3, revenue: 45000 },
      { month: "Sep", bookings: 2, revenue: 30000 },
    ],
    budget: { spent: 300000, leads: 800, qualified: 200, cpql: 1500, facebook: 170000, google: 130000 },
  },
  "All Sources": {
    leads: sampleLeads,
    metrics: {
      totalLeads: 800,
      incomingLeads: 200,
      warm: 45,
      wip: 55,
      junk: 50,
      cold: 45,
      siteVisits: 45,
      bookings: 45,
    },
    leadQuality: leadQualityData,
    bookingsData: initialBookingsData,
    budget: { spent: 600000, leads: 1600, qualified: 400, cpql: 1500, facebook: 350000, google: 250000 },
  },
}

const timeframeData = {
  "Last 3 months": {
    bookingsData: [
      { month: "July", bookings: 3, revenue: 45000 },
      { month: "Aug", bookings: 5, revenue: 75000 },
      { month: "Sep", bookings: 3, revenue: 45000 },
    ],
  },
  "Last 6 months": {
    bookingsData: initialBookingsData,
  },
  "Last year": {
    bookingsData: [
      { month: "Jan", bookings: 2, revenue: 30000 },
      { month: "Feb", bookings: 3, revenue: 45000 },
      { month: "Mar", bookings: 1, revenue: 15000 },
      { month: "Apr", bookings: 1, revenue: 15000 },
      { month: "May", bookings: 4, revenue: 60000 },
      { month: "Jun", bookings: 2, revenue: 30000 },
      { month: "Jul", bookings: 3, revenue: 45000 },
      { month: "Aug", bookings: 5, revenue: 75000 },
      { month: "Sep", bookings: 3, revenue: 45000 },
      { month: "Oct", bookings: 4, revenue: 60000 },
      { month: "Nov", bookings: 2, revenue: 30000 },
      { month: "Dec", bookings: 6, revenue: 90000 },
    ],
  },
}

const heatMapDataSets = {
  "This week": heatMapData,
  "Last week": [
    { time: "17-19", days: [1, 3, 1, 1, 1, 0] },
    { time: "15-17", days: [1, 1, 3, 1, 1, 0] },
    { time: "13-15", days: [1, 1, 1, 3, 1, 0] },
    { time: "11-13", days: [3, 1, 1, 1, 1, 0] },
    { time: "9-11", days: [1, 1, 1, 1, 1, 0] },
  ],
  "This month": [
    { time: "17-19", days: [1, 1, 1, 3, 1, 0] },
    { time: "15-17", days: [3, 1, 1, 1, 1, 0] },
    { time: "13-15", days: [1, 1, 3, 1, 1, 0] },
    { time: "11-13", days: [1, 3, 1, 1, 1, 0] },
    { time: "9-11", days: [1, 1, 1, 1, 3, 0] },
  ],
}

const sidebarItems = [
  { icon: Home, label: "Home", key: "home" },
  { icon: Activity, label: "Status", key: "status" },
  { icon: Users, label: "Leads", key: "leads" },
  { icon: UserCheck, label: "MCUBE Leads", key: "mcube" },
  { icon: Lightbulb, label: "Tips", key: "tips" },
  { icon: BarChart3, label: "Statistics", key: "statistics" },
  { icon: CheckSquare, label: "Task Manager", key: "tasks" },
  { icon: Calendar, label: "Monthly Challenge", key: "challenge" },
  { icon: Bot, label: "PitchPal AI", key: "pitchpal" },
  { icon: Phone, label: "Call Analysis", key: "calls" },
  { icon: TrendingUp, label: "Ads Analytics", key: "ads" },
]

export default function CRMDashboard() {
  const [activeView, setActiveView] = useState("home")
  const [selectedSource, setSelectedSource] = useState("All Sources")
  const [selectedTimeframe, setSelectedTimeframe] = useState("Last 6 months")
  const [selectedHeatMapPeriod, setSelectedHeatMapPeriod] = useState("This week")
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredLeads, setFilteredLeads] = useState(sampleLeads)
  const [metrics, setMetrics] = useState(allLeadsData["All Sources"].metrics)
  const [currentLeadQuality, setCurrentLeadQuality] = useState(allLeadsData["All Sources"].leadQuality)
  const [currentBookingsData, setCurrentBookingsData] = useState(allLeadsData["All Sources"].bookingsData)
  const [currentBudget, setCurrentBudget] = useState(allLeadsData["All Sources"].budget)
  const [currentHeatMap, setCurrentHeatMap] = useState(heatMapDataSets["This week"])
  const [notifications, setNotifications] = useState(3)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const sourceData = allLeadsData[selectedSource as keyof typeof allLeadsData]
    const filtered = sourceData.leads.filter(
      (lead) =>
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.status.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredLeads(filtered)
    setMetrics(sourceData.metrics)
    setCurrentLeadQuality(sourceData.leadQuality)
    setCurrentBudget(sourceData.budget)

    // Update bookings data based on both source and timeframe
    const timeData = timeframeData[selectedTimeframe as keyof typeof timeframeData]
    if (timeData) {
      setCurrentBookingsData(timeData.bookingsData)
    } else {
      setCurrentBookingsData(sourceData.bookingsData)
    }
  }, [searchTerm, selectedSource, selectedTimeframe])

  useEffect(() => {
    const period = selectedHeatMapPeriod as keyof typeof heatMapDataSets
    setCurrentHeatMap([...heatMapDataSets[period]])
  }, [selectedHeatMapPeriod])

  const getHeatMapColor = (intensity: number) => {
    if (intensity === 0) return "#f3f4f6" // gray for no activity
    return intensity > 2 ? "#22c55e" : "#ef4444" // green for high activity, red for low activity
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Warm":
        return "bg-green-100 text-green-800"
      case "WIP":
        return "bg-blue-100 text-blue-800"
      case "Cold":
        return "bg-red-100 text-red-800"
      case "Junk":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const renderActiveView = () => {
    switch (activeView) {
      case "leads":
        return (
          <div className="space-y-4 md:space-y-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <h2 className="text-xl md:text-2xl font-bold">Lead Management</h2>
              <div className="flex flex-col sm:flex-row gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full sm:w-auto bg-transparent">
                      {selectedSource} <ChevronDown className="w-4 h-4 ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setSelectedSource("Source 1")}>Source 1</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSelectedSource("Source 2")}>Source 2</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setSelectedSource("All Sources")}>All Sources</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search leads..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full sm:w-64"
                  />
                </div>
                <Button className="w-full sm:w-auto">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Lead
                </Button>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">
                Showing {filteredLeads.length} leads from {selectedSource}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Source
                      </th>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Value
                      </th>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Last Contact
                      </th>
                      <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-gray-50">
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {lead.name}
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lead.email}</td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                          <Badge className={getStatusColor(lead.status)}>{lead.status}</Badge>
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lead.source}</td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ₹{lead.value.toLocaleString()}
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {lead.lastContact}
                        </td>
                        <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                            <Button variant="outline" size="sm" className="bg-transparent text-xs">
                              Edit
                            </Button>
                            <Button variant="outline" size="sm" className="text-xs bg-transparent">
                              Contact
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )

      case "statistics":
        return (
          <div className="space-y-4 md:space-y-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <h2 className="text-xl md:text-2xl font-bold">Advanced Statistics</h2>
              <Select value={selectedSource} onValueChange={setSelectedSource}>
                <SelectTrigger className="w-full sm:w-[160px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Source 1">Source 1</SelectItem>
                  <SelectItem value="Source 2">Source 2</SelectItem>
                  <SelectItem value="All Sources">All Sources</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base md:text-lg">Revenue Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={currentBookingsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, "Revenue"]} />
                      <Bar dataKey="revenue" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base md:text-lg">Lead Conversion Funnel</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-2 md:p-3 bg-blue-50 rounded">
                      <span className="text-sm">Total Leads</span>
                      <span className="font-bold">{metrics.totalLeads}</span>
                    </div>
                    <div className="flex justify-between items-center p-2 md:p-3 bg-green-50 rounded">
                      <span className="text-sm">Qualified Leads</span>
                      <span className="font-bold">{Math.floor(metrics.totalLeads * 0.5)} (50%)</span>
                    </div>
                    <div className="flex justify-between items-center p-2 md:p-3 bg-yellow-50 rounded">
                      <span className="text-sm">Proposals Sent</span>
                      <span className="font-bold">{Math.floor(metrics.totalLeads * 0.15)} (30%)</span>
                    </div>
                    <div className="flex justify-between items-center p-2 md:p-3 bg-purple-50 rounded">
                      <span className="text-sm">Closed Deals</span>
                      <span className="font-bold">{metrics.bookings} (37.5%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )

      default:
        return (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
              <Card
                className="bg-blue-100 cursor-pointer hover:bg-blue-200 transition-colors"
                onClick={() => setActiveView("leads")}
              >
                <CardContent className="p-3 md:p-4 text-center">
                  <div className="text-xs md:text-sm text-blue-700 mb-1">Total Leads</div>
                  <div className="text-lg md:text-2xl font-bold text-blue-900">{metrics.totalLeads}</div>
                </CardContent>
              </Card>
              <Card className="bg-blue-100">
                <CardContent className="p-3 md:p-4 text-center">
                  <div className="text-xs md:text-sm text-blue-700 mb-1">Incoming Leads</div>
                  <div className="text-lg md:text-2xl font-bold text-blue-900">{metrics.incomingLeads}</div>
                  <div className="text-xs text-blue-600 mt-1 hidden sm:block">Live updating</div>
                </CardContent>
              </Card>
              <Card className="bg-blue-100">
                <CardContent className="p-3 md:p-4 text-center">
                  <div className="text-xs md:text-sm text-blue-700 mb-1">Warm</div>
                  <div className="text-lg md:text-2xl font-bold text-blue-900">{metrics.warm}</div>
                </CardContent>
              </Card>
              <Card className="bg-blue-100">
                <CardContent className="p-3 md:p-4 text-center">
                  <div className="text-xs md:text-sm text-blue-700 mb-1">WIP</div>
                  <div className="text-lg md:text-2xl font-bold text-blue-900">{metrics.wip}</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
              <Card className="bg-blue-100">
                <CardContent className="p-3 md:p-4 text-center">
                  <div className="text-xs md:text-sm text-blue-700 mb-1">Junk</div>
                  <div className="text-lg md:text-2xl font-bold text-blue-900">{metrics.junk}</div>
                </CardContent>
              </Card>
              <Card className="bg-blue-100">
                <CardContent className="p-3 md:p-4 text-center">
                  <div className="text-xs md:text-sm text-blue-700 mb-1">Cold</div>
                  <div className="text-lg md:text-2xl font-bold text-blue-900">{metrics.cold}</div>
                </CardContent>
              </Card>
              <Card className="bg-blue-100">
                <CardContent className="p-3 md:p-4 text-center">
                  <div className="text-xs md:text-sm text-blue-700 mb-1">Site Visits</div>
                  <div className="text-lg md:text-2xl font-bold text-blue-900">{metrics.siteVisits}</div>
                  <div className="text-xs text-blue-600 mt-1 hidden sm:block">Live updating</div>
                </CardContent>
              </Card>
              <Card className="bg-blue-100">
                <CardContent className="p-3 md:p-4 text-center">
                  <div className="text-xs md:text-sm text-blue-700 mb-1">Bookings</div>
                  <div className="text-lg md:text-2xl font-bold text-blue-900">{metrics.bookings}</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
              <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                  <CardTitle className="text-base md:text-lg">Lead Quality Breakdown</CardTitle>
                  <Select value={selectedSource} onValueChange={setSelectedSource}>
                    <SelectTrigger size="sm" className="w-full sm:w-[160px]">
                      <SelectValue placeholder="Source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Source 1">Source 1</SelectItem>
                      <SelectItem value="Source 2">Source 2</SelectItem>
                      <SelectItem value="All Sources">All Sources</SelectItem>
                    </SelectContent>
                  </Select>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col lg:flex-row items-center justify-center">
                    <ResponsiveContainer width="100%" height={200} className="lg:w-1/2">
                      <PieChart>
                        <Pie
                          data={currentLeadQuality}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          dataKey="value"
                        >
                          {currentLeadQuality.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-4 lg:mt-0 lg:ml-4 space-y-2 w-full lg:w-auto">
                      {currentLeadQuality.map((item, index) => (
                        <div key={index} className="flex items-center gap-2 cursor-pointer hover:opacity-80">
                          <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                          <span className="text-sm">{item.name}</span>
                          <span className="text-xs text-gray-500">({item.value})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                  <CardTitle className="text-base md:text-lg">Bookings over time</CardTitle>
                  <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                    <SelectTrigger size="sm" className="w-full sm:w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Last 3 months">Last 3 months</SelectItem>
                      <SelectItem value="Last 6 months">Last 6 months</SelectItem>
                      <SelectItem value="Last year">Last year</SelectItem>
                    </SelectContent>
                  </Select>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={currentBookingsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="bookings" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
              <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                  <CardTitle className="text-base md:text-lg">Heat Map</CardTitle>
                  <Select value={selectedHeatMapPeriod} onValueChange={setSelectedHeatMapPeriod}>
                    <SelectTrigger size="sm" className="w-full sm:w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="This week">This week</SelectItem>
                      <SelectItem value="Last week">Last week</SelectItem>
                      <SelectItem value="This month">This month</SelectItem>
                    </SelectContent>
                  </Select>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {currentHeatMap.map((row, rowIndex) => (
                      <div key={rowIndex} className="flex items-center gap-2">
                        <div className="w-8 md:w-12 text-xs md:text-sm text-gray-600 flex-shrink-0">{row.time}</div>
                        <div className="flex gap-1">
                          {row.days.map((intensity, dayIndex) => (
                            <div
                              key={dayIndex}
                              className="w-5 h-5 md:w-6 md:h-6 rounded-full cursor-pointer hover:opacity-80 transition-opacity flex items-center justify-center"
                              style={{ backgroundColor: getHeatMapColor(intensity) }}
                              title={`${intensity} activities`}
                            >
                              {intensity > 0 && (
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="flex items-center gap-2 mt-4">
                      <div className="w-8 md:w-12 flex-shrink-0"></div>
                      <div className="flex gap-1 text-xs text-gray-600">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                          <div key={day} className="w-5 md:w-6 text-center">
                            {day.slice(0, 1)}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base md:text-lg">Budget</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 md:space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Spent</span>
                    <span className="font-semibold text-sm md:text-base">₹ {currentBudget.spent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Leads</span>
                    <span className="font-semibold text-sm md:text-base">{currentBudget.leads}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Qualified Leads</span>
                    <span className="font-semibold text-sm md:text-base">{currentBudget.qualified}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">CPQL</span>
                    <span className="font-semibold text-sm md:text-base">₹ {currentBudget.cpql}</span>
                  </div>

                  <div className="pt-4 space-y-3">
                    <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded">
                      <div className="flex items-center gap-2">
                        <Facebook className="w-4 h-4 md:w-5 md:h-5 text-blue-600 flex-shrink-0" />
                        <span className="text-sm">Facebook</span>
                      </div>
                      <span className="font-semibold text-sm md:text-base">
                        ₹ {currentBudget.facebook.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded">
                      <div className="flex items-center gap-2">
                        <Chrome className="w-4 h-4 md:w-5 md:h-5 text-red-500 flex-shrink-0" />
                        <span className="text-sm">Google</span>
                      </div>
                      <span className="font-semibold text-sm md:text-base">
                        ₹ {currentBudget.google.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )
    }
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-800 text-white p-4 transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-sm font-bold">T</span>
            </div>
            <span className="font-semibold">Titan CRM</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-white hover:bg-gray-700"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="mb-6">
          <h3 className="text-sm text-gray-400 mb-4">Discover</h3>
          <nav className="space-y-2">
            {sidebarItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                  activeView === item.key ? "bg-gray-700 text-white" : "text-gray-300 hover:bg-gray-700"
                }`}
                onClick={() => {
                  setActiveView(item.key)
                  setIsMobileMenuOpen(false) // Close mobile menu on selection
                }}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex justify-between items-center p-4 md:p-6 bg-white shadow-sm">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-lg md:text-2xl font-bold text-gray-900">Admin Home</h1>
              <p className="text-sm text-gray-600">Welcome Pratham</p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative">
              <Bell className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-800" />
              {notifications > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-transparent text-gray-700 border-gray-300 text-sm hover:bg-gray-50">
                  Pratham
                  <ChevronDown className="w-4 h-4 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="flex-1 p-4 md:p-6 overflow-auto">{renderActiveView()}</div>
      </div>
    </div>
  )
}
