import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Save, Plus, Pencil, Trash2 } from "lucide-react";

export default function Settings() {
  const [settings, setSettings] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [userModal, setUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [userForm, setUserForm] = useState({
    name: "", email: "", role: "Editor", password: "", status: "Active",
  });

  useEffect(() => {
    Promise.all([api.settings.get(), api.users.list()]).then(
      ([s, u]) => {
        setSettings(s);
        setUsers(u);
        setLoading(false);
      }
    );
  }, []);

  const handleSaveSettings = async () => {
    setSaving(true);
    await api.settings.update(settings);
    setSaving(false);
  };

  const handleUserSave = async () => {
    if (editingUser) {
      const payload = { ...userForm };
      if (!payload.password) delete payload.password;
      await api.users.update(editingUser.id, payload);
    } else {
      await api.users.create(userForm);
    }
    setUserModal(false);
    const updated = await api.users.list();
    setUsers(updated);
  };

  const handleUserDelete = async (id: string) => {
    if (!confirm("Delete this user?")) return;
    await api.users.delete(id);
    const updated = await api.users.list();
    setUsers(updated);
  };

  if (loading) {
    return <div className="space-y-4">{[1, 2].map((i) => <Skeleton key={i} className="h-[300px]" />)}</div>;
  }

  return (
    <div className="animate-fade-in-up">
      <Tabs defaultValue="general">
        <TabsList className="mb-4">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Site Settings</CardTitle>
              <Button size="sm" onClick={handleSaveSettings} disabled={saving}>
                <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save"}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Site Name</Label>
                  <Input value={settings?.siteName || ""} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Tagline</Label>
                  <Input value={settings?.tagline || ""} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} />
                </div>
              </div>
              <Separator />
              <h3 className="text-sm font-medium">Contact Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input value={settings?.email || ""} onChange={(e) => setSettings({ ...settings, email: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input value={settings?.phone || ""} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <Input value={settings?.address || ""} onChange={(e) => setSettings({ ...settings, address: e.target.value })} />
              </div>
              <Separator />
              <h3 className="text-sm font-medium">Social Links</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Instagram</Label>
                  <Input value={settings?.instagram || ""} onChange={(e) => setSettings({ ...settings, instagram: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>LinkedIn</Label>
                  <Input value={settings?.linkedin || ""} onChange={(e) => setSettings({ ...settings, linkedin: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Twitter</Label>
                  <Input value={settings?.twitter || ""} onChange={(e) => setSettings({ ...settings, twitter: e.target.value })} />
                </div>
              </div>
              <Separator />
              <h3 className="text-sm font-medium">SEO Defaults</h3>
              <div className="space-y-2">
                <Label>Default Meta Title</Label>
                <Input value={settings?.defaultMetaTitle || ""} onChange={(e) => setSettings({ ...settings, defaultMetaTitle: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Default Meta Description</Label>
                <Input value={settings?.defaultMetaDescription || ""} onChange={(e) => setSettings({ ...settings, defaultMetaDescription: e.target.value })} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>User Management</CardTitle>
              <Button size="sm" onClick={() => {
                setEditingUser(null);
                setUserForm({ name: "", email: "", role: "Editor", password: "", status: "Active" });
                setUserModal(true);
              }}>
                <Plus className="h-4 w-4" /> Add User
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell className="font-medium">{u.name}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          u.role === "Admin" ? "bg-purple-100 text-purple-800" :
                          u.role === "Editor" ? "bg-blue-100 text-blue-800" :
                          "bg-gray-100 text-gray-800"
                        }`}>{u.role}</span>
                      </TableCell>
                      <TableCell>
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          u.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}>{u.status}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" onClick={() => {
                            setEditingUser(u);
                            setUserForm({ name: u.name, email: u.email, role: u.role, password: "", status: u.status });
                            setUserModal(true);
                          }}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleUserDelete(u.id)} disabled={u.role === "Admin"}>
                            <Trash2 className="h-4 w-4 text-brand-danger" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Dialog open={userModal} onOpenChange={setUserModal}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingUser ? "Edit User" : "Add User"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select value={userForm.role} onValueChange={(v) => setUserForm({ ...userForm, role: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Editor">Editor</SelectItem>
                      <SelectItem value="Support">Support</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Password {editingUser && "(leave blank to keep current)"}</Label>
                  <Input type="password" value={userForm.password} onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} />
                </div>
                <div className="flex gap-4">
                  <Button onClick={handleUserSave}>{editingUser ? "Update" : "Create"}</Button>
                  <Button variant="outline" onClick={() => setUserModal(false)}>Cancel</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Notification Settings</CardTitle>
              <Button size="sm" onClick={handleSaveSettings} disabled={saving}>
                <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save"}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="font-medium">Enable Notifications</p>
                  <p className="text-sm text-muted-foreground">Master toggle for all notifications</p>
                </div>
                <Switch
                  checked={settings?.notificationsEnabled || false}
                  onCheckedChange={(v) => setSettings({ ...settings, notificationsEnabled: v })}
                />
              </div>
              <div className="space-y-3 pl-4">
                {[
                  { key: "notifyNewLead", label: "New Lead", desc: "When a new lead is submitted" },
                  { key: "notifyNewInquiry", label: "New Inquiry", desc: "When someone inquires about services" },
                  { key: "notifyContactForm", label: "Contact Form", desc: "When the contact form is submitted" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="text-sm font-medium">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch
                      checked={(settings as any)?.[item.key] || false}
                      onCheckedChange={(v) => setSettings({ ...settings, [item.key]: v })}
                    />
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <Label>Notification Email</Label>
                <Input
                  type="email"
                  value={settings?.notificationEmail || ""}
                  onChange={(e) => setSettings({ ...settings, notificationEmail: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
