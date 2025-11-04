import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, Activity, Users, AlertTriangle, TrendingUp, Database, Server, Globe, Ban, CheckCircle, Clock, Eye } from 'lucide-react';
import { mockSystemLogs, mockFraudAlerts, mockSystemStats } from '@/services/mockData';
import { useToast } from '@/hooks/use-toast';

export default function Admin() {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState('overview');

  const handleResolveAlert = (alertId: string) => {
    toast({
      title: 'Alert Resolved',
      description: 'Fraud alert has been marked as resolved.',
    });
  };

  const handleBanUser = (userId: string) => {
    toast({
      title: 'User Banned',
      description: 'User has been banned from the system.',
      variant: 'destructive'
    });
  };

  const getLogTypeColor = (type: string) => {
    switch (type) {
      case 'error': return 'destructive';
      case 'warning': return 'warning';
      case 'success': return 'success';
      default: return 'secondary';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'secondary';
      default: return 'outline';
    }
  };

  const recentAlerts = mockFraudAlerts.filter(alert => alert.status === 'pending').slice(0, 5);
  const systemHealth = {
    uptime: '99.9%',
    responseTime: '120ms',
    activeUsers: 1247,
    dailyTransactions: 892
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <p className="text-muted-foreground mt-1">
            System monitoring, analytics, and administration
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Database className="w-4 h-4 mr-2" />
            Backup System
          </Button>
          <Button>
            <Activity className="w-4 h-4 mr-2" />
            System Health
          </Button>
        </div>
      </div>

      {/* System Alerts */}
      {recentAlerts.length > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>{recentAlerts.length} pending fraud alerts</strong> require immediate attention. 
            Review the fraud detection tab for details.
          </AlertDescription>
        </Alert>
      )}

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Server className="w-8 h-8 text-success mx-auto mb-2" />
            <div className="text-2xl font-bold text-success">{systemHealth.uptime}</div>
            <div className="text-sm text-muted-foreground">System Uptime</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Globe className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{systemHealth.responseTime}</div>
            <div className="text-sm text-muted-foreground">Avg Response Time</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold">{systemHealth.activeUsers.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Active Users</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
            <div className="text-2xl font-bold">{systemHealth.dailyTransactions}</div>
            <div className="text-sm text-muted-foreground">Daily Transactions</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Admin Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="logs">System Logs</TabsTrigger>
          <TabsTrigger value="fraud">Fraud Detection</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>System Statistics</CardTitle>
                <CardDescription>Current system performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(mockSystemStats).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-2xl font-bold text-primary">
                      {typeof value === 'number' ? value.toLocaleString() : value}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest system events and actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockSystemLogs.slice(0, 5).map((log) => (
                    <div key={log.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className={`w-2 h-2 rounded-full ${
                        log.level === 'error' ? 'bg-destructive' : 
                        log.level === 'warning' ? 'bg-warning' : 'bg-success'
                      }`} />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{log.message}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(log.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Logs</CardTitle>
              <CardDescription>Detailed system event logs and errors</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Module</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockSystemLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-mono text-sm">
                        {new Date(log.timestamp).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getLogTypeColor(log.level) as any}>
                          {log.level}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{log.module}</TableCell>
                      <TableCell className="max-w-md truncate">{log.message}</TableCell>
                      <TableCell>{log.user || 'System'}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fraud" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Fraud Detection Alerts
              </CardTitle>
              <CardDescription>AI-powered fraud detection and suspicious activity monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Alert ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockFraudAlerts.map((alert) => (
                    <TableRow key={alert.id}>
                      <TableCell className="font-mono">#{alert.id}</TableCell>
                      <TableCell className="capitalize">{alert.type}</TableCell>
                      <TableCell>
                        <Badge variant={getSeverityColor(alert.severity) as any}>
                          {alert.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>{alert.userId}</TableCell>
                      <TableCell className="max-w-md">{alert.description}</TableCell>
                      <TableCell>{new Date(alert.timestamp).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {alert.status === 'pending' ? (
                            <>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleResolveAlert(alert.id)}
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="destructive"
                                onClick={() => handleBanUser(alert.userId)}
                              >
                                <Ban className="w-4 h-4" />
                              </Button>
                            </>
                          ) : (
                            <Badge variant="secondary">
                              <Clock className="w-3 h-3 mr-1" />
                              {alert.status}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Platform Analytics</CardTitle>
                <CardDescription>Key performance indicators and trends</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-primary/5 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">98.5%</div>
                    <div className="text-sm text-muted-foreground">Match Success Rate</div>
                  </div>
                  <div className="p-4 bg-success/5 rounded-lg text-center">
                    <div className="text-2xl font-bold text-success">2.3s</div>
                    <div className="text-sm text-muted-foreground">Avg Match Time</div>
                  </div>
                  <div className="p-4 bg-warning/5 rounded-lg text-center">
                    <div className="text-2xl font-bold text-warning">15%</div>
                    <div className="text-sm text-muted-foreground">Growth Rate</div>
                  </div>
                  <div className="p-4 bg-destructive/5 rounded-lg text-center">
                    <div className="text-2xl font-bold text-destructive">0.02%</div>
                    <div className="text-sm text-muted-foreground">Fraud Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Regional Statistics</CardTitle>
                <CardDescription>Geographic distribution of users and activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span>North America</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-primary/20 rounded">
                        <div className="w-16 h-2 bg-primary rounded"></div>
                      </div>
                      <span className="text-sm font-medium">45%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span>Europe</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-success/20 rounded">
                        <div className="w-12 h-2 bg-success rounded"></div>
                      </div>
                      <span className="text-sm font-medium">30%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span>Asia</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-warning/20 rounded">
                        <div className="w-8 h-2 bg-warning rounded"></div>
                      </div>
                      <span className="text-sm font-medium">20%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span>Others</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-secondary/20 rounded">
                        <div className="w-2 h-2 bg-secondary rounded"></div>
                      </div>
                      <span className="text-sm font-medium">5%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}