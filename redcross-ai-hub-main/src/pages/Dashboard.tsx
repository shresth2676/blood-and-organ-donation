import { Users, Heart, AlertTriangle, TrendingUp, Droplets, Building2, CheckCircle, Clock } from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockDashboardStats, mockChartData, mockDonationRequests } from '@/services/mockData';
import { authService } from '@/services/authService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const currentUser = authService.getCurrentUser();
  const stats = mockDashboardStats;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getRoleSpecificActions = () => {
    switch (currentUser?.role) {
      case 'donor':
        return [
          { label: 'Schedule Donation', href: '/donor-profile', variant: 'default' as const },
          { label: 'View Emergency Requests', href: '/emergency', variant: 'destructive' as const },
        ];
      case 'recipient':
        return [
          { label: 'Create Request', href: '/recipients', variant: 'default' as const },
          { label: 'Emergency Request', href: '/emergency', variant: 'destructive' as const },
        ];
      case 'hospital':
        return [
          { label: 'Manage Inventory', href: '/hospital', variant: 'default' as const },
          { label: 'Add Request', href: '/emergency', variant: 'destructive' as const },
        ];
      default:
        return [
          { label: 'View Reports', href: '/admin', variant: 'default' as const },
          { label: 'Monitor System', href: '/ai-insights', variant: 'default' as const },
        ];
    }
  };

  const urgentRequests = mockDonationRequests.filter(req => req.urgencyLevel === 'critical').slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {getGreeting()}, {currentUser?.name}
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with donations today.
          </p>
        </div>
        <div className="flex gap-2">
          {getRoleSpecificActions().map((action, index) => (
            <Button 
              key={index}
              variant={action.variant}
              onClick={() => window.location.href = action.href}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Donors"
          value={stats.totalDonors.toLocaleString()}
          description="+12% from last month"
          icon={<Users />}
          trend={{ value: 12, isPositive: true }}
          variant="primary"
        />
        <StatCard
          title="Urgent Requests"
          value={stats.urgentRequests}
          description="Needs immediate attention"
          icon={<AlertTriangle />}
          variant="destructive"
        />
        <StatCard
          title="Blood Units Available"
          value={stats.bloodUnitsAvailable}
          description="All blood types"
          icon={<Droplets />}
          trend={{ value: 8, isPositive: true }}
          variant="success"
        />
        <StatCard
          title="Successful Matches"
          value={stats.successfulMatches}
          description="This month"
          icon={<CheckCircle />}
          trend={{ value: 15, isPositive: true }}
          variant="success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Donations Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Donations vs Requests</CardTitle>
            <CardDescription>
              Tracking donation patterns and demand over the last 6 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="donations" fill="hsl(var(--primary))" name="Donations" />
                <Bar dataKey="requests" fill="hsl(var(--accent))" name="Requests" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Urgent Requests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Critical Requests
            </CardTitle>
            <CardDescription>
              Requests requiring immediate attention
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {urgentRequests.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                No critical requests at the moment
              </p>
            ) : (
              urgentRequests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-3 border border-destructive/20 rounded-lg bg-destructive/5">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive" className="text-xs">
                        {request.urgencyLevel.toUpperCase()}
                      </Badge>
                      <span className="font-medium">
                        {request.type === 'blood' ? request.bloodType : request.organType}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Due: {new Date(request.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <Button size="sm" variant="destructive">
                    View
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Building2 className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{stats.hospitalCount}</div>
            <div className="text-sm text-muted-foreground">Hospitals</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Heart className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{stats.organsAvailable}</div>
            <div className="text-sm text-muted-foreground">Organs Available</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
            <div className="text-2xl font-bold">{stats.matchesThisMonth}</div>
            <div className="text-sm text-muted-foreground">Matches This Month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="w-8 h-8 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold">{stats.totalRecipients}</div>
            <div className="text-sm text-muted-foreground">Active Recipients</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}