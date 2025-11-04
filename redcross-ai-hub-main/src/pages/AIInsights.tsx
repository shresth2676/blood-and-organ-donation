import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bot, Brain, TrendingUp, MessageSquare, Zap, Target, AlertTriangle, BarChart3, Send, Lightbulb } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { mockAIInsights, mockPredictiveData, mockChatHistory } from '@/services/mockData';
import { useToast } from '@/hooks/use-toast';

export default function AIInsights() {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState('matching');
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState(mockChatHistory);

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      role: 'user',
      message: chatMessage,
      sender: 'user',
      timestamp: new Date()
    };

    // Mock AI response
    const aiResponse = {
      id: (Date.now() + 1).toString(),
      role: 'ai',
      message: "Based on current data patterns, I recommend prioritizing O- blood donations as they show the highest demand. Would you like me to create an emergency request for O- donors?",
      sender: 'ai',
      timestamp: new Date()
    };

    setChatHistory(prev => [...prev, newMessage, aiResponse]);
    setChatMessage('');
    
    toast({
      title: 'Message Sent',
      description: 'AI Assistant is analyzing your request...',
    });
  };

  const demandData = [
    { bloodType: 'O+', current: 85, predicted: 92 },
    { bloodType: 'O-', current: 45, predicted: 62 },
    { bloodType: 'A+', current: 72, predicted: 68 },
    { bloodType: 'A-', current: 28, predicted: 35 },
    { bloodType: 'B+', current: 56, predicted: 51 },
    { bloodType: 'B-', current: 19, predicted: 24 },
    { bloodType: 'AB+', current: 34, predicted: 38 },
    { bloodType: 'AB-', current: 12, predicted: 16 },
  ];

  const compatibilityData = [
    { name: 'Perfect Match', value: 65, color: '#10b981' },
    { name: 'Compatible', value: 25, color: '#f59e0b' },
    { name: 'Cross-Compatible', value: 10, color: '#3b82f6' },
  ];

  const trendData = [
    { month: 'Jan', donations: 245, requests: 312 },
    { month: 'Feb', donations: 278, requests: 289 },
    { month: 'Mar', donations: 312, requests: 334 },
    { month: 'Apr', donations: 289, requests: 298 },
    { month: 'May', donations: 356, requests: 387 },
    { month: 'Jun', donations: 398, requests: 412 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">AI Insights & Analytics</h1>
          <p className="text-muted-foreground mt-1">
            Advanced AI-powered analytics and predictive insights
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Brain className="w-4 h-4 mr-2" />
            Train Model
          </Button>
          <Button>
            <Zap className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* AI Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Target className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">96.8%</div>
            <div className="text-sm text-muted-foreground">Match Accuracy</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
            <div className="text-2xl font-bold">2.3s</div>
            <div className="text-sm text-muted-foreground">Avg Match Time</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Brain className="w-8 h-8 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold">15.2K</div>
            <div className="text-sm text-muted-foreground">Data Points</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <AlertTriangle className="w-8 h-8 text-destructive mx-auto mb-2" />
            <div className="text-2xl font-bold">4</div>
            <div className="text-sm text-muted-foreground">Fraud Alerts</div>
          </CardContent>
        </Card>
      </div>

      {/* Main AI Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="matching">AI Matching</TabsTrigger>
          <TabsTrigger value="predictions">Predictions</TabsTrigger>
          <TabsTrigger value="insights">Smart Insights</TabsTrigger>
          <TabsTrigger value="chatbot">AI Assistant</TabsTrigger>
        </TabsList>

        <TabsContent value="matching" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Compatibility Matching
                </CardTitle>
                <CardDescription>AI-powered donor-recipient compatibility analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={compatibilityData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {compatibilityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent AI Matches</CardTitle>
                <CardDescription>Latest successful AI-powered matches</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAIInsights.matches.slice(0, 5).map((match) => (
                    <div key={match.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Match #{match.id}</p>
                        <p className="text-sm text-muted-foreground">
                          {match.donorType} → {match.recipientType}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge variant="success">
                          {match.compatibilityScore}% match
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(match.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Blood Type Demand Forecast
                </CardTitle>
                <CardDescription>AI predictions for next 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={demandData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bloodType" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="current" fill="hsl(var(--primary))" name="Current" />
                    <Bar dataKey="predicted" fill="hsl(var(--accent))" name="Predicted" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Donation Trends</CardTitle>
                <CardDescription>Historical data and future projections</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="donations" stroke="hsl(var(--primary))" name="Donations" />
                    <Line type="monotone" dataKey="requests" stroke="hsl(var(--destructive))" name="Requests" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Predictive Alerts</CardTitle>
              <CardDescription>AI-generated predictions and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockPredictiveData.alerts.map((alert) => (
                  <div key={alert.id} className={`p-4 border-l-4 rounded-lg ${
                    alert.severity === 'high' ? 'border-l-destructive bg-destructive/5' :
                    alert.severity === 'medium' ? 'border-l-warning bg-warning/5' :
                    'border-l-primary bg-primary/5'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{alert.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                      </div>
                      <Badge variant={alert.severity === 'high' ? 'destructive' : alert.severity === 'medium' ? 'warning' : 'secondary'}>
                        {alert.severity}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button size="sm">Take Action</Button>
                      <Button size="sm" variant="outline">Dismiss</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                Smart Insights
              </CardTitle>
              <CardDescription>AI-generated insights and recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Optimization Opportunities</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-success/5 border border-success/20 rounded-lg">
                      <p className="font-medium text-success">Increase O- Donor Outreach</p>
                      <p className="text-sm text-muted-foreground">55% higher demand predicted</p>
                    </div>
                    <div className="p-3 bg-warning/5 border border-warning/20 rounded-lg">
                      <p className="font-medium text-warning">Geographic Imbalance</p>
                      <p className="text-sm text-muted-foreground">Focus recruitment in Zone 3</p>
                    </div>
                    <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                      <p className="font-medium text-primary">Seasonal Pattern Detected</p>
                      <p className="text-sm text-muted-foreground">Increase inventory for holidays</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Performance Metrics</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <span>Donor Retention Rate</span>
                      <span className="font-bold text-success">87%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <span>Match Success Rate</span>
                      <span className="font-bold text-primary">96.8%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <span>Emergency Response Time</span>
                      <span className="font-bold text-warning">4.2h</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <span>Fraud Detection Rate</span>
                      <span className="font-bold text-destructive">99.2%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chatbot" className="space-y-4">
          <Card className="h-96">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                AI Assistant
              </CardTitle>
              <CardDescription>Ask questions about blood donation management and analytics</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col h-full">
              <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                {chatHistory.map((chat) => (
                  <div key={chat.id} className={`flex ${chat.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      chat.sender === 'user' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted'
                    }`}>
                      <p className="text-sm">{chat.message}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {new Date(chat.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex gap-2">
                <Input
                  placeholder="Ask AI about blood donation trends, matching, or analytics..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button onClick={handleSendMessage}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}