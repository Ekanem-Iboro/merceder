import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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
import {
  Compass,
  Share2,
  PenTool,
  BarChart3,
  TrendingUp,
  Mail,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Compass, Share2, PenTool, BarChart3, TrendingUp, Mail,
};

export default function ServicesManager() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({
    name: "", icon: "Compass", description: "", features: [""],
    pricingNote: "", ctaLink: "/contact", status: "Active",
  });

  const fetchServices = () => {
    api.services.list().then((data) => {
      setServices(data);
      setLoading(false);
    });
  };

  useEffect(() => { fetchServices(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", icon: "Compass", description: "", features: [""], pricingNote: "", ctaLink: "/contact", status: "Active" });
    setModalOpen(true);
  };

  const openEdit = (svc: any) => {
    setEditing(svc);
    setForm({ name: svc.name, icon: svc.icon, description: svc.description, features: svc.features.length ? svc.features : [""], pricingNote: svc.pricingNote, ctaLink: svc.ctaLink, status: svc.status });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (editing) {
      await api.services.update(editing.id, form);
    } else {
      await api.services.create(form);
    }
    setModalOpen(false);
    fetchServices();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this service?")) return;
    await api.services.delete(id);
    fetchServices();
  };

  const handleToggleStatus = async (id: string, current: string) => {
    await api.services.update(id, { status: current === "Active" ? "Inactive" : "Active" });
    fetchServices();
  };

  return (
    <div className="space-y-4 animate-fade-in-up">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Services</CardTitle>
          <Button size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" /> Add Service
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-12 w-full" />)}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Pricing</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[120px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {services.map((svc) => {
                  const Icon = ICON_MAP[svc.icon] || Compass;
                  return (
                    <TableRow key={svc.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary/10">
                            <Icon className="h-4 w-4 text-brand-primary" />
                          </div>
                          <span className="font-medium">{svc.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[300px] truncate text-muted-foreground">
                        {svc.description}
                      </TableCell>
                      <TableCell className="text-sm">{svc.pricingNote}</TableCell>
                      <TableCell>
                        <Switch
                          checked={svc.status === "Active"}
                          onCheckedChange={() => handleToggleStatus(svc.id, svc.status)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" onClick={() => openEdit(svc)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(svc.id)}>
                            <Trash2 className="h-4 w-4 text-brand-danger" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Service" : "Add Service"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Service Name</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Icon</Label>
              <Select value={form.icon} onValueChange={(v) => setForm({ ...form, icon: v })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(ICON_MAP).map((key) => (
                    <SelectItem key={key} value={key}>{key}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Features</Label>
              {form.features.map((f, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    value={f}
                    onChange={(e) => {
                      const feats = [...form.features];
                      feats[i] = e.target.value;
                      setForm({ ...form, features: feats });
                    }}
                    placeholder="Feature"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setForm({ ...form, features: form.features.filter((_, j) => j !== i) })}
                    disabled={form.features.length <= 1}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setForm({ ...form, features: [...form.features, ""] })}
              >
                <Plus className="h-3 w-3" /> Add Feature
              </Button>
            </div>
            <div className="space-y-2">
              <Label>Pricing Note</Label>
              <Input value={form.pricingNote} onChange={(e) => setForm({ ...form, pricingNote: e.target.value })} />
            </div>
            <div className="flex gap-4">
              <Button onClick={handleSave}>{editing ? "Update" : "Create"}</Button>
              <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
