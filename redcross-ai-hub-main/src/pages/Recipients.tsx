import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Search, MapPin, Clock, Heart, User, Phone, AlertTriangle, Filter } from 'lucide-react';
import { mockRecipients } from '@/services/mockData';
import { useToast } from '@/hooks/use-toast';

export default function Recipients() {
  const [searchFilters, setSearchFilters] = useState({
    bloodType: 'all',
    location: '',
    urgency: 'all',
    distance: '50'
  });
  const [filteredRecipients, setFilteredRecipients] = useState(mockRecipients);
  const { toast } = useToast();

  const handleSearch = () => {
    let filtered = mockRecipients;

    if (searchFilters.bloodType && searchFilters.bloodType !== 'all') {
      filtered = filtered.filter(r => r.bloodType === searchFilters.bloodType);
    }
    if (searchFilters.location) {
      filtered = filtered.filter(r => (r.location || '').toLowerCase().includes(searchFilters.location.toLowerCase()));
    }
    if (searchFilters.urgency && searchFilters.urgency !== 'all') {
      filtered = filtered.filter(r => r.urgencyLevel === searchFilters.urgency);
    }

    setFilteredRecipients(filtered);
    toast({
      title: 'Search Updated',
      description: `Found ${filtered.length} matching recipients`,
    });
  };

  const handleConnect = (recipientId: string) => {
    toast({
      title: 'Connection Request Sent',
      description: 'The hospital has been notified. They will contact you within 24 hours.',
    });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'destructive';
      case 'high': return 'warning';
      case 'medium': return 'secondary';
      default: return 'outline';
    }
  };

  const getCompatibilityScore = (recipientBloodType: string, donorBloodType: string = 'O+') => {
    // Mock compatibility scoring algorithm
    const compatibility = {
      'O-': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
      'O+': ['O+', 'A+', 'B+', 'AB+'],
      'A-': ['A-', 'A+', 'AB-', 'AB+'],
      'A+': ['A+', 'AB+'],
      'B-': ['B-', 'B+', 'AB-', 'AB+'],
      'B+': ['B+', 'AB+'],
      'AB-': ['AB-', 'AB+'],
      'AB+': ['AB+']
    };

    const score = compatibility[donorBloodType as keyof typeof compatibility]?.includes(recipientBloodType) ? 95 : 0;
    return score;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Find Recipients</h1>
          <p className="text-muted-foreground mt-1">
            Connect with patients who need your donation
          </p>
        </div>
        <Button variant="destructive">
          <AlertTriangle className="w-4 h-4 mr-2" />
          Emergency Requests
        </Button>
      </div>

      {/* Search Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Search Filters
          </CardTitle>
          <CardDescription>Find recipients based on your criteria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Blood Type</Label>
              <Select value={searchFilters.bloodType} onValueChange={(value) => setSearchFilters({...searchFilters, bloodType: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any</SelectItem>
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
            <div className="space-y-2">
              <Label>Location</Label>
              <Input 
                placeholder="City or hospital name"
                value={searchFilters.location}
                onChange={(e) => setSearchFilters({...searchFilters, location: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>Urgency</Label>
              <Select value={searchFilters.urgency} onValueChange={(value) => setSearchFilters({...searchFilters, urgency: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Max Distance (km)</Label>
              <Select value={searchFilters.distance} onValueChange={(value) => setSearchFilters({...searchFilters, distance: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 km</SelectItem>
                  <SelectItem value="25">25 km</SelectItem>
                  <SelectItem value="50">50 km</SelectItem>
                  <SelectItem value="100">100 km</SelectItem>
                  <SelectItem value="unlimited">Unlimited</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <Button onClick={handleSearch}>
              <Search className="w-4 h-4 mr-2" />
              Search Recipients
            </Button>
            <Button variant="outline" onClick={() => {
              setSearchFilters({ bloodType: 'all', location: '', urgency: 'all', distance: '50' });
              setFilteredRecipients(mockRecipients);
            }}>
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recipients List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRecipients.map((recipient) => {
          const compatibilityScore = getCompatibilityScore(recipient.bloodType);
          
          return (
            <Card key={recipient.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Patient #{recipient.id}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {recipient.location || 'Location not specified'}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant={getUrgencyColor(recipient.urgencyLevel) as any}>
                    {recipient.urgencyLevel}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Blood Type Needed</Label>
                    <div className="font-semibold text-lg text-primary">{recipient.bloodType}</div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Compatibility</Label>
                    <div className="font-semibold text-lg text-success">{compatibilityScore}%</div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Needed By</Label>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-warning" />
                      <span className="font-medium">{recipient.neededBy ? new Date(recipient.neededBy).toLocaleDateString() : 'ASAP'}</span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Distance</Label>
                    <div className="font-medium">{recipient.distance || 'N/A'}km away</div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm text-muted-foreground">Medical Condition</Label>
                  <p className="text-sm mt-1">{recipient.condition || recipient.medicalCondition}</p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {recipient.unitsNeeded || '1-2'} units
                    </span>
                    <span>Hospital: {recipient.hospital || 'Central Care'}</span>
                  </div>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm">
                        Connect
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Connect with Patient</DialogTitle>
                        <DialogDescription>
                          Confirm your intention to donate to this patient
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="p-4 bg-muted rounded-lg">
                          <h4 className="font-medium mb-2">Patient Details</h4>
                          <div className="space-y-2 text-sm">
                            <p><strong>Blood Type:</strong> {recipient.bloodType}</p>
                            <p><strong>Location:</strong> {recipient.location || 'Not specified'}</p>
                            <p><strong>Hospital:</strong> {recipient.hospital || 'Central Care'}</p>
                            <p><strong>Urgency:</strong> {recipient.urgencyLevel}</p>
                            <p><strong>Needed By:</strong> {recipient.neededBy ? new Date(recipient.neededBy).toLocaleDateString() : 'ASAP'}</p>
                          </div>
                        </div>
                        <div className="p-4 bg-primary/5 rounded-lg">
                          <h4 className="font-medium mb-2">Next Steps</h4>
                          <ul className="text-sm space-y-1">
                            <li>• Hospital will contact you within 24 hours</li>
                            <li>• You'll receive donation center details</li>
                            <li>• Pre-donation screening will be scheduled</li>
                          </ul>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            className="flex-1" 
                            onClick={() => handleConnect(recipient.id)}
                          >
                            Confirm Connection
                          </Button>
                          <DialogTrigger asChild>
                            <Button variant="outline">Cancel</Button>
                          </DialogTrigger>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}