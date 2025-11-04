import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Building2, Plus, Download, Edit, Trash2, Eye, Droplets, Heart, Users, TrendingUp, AlertTriangle } from 'lucide-react';
import { mockHospitalInventory, mockHospitalRequests, mockDonationRequests } from '@/services/mockData';
import { useToast } from '@/hooks/use-toast';

export default function Hospital() {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState('inventory');
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newItem, setNewItem] = useState({
    type: '',
    bloodType: '',
    organType: '',
    quantity: '',
    expiryDate: '',
    location: 'Main Storage'
  });

  const handleAddItem = () => {
    if (!newItem.type || (!newItem.bloodType && !newItem.organType) || !newItem.quantity) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields.',
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: 'Item Added',
      description: 'New inventory item has been added successfully.',
    });
    
    setIsAddingItem(false);
    setNewItem({
      type: '',
      bloodType: '',
      organType: '',
      quantity: '',
      expiryDate: '',
      location: 'Main Storage'
    });
  };

  const handleExportCSV = () => {
    toast({
      title: 'Export Started',
      description: 'CSV file will be downloaded shortly.',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'success';
      case 'reserved': return 'warning';
      case 'expired': return 'destructive';
      case 'low': return 'warning';
      default: return 'secondary';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'destructive';
      case 'high': return 'warning';
      case 'medium': return 'secondary';
      default: return 'outline';
    }
  };

  const totalBloodUnits = Array.isArray(mockHospitalInventory) ? mockHospitalInventory.filter(item => item.type === 'blood').reduce((sum, item) => sum + (item.quantity || 0), 0) : 0;
  const availableOrgans = Array.isArray(mockHospitalInventory) ? mockHospitalInventory.filter(item => item.type === 'organ' && item.status === 'available').length : 0;
  const criticalRequests = mockDonationRequests.filter(req => req.urgencyLevel === 'critical').length;
  const pendingRequests = mockHospitalRequests.filter(req => req.status === 'open').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Hospital Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage blood bank inventory and donation requests
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportCSV}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Dialog open={isAddingItem} onOpenChange={setIsAddingItem}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Inventory
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Inventory Item</DialogTitle>
                <DialogDescription>
                  Add a new blood or organ donation to your inventory
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Item Type</Label>
                  <Select value={newItem.type} onValueChange={(value) => setNewItem({...newItem, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="blood">Blood</SelectItem>
                      <SelectItem value="organ">Organ</SelectItem>
                      <SelectItem value="plasma">Plasma</SelectItem>
                      <SelectItem value="platelets">Platelets</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {newItem.type === 'blood' && (
                  <div className="space-y-2">
                    <Label>Blood Type</Label>
                    <Select value={newItem.bloodType} onValueChange={(value) => setNewItem({...newItem, bloodType: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {newItem.type === 'organ' && (
                  <div className="space-y-2">
                    <Label>Organ Type</Label>
                    <Select value={newItem.organType} onValueChange={(value) => setNewItem({...newItem, organType: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select organ" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kidney">Kidney</SelectItem>
                        <SelectItem value="liver">Liver</SelectItem>
                        <SelectItem value="heart">Heart</SelectItem>
                        <SelectItem value="lung">Lung</SelectItem>
                        <SelectItem value="cornea">Cornea</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input 
                      type="number"
                      placeholder="Units"
                      value={newItem.quantity}
                      onChange={(e) => setNewItem({...newItem, quantity: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Expiry Date</Label>
                    <Input 
                      type="date"
                      value={newItem.expiryDate}
                      onChange={(e) => setNewItem({...newItem, expiryDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Storage Location</Label>
                  <Select value={newItem.location} onValueChange={(value) => setNewItem({...newItem, location: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Main Storage">Main Storage</SelectItem>
                      <SelectItem value="Emergency Storage">Emergency Storage</SelectItem>
                      <SelectItem value="Quarantine">Quarantine</SelectItem>
                      <SelectItem value="OR Storage">OR Storage</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button onClick={handleAddItem} className="flex-1">
                  Add Item
                </Button>
                <Button variant="outline" onClick={() => setIsAddingItem(false)}>
                  Cancel
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Droplets className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{totalBloodUnits}</div>
            <div className="text-sm text-muted-foreground">Blood Units</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Heart className="w-8 h-8 text-success mx-auto mb-2" />
            <div className="text-2xl font-bold">{availableOrgans}</div>
            <div className="text-sm text-muted-foreground">Available Organs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <AlertTriangle className="w-8 h-8 text-destructive mx-auto mb-2" />
            <div className="text-2xl font-bold">{criticalRequests}</div>
            <div className="text-sm text-muted-foreground">Critical Requests</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold">{pendingRequests}</div>
            <div className="text-sm text-muted-foreground">Pending Requests</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="requests">Requests</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Blood Bank Inventory</CardTitle>
              <CardDescription>Current stock levels and status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Blood/Organ Type</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Array.isArray(mockHospitalInventory) && mockHospitalInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium capitalize">{item.type}</TableCell>
                      <TableCell>
                        {item.type === 'blood' ? item.bloodType : item.type}
                      </TableCell>
                      <TableCell>{item.quantity} units</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(item.status) as any}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(item.expiryDate).toLocaleDateString()}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Donation Requests</CardTitle>
              <CardDescription>Manage incoming and outgoing requests</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Request ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Urgency</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockHospitalRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-mono">#{request.id}</TableCell>
                      <TableCell className="capitalize">{request.type}</TableCell>
                      <TableCell>
                        <Badge variant={getUrgencyColor(request.urgencyLevel) as any}>
                          {request.urgencyLevel}
                        </Badge>
                      </TableCell>
                      <TableCell>{request.patientName || 'Patient'}</TableCell>
                      <TableCell>{new Date(request.dueDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant={(request.status === 'completed' ? 'success' : 'warning') as any}>
                          {request.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            View
                          </Button>
                          {request.status === 'open' && (
                            <Button size="sm">
                              Approve
                            </Button>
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
                <CardTitle>Monthly Statistics</CardTitle>
                <CardDescription>Donation and request trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Donations Received</p>
                      <p className="text-2xl font-bold">245</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-success" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Requests Fulfilled</p>
                      <p className="text-2xl font-bold">198</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-success" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="text-sm text-muted-foreground">Success Rate</p>
                      <p className="text-2xl font-bold">96%</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inventory Alerts</CardTitle>
                <CardDescription>Items requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 border border-warning/20 rounded-lg bg-warning/5">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-warning" />
                      <span className="font-medium">Low Stock Alert</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      O- blood type: Only 2 units remaining
                    </p>
                  </div>
                  <div className="p-3 border border-destructive/20 rounded-lg bg-destructive/5">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-destructive" />
                      <span className="font-medium">Expiry Warning</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      3 units expiring within 7 days
                    </p>
                  </div>
                  <div className="p-3 border border-primary/20 rounded-lg bg-primary/5">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-primary" />
                      <span className="font-medium">New Donation</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      B+ blood donation received today
                    </p>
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