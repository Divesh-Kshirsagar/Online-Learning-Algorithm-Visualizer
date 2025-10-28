"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  User,
  Mail,
  Calendar,
  Shield,
  Crown,
  Edit,
  CheckCircle2,
  BookOpen,
  Save,
  Trophy,
} from "lucide-react";

// Avatar options
const avatarOptions = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Max",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Bella",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucy",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Rocky",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Daisy",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Cooper",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Milo",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Zoe",
];

interface UserProfile {
  id: string;
  email: string;
  display_name: string | null;
  photo_url: string | null;
  subscription_tier: "free" | "pro";
  is_admin: boolean;
  created_at: string;
  updated_at: string;
}

interface LessonProgress {
  id: string;
  lesson_slug: string;
  completed_at: string;
}

interface SavedVisualization {
  id: string;
  name: string;
  view_type: string;
  created_at: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [lessonProgress, setLessonProgress] = useState<LessonProgress[]>([]);
  const [savedVisualizations, setSavedVisualizations] = useState<SavedVisualization[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("/api/profile");
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch profile");
      }

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      setProfile(data.profile);
      setDisplayName(data.profile.display_name || "");
      setSelectedAvatar(data.profile.photo_url);
      setLessonProgress(data.lessonProgress);
      setSavedVisualizations(data.savedVisualizations);
    } catch (error) {
      console.error("Error fetching profile:", error);
      setError(error instanceof Error ? error.message : "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!profile) return;

    try {
      const response = await fetch("/api/profile/update", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          display_name: displayName,
          photo_url: selectedAvatar,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update profile");
      }

      const data = await response.json();
      setProfile(data.profile);
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile. Please try again.");
    }
  };

  const handleSelectAvatar = (avatarUrl: string) => {
    setSelectedAvatar(avatarUrl);
    setIsAvatarDialogOpen(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getInitials = (name: string | null, email: string) => {
    if (name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    return email[0].toUpperCase();
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-muted-foreground">Loading profile...</div>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="container mx-auto p-6">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle className="text-destructive">Error Loading Profile</CardTitle>
            <CardDescription>
              {error || "Failed to load profile data"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={fetchProfileData} className="w-full">
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-muted-foreground mt-1">Manage your account and track your progress</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Info */}
        <div className="lg:col-span-1 space-y-6">
          {/* Avatar and Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Your personal details and account settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar */}
              <div className="flex flex-col items-center space-y-4">
                <Avatar className="w-32 h-32">
                  <AvatarImage src={selectedAvatar || undefined} alt={profile.display_name || "User"} />
                  <AvatarFallback className="text-2xl">
                    {getInitials(profile.display_name, profile.email)}
                  </AvatarFallback>
                </Avatar>

                <Dialog open={isAvatarDialogOpen} onOpenChange={setIsAvatarDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Change Avatar
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Choose Your Avatar</DialogTitle>
                      <DialogDescription>
                        Select an avatar to represent your profile
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid grid-cols-4 gap-4 py-4">
                      {avatarOptions.map((avatarUrl, index) => (
                        <button
                          key={index}
                          onClick={() => handleSelectAvatar(avatarUrl)}
                          className={`rounded-full p-2 transition-all hover:bg-accent ${
                            selectedAvatar === avatarUrl ? "ring-2 ring-primary" : ""
                          }`}
                        >
                          <Avatar className="w-16 h-16">
                            <AvatarImage src={avatarUrl} alt={`Avatar ${index + 1}`} />
                          </Avatar>
                        </button>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <Separator />

              {/* Display Name */}
              <div className="space-y-2">
                <Label htmlFor="display-name">Display Name</Label>
                {isEditing ? (
                  <Input
                    id="display-name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Enter your name"
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span>{profile.display_name || "Not set"}</span>
                  </div>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label>Email</Label>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>{profile.email}</span>
                </div>
              </div>

              {/* Subscription Tier */}
              <div className="space-y-2">
                <Label>Subscription</Label>
                <div className="flex items-center gap-2">
                  {profile.subscription_tier === "pro" ? (
                    <>
                      <Crown className="w-4 h-4 text-yellow-500" />
                      <Badge variant="default" className="bg-yellow-500">
                        Pro
                      </Badge>
                    </>
                  ) : (
                    <>
                      <User className="w-4 h-4 text-muted-foreground" />
                      <Badge variant="secondary">Free</Badge>
                    </>
                  )}
                </div>
              </div>

              {/* Admin Badge */}
              {profile.is_admin && (
                <div className="space-y-2">
                  <Label>Role</Label>
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-blue-500" />
                    <Badge variant="default" className="bg-blue-500">
                      Administrator
                    </Badge>
                  </div>
                </div>
              )}

              {/* Member Since */}
              <div className="space-y-2">
                <Label>Member Since</Label>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(profile.created_at)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4">
                {isEditing ? (
                  <>
                    <Button onClick={handleSaveProfile} className="flex-1">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)} className="flex-1">
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => setIsEditing(true)} className="w-full">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Stats Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Your Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Lessons Completed</span>
                <Badge variant="secondary" className="text-lg">
                  {lessonProgress.length}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Saved Visualizations</span>
                <Badge variant="secondary" className="text-lg">
                  {savedVisualizations.length}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Activity */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="progress" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="progress">
                <BookOpen className="w-4 h-4 mr-2" />
                Learning Progress
              </TabsTrigger>
              <TabsTrigger value="visualizations">
                <Save className="w-4 h-4 mr-2" />
                Saved Visualizations
              </TabsTrigger>
            </TabsList>

            {/* Learning Progress Tab */}
            <TabsContent value="progress" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Completed Lessons</CardTitle>
                  <CardDescription>Track your learning journey</CardDescription>
                </CardHeader>
                <CardContent>
                  {lessonProgress.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No lessons completed yet</p>
                      <p className="text-sm mt-2">Start learning to see your progress here!</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {lessonProgress.map((progress) => (
                        <div
                          key={progress.id}
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                            <div>
                              <p className="font-medium capitalize">
                                {progress.lesson_slug.replace(/-/g, " ")}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Completed on {formatDate(progress.completed_at)}
                              </p>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            Review
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Saved Visualizations Tab */}
            <TabsContent value="visualizations" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Your Saved Visualizations</CardTitle>
                  <CardDescription>Access your saved algorithm configurations</CardDescription>
                </CardHeader>
                <CardContent>
                  {savedVisualizations.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Save className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No saved visualizations yet</p>
                      <p className="text-sm mt-2">
                        Save interesting visualizations to access them later!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {savedVisualizations.map((viz) => (
                        <div
                          key={viz.id}
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                        >
                          <div>
                            <p className="font-medium">{viz.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {viz.view_type}
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                Saved {formatDate(viz.created_at)}
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              Load
                            </Button>
                            <Button variant="ghost" size="sm">
                              Delete
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
