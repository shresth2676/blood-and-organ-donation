import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Calendar, Heart, User, MapPin, Phone, Mail, CheckCircle, XCircle, Clock, Activity } from 'lucide-react';
import { authService } from '@/services/authService';
import { mockDonorProfiles, mockDonationHistory } from '@/services/mockData';
import { useToast } from '@/hooks/use-toast';

export default function DonorProfile() {
  const currentUser = authService.getCurrentUser();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isCheckingEligibility, setIsCheckingEligibility] = useState(false);
  
  // Mock donor profile data
  const donorProfile = mockDonorProfiles.find(p => p.userId === currentUser?.id) || mockDonorProfiles[0];
  const donationHistory = mockDonationHistory.filter(h => h.donorId === donorProfile.id);

  const [profileData, setProfileData] = useState({
    bloodType: donorProfile.bloodType,
    weight: donorProfile.weight.toString(),
    height: donorProfile.height.toString(),
    phone: donorProfile.contactInfo.phone,
    emergencyContact: donorProfile.emergencyContact.name,
    emergencyPhone: donorProfile.emergencyContact.phone,
    medicalConditions: donorProfile.medicalHistory.conditions.join(', '),
  });

  const handleAIEligibilityCheck = async () => {
    setIsCheckingEligibility(true);
    
    // Mock AI eligibility check
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: 'AI Eligibility Check Complete',
      description: 'Based on your profile, you are eligible for blood donation. Next eligible date: ' + 
        new Date(Date.now() + 56 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    });
    
    setIsCheckingEligibility(false);
  };

  const handleSaveProfile = () => {
    toast({
      title: 'Profile Updated',
      description: 'Your donor profile has been successfully updated.',
    });
    setIsEditing(false);
  };

  const getEligibilityStatus = () => {
    const daysSinceLastDonation = Math.floor((Date.now() - new Date(donorProfile.lastDonation).getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysSinceLastDonation >= 56) {
      return { status: 'eligible', color: 'success', text: 'Eligible to Donate' };
    } else if (daysSinceLastDonation >= 42) {
      return { status: 'soon', color: 'warning', text: `Eligible in ${56 - daysSinceLastDonation} days` };
    } else {
      return { status: 'waiting', color: 'destructive', text: `Must wait ${56 - daysSinceLastDonation} days` };
    }
  };

  const eligibilityStatus = getEligibilityStatus();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Donor Profile</h1>
          <p className="text-muted-foreground mt-1">
            Manage your donation profile and track your impact
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleAIEligibilityCheck}
            disabled={isCheckingEligibility}
          >
            <Activity className="w-4 h-4 mr-2" />
            {isCheckingEligibility ? 'Checking...' : 'AI Eligibility Check'}
          </Button>
          <Button variant="default">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Donation
          </Button>
        </div>
      </div>

      {/* Eligibility Status */}
      <Alert className="border-l-4 border-l-primary">
        <CheckCircle className="h-4 w-4" />
        <AlertDescription className="flex items-center justify-between">
          <span>Donation Status: <Badge variant={eligibilityStatus.color as any}>{eligibilityStatus.text}</Badge></span>
          <span className="text-sm text-muted-foreground">
            Last donation: {new Date(donorProfile.lastDonation).toLocaleDateString()}
          </span>
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Personal Information
                  </CardTitle>
                  <CardDescription>Your basic donor information</CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? 'Cancel' : 'Edit'}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input value={currentUser?.name} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Blood Type</Label>
                  {isEditing ? (
                    <Select value={profileData.bloodType} onValueChange={(value) => setProfileData({...profileData, bloodType: value})}>
                      <SelectTrigger>
                        <SelectValue />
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
                  ) : (
                    <Input value={profileData.bloodType} disabled />
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Weight (kg)</Label>
                  <Input 
                    value={profileData.weight} 
                    onChange={(e) => setProfileData({...profileData, weight: e.target.value})}
                    disabled={!isEditing} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Height (cm)</Label>
                  <Input 
                    value={profileData.height} 
                    onChange={(e) => setProfileData({...profileData, height: e.target.value})}
                    disabled={!isEditing} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input 
                    value={profileData.phone} 
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    disabled={!isEditing} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input value={currentUser?.email} disabled />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h4 className="font-medium">Emergency Contact</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Contact Name</Label>
                    <Input 
                      value={profileData.emergencyContact} 
                      onChange={(e) => setProfileData({...profileData, emergencyContact: e.target.value})}
                      disabled={!isEditing} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Contact Phone</Label>
                    <Input 
                      value={profileData.emergencyPhone} 
                      onChange={(e) => setProfileData({...profileData, emergencyPhone: e.target.value})}
                      disabled={!isEditing} 
                    />
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <Label>Medical Conditions</Label>
                <Input 
                  value={profileData.medicalConditions} 
                  onChange={(e) => setProfileData({...profileData, medicalConditions: e.target.value})}
                  placeholder="List any medical conditions (comma-separated)"
                  disabled={!isEditing} 
                />
              </div>

              {isEditing && (
                <div className="flex gap-2 pt-4">
                  <Button onClick={handleSaveProfile}>Save Changes</Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Donation History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Donation History
              </CardTitle>
              <CardDescription>Your contribution to saving lives</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {donationHistory.map((donation) => (
                  <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Heart className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{donation.type === 'blood' ? 'Blood Donation' : 'Organ Donation'}</p>
                        <p className="text-sm text-muted-foreground">
                          {donation.location} • {new Date(donation.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant={donation.status === 'completed' ? 'success' : 'warning'}>
                        {donation.status}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        {donation.type === 'blood' ? `${donation.quantity}ml` : donation.amount}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Donation Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <div className="text-3xl font-bold text-primary">{donationHistory.length}</div>
                <div className="text-sm text-muted-foreground">Total Donations</div>
              </div>
              <div className="text-center p-4 bg-success/5 rounded-lg">
                <div className="text-3xl font-bold text-success">
                  {donationHistory.reduce((acc, d) => acc + (d.quantity || 0), 0)}ml
                </div>
                <div className="text-sm text-muted-foreground">Blood Donated</div>
              </div>
              <div className="text-center p-4 bg-warning/5 rounded-lg">
                <div className="text-3xl font-bold text-warning">12</div>
                <div className="text-sm text-muted-foreground">Lives Impacted</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Next Donation
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <MapPin className="w-4 h-4 mr-2" />
                Find Donation Centers
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Heart className="w-4 h-4 mr-2" />
                Refer a Friend
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}