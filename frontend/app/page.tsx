import { VisitorsChart } from "@/components/visitors-chart"
import { QRCodeSection } from "@/components/qr-code-section"
import { FollowersTable } from "@/components/followers-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
  return (
    <main
      className="min-h-screen bg-background p-4 md:p-8 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('https://i.makeagif.com/media/5-19-2023/coRnxX.gif')",
      }}
    >
      <div className="max-w-7xl mx-auto bg-transparent backdrop-blur-md p-6 rounded-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">Restaurant Dashboard</h1>
          <p className="text-gray-200">Track your customer visits and engagement</p>
        </div>

        {/* Top Section: Chart and QR Code */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 text-center">
          {/* Visitors Chart - Takes 2 columns on desktop */}
          <div className="lg:col-span-2">
            <Card className="h-[460px] bg-yellow-900/30 text-white">
              <CardHeader>
                <CardTitle>Monthly Customer Visits</CardTitle>
                <CardDescription className=" text-amber-100">Total visits this month</CardDescription>
              </CardHeader>
              <CardContent>
                <VisitorsChart />
              </CardContent>
            </Card>
          </div>

          {/* QR Code Section */}
          <div>
            <Card className="h-full text-white bg-transparent">
              <CardHeader>
                <CardTitle>Follow Us</CardTitle>
                <CardDescription className="text-amber-100">Scan to follow on Instagram</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-center">
                <QRCodeSection />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Followers Table */}
        <Card className="text-white bg-transparent">
          <CardHeader className="text-center">
            <CardTitle>Recent Followers</CardTitle>
            <CardDescription className="text-amber-100">Customers who followed through QR code</CardDescription>
          </CardHeader>
          <CardContent>
            <FollowersTable />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
