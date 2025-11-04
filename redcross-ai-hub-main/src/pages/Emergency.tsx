import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, Clock, MapPin, Phone, Heart, Plus, Send } from 'lucide-react';
import { mockEmergencyRequests } from '@/services/mockData';
import { useToast } from '@/hooks/use-toast';
import { authService } from '@/services/authService';

export default function Emergency() {
  const currentUser = authService.getCurrentUser();
  const { toast } = useToast();
  const [isCreatingRequest, setIsCreatingRequest] = useState(false);
  const [newRequest, setNewRequest] = useState({
    type: '',
    bloodType: '',
    organType: '',
    unitsNeeded: '',
    location: '',
    hospital: '',
    contactPerson: '',
    contactPhone: '',
    urgencyLevel: 'critical',
    medicalCondition: '',
    additionalNotes: ''
  });

  const handleCreateRequest = () => {
    if (!newRequest.type || !newRequest.location || !newRequest.hospital) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields.',
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: 'Emergency Request Created',
      description: 'Your emergency request has been broadcast to all eligible donors.',
    });
    
    setIsCreatingRequest(false);
    setNewRequest({
      type: '',
      bloodType: '',
      organType: '',
      unitsNeeded: '',
      location: '',
      hospital: '',
      contactPerson: '',
      contactPhone: '',
      urgencyLevel: 'critical',
      medicalCondition: '',
      additionalNotes: ''
    });
  };

  const handleRespond = (requestId: string) => {
    toast({
      title: 'Response Sent',
      description: 'Your emergency response has been sent. The hospital will contact you immediately.',
    });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'destructive';
      case 'high': return 'warning';
      default: return 'secondary';
    }
  };

  const getTimeRemaining = (dueDate: string) => {
    const diff = new Date(dueDate).getTime() - Date.now();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours < 0) return 'Overdue';
    if (hours < 1) return `${minutes}m remaining`;
    return `${hours}h ${minutes}m remaining`;
  };

  const canCreateRequest = currentUser?.role === 'hospital' || currentUser?.role === 'recipient' || currentUser?.role === 'admin';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-destructive">Emergency Requests</h1>
          <p className="text-muted-foreground mt-1">
            Critical blood and organ requests requiring immediate attention
          </p>
        </div>
        {canCreateRequest && (
          <Dialog open={isCreatingRequest} onOpenChange={setIsCreatingRequest}>
            <DialogTrigger asChild>
              <Button variant="destructive">
                <Plus className="w-4 h-4 mr-2" />
                Create Emergency Request
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Emergency Request</DialogTitle>
                <DialogDescription>
                  Submit a critical request that will be immediately broadcast to all eligible donors
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Request Type *</Label>
                    <Select value={newRequest.type} onValueChange={(value) => setNewRequest({...newRequest, type: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="blood">Blood Donation</SelectItem>
                        <SelectItem value="organ">Organ Donation</SelectItem>
                        <SelectItem value="plasma">Plasma Donation</SelectItem>
                        <SelectItem value="platelets">Platelet Donation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  {newRequest.type === 'blood' ? (
                    <div className="space-y-2">
                      <Label>Blood Type *</Label>
                      <Select value={newRequest.bloodType} onValueChange={(value) => setNewRequest({...newRequest, bloodType: value})}>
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
                  ) : newRequest.type === 'organ' ? (
                    <div className="space-y-2">
                      <Label>Organ Type *</Label>
                      <Select value={newRequest.organType} onValueChange={(value) => setNewRequest({...newRequest, organType: value})}>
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
                  ) : null}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Units Needed</Label>
                    <Input 
                      placeholder="e.g., 4 units"
                      value={newRequest.unitsNeeded}
                      onChange={(e) => setNewRequest({...newRequest, unitsNeeded: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Urgency Level</Label>
                    <Select value={newRequest.urgencyLevel} onValueChange={(value) => setNewRequest({...newRequest, urgencyLevel: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="critical">Critical (0-6 hours)</SelectItem>
                        <SelectItem value="high">High (6-24 hours)</SelectItem>
                        <SelectItem value="medium">Medium (1-3 days)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Location *</Label>
                    <Input 
                      placeholder="City, State"
                      value={newRequest.location}
                      onChange={(e) => setNewRequest({...newRequest, location: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Hospital *</Label>
                    <Input 
                      placeholder="Hospital name"
                      value={newRequest.hospital}
                      onChange={(e) => setNewRequest({...newRequest, hospital: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Contact Person</Label>
                    <Input 
                      placeholder="Dr. Name"
                      value={newRequest.contactPerson}
                      onChange={(e) => setNewRequest({...newRequest, contactPerson: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Contact Phone</Label>
                    <Input 
                      placeholder="+1 (555) 000-0000"
                      value={newRequest.contactPhone}
                      onChange={(e) => setNewRequest({...newRequest, contactPhone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Medical Condition</Label>
                  <Input 
                    placeholder="Brief description of patient condition"
                    value={newRequest.medicalCondition}
                    onChange={(e) => setNewRequest({...newRequest, medicalCondition: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Additional Notes</Label>
                  <Textarea 
                    placeholder="Any additional information for donors..."
                    value={newRequest.additionalNotes}
                    onChange={(e) => setNewRequest({...newRequest, additionalNotes: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="flex gap-2 pt-4 border-t">
                <Button onClick={handleCreateRequest} className="flex-1">
                  <Send className="w-4 h-4 mr-2" />
                  Create Emergency Request
                </Button>
                <Button variant="outline" onClick={() => setIsCreatingRequest(false)}>
                  Cancel
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Emergency Alert */}
      <Alert variant="destructive" className="border-l-4 border-l-destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          <strong>Emergency Protocol Active:</strong> All requests below require immediate response. 
          Time-sensitive cases are highlighted in red. Please respond quickly to help save lives.
        </AlertDescription>
      </Alert>

      {/* Emergency Requests */}
      <div className="grid grid-cols-1 gap-4">
        {mockEmergencyRequests.map((request) => {
          const timeRemaining = getTimeRemaining(request.dueDate.toString());
          const isOverdue = timeRemaining === 'Overdue';
          
          return (
            <Card key={request.id} className={`border-l-4 ${isOverdue ? 'border-l-destructive bg-destructive/5' : 'border-l-warning'}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-destructive" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        Emergency Request #{request.id}
                        <Badge variant={getUrgencyColor(request.urgencyLevel) as any}>
                          {request.urgencyLevel}
                        </Badge>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {request.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className={`w-4 h-4 ${isOverdue ? 'text-destructive' : 'text-warning'}`} />
                          {timeRemaining}
                        </span>
                      </CardDescription>
                    </div>
                  </div>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => handleRespond(request.id)}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Respond Now
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Type Needed</Label>
                    <div className="font-semibold text-lg text-primary">
                      {request.type === 'blood' ? request.bloodType : request.organType}
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Units Required</Label>
                    <div className="font-semibold">{request.unitsNeeded} units</div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Hospital</Label>
                    <div className="font-medium">{request.hospital}</div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Contact</Label>
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      <span className="font-medium">{request.contactInfo.phone}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div>
                    <Label className="text-sm text-muted-foreground">Medical Condition</Label>
                    <p className="text-sm">{request.medicalCondition}</p>
                  </div>
                  {request.additionalNotes && (
                    <div>
                      <Label className="text-sm text-muted-foreground">Additional Notes</Label>
                      <p className="text-sm">{request.additionalNotes}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Posted: {new Date(request.createdAt).toLocaleDateString()}</span>
                    <span>Contact: {request.contactInfo.name}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <MapPin className="w-4 h-4 mr-2" />
                      View Location
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleRespond(request.id)}>
                      <Heart className="w-4 h-4 mr-2" />
                      I Can Help
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}