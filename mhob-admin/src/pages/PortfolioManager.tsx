import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { Plus, Pencil, Trash2, Upload, X } from "lucide-react";

export default function PortfolioManager() {
  const [items, setItems] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    client: "",
    service: "",
    result: "",
    image: "",
    description: "",
    status: "Active",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const fetchItems = () => {
    api.portfolio
      .list()
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch portfolio:", err);
        setLoading(false);
      });
  };

  const fetchServices = () => {
    api.services
      .list()
      .then((data) => setServices(data.filter((s: any) => s.status === "Active")))
      .catch(() => {});
  };

  useEffect(() => {
    fetchItems();
    fetchServices();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({
      client: "",
      service: services.length > 0 ? services[0].name : "",
      result: "",
      image: "",
      description: "",
      status: "Active",
    });
    setImagePreview(null);
    setModalOpen(true);
  };

  const openEdit = (item: any) => {
    setEditing(item);
    setForm({
      client: item.client,
      service: item.service,
      result: item.result,
      image: item.image,
      description: item.description,
      status: item.status,
    });
    setImagePreview(item.image);
    setModalOpen(true);
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const result = await api.upload(file);
      setForm({ ...form, image: result.imageUrl });
      setImagePreview(result.imageUrl);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!form.client || !form.service) {
      alert("Client and service are required");
      return;
    }

    try {
      if (editing) {
        await api.portfolio.update(editing.id, form);
      } else {
        await api.portfolio.create(form);
      }
      setModalOpen(false);
      fetchItems();
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save portfolio item");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this portfolio item?")) return;
    try {
      await api.portfolio.delete(id);
      fetchItems();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete portfolio item");
    }
  };

  return (
    <div className="space-y-4 animate-fade-in-up">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Portfolio</CardTitle>
          <Button size="sm" onClick={openCreate}>
            <Plus className="h-4 w-4" /> New Item
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[200px] w-full" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">
              No portfolio items yet
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="group relative rounded-xl border bg-card overflow-hidden"
                >
                  <div className="relative aspect-video w-full bg-gradient-to-br from-brand-primary/10 to-brand-gold/10 overflow-hidden">
                    {item.image && (
                      <img
                        src={
                          item.image.startsWith("http")
                            ? item.image
                            : `http://localhost:3001${item.image}`
                        }
                        alt={item.client}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const img = e.target as HTMLImageElement;
                          img.style.display = "none";
                        }}
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {item.service}
                      </Badge>
                      <Badge
                        className={
                          item.status === "Active"
                            ? "bg-green-100 text-green-800 border-none"
                            : "bg-gray-100 text-gray-800 border-none"
                        }
                      >
                        {item.status}
                      </Badge>
                    </div>
                    <h3 className="mb-1 font-semibold">{item.client}</h3>
                    <p className="mb-2 line-clamp-2 text-sm text-muted-foreground">
                      {item.result}
                    </p>
                  </div>
                  <div className="absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button
                      variant="secondary"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => openEdit(item)}
                    >
                      <Pencil className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Portfolio Item" : "New Portfolio Item"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Client Name</Label>
              <Input
                value={form.client}
                onChange={(e) => setForm({ ...form, client: e.target.value })}
                placeholder="e.g., Lumina Beauty"
              />
            </div>

            <div className="space-y-2">
              <Label>Service</Label>
              <Select
                value={form.service}
                onValueChange={(v) => setForm({ ...form, service: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {services.length > 0 ? (
                    services.map((s: any) => (
                      <SelectItem key={s.id} value={s.name}>
                        {s.name}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="" disabled>No services available</SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Result/Achievement</Label>
              <Input
                value={form.result}
                onChange={(e) => setForm({ ...form, result: e.target.value })}
                placeholder="e.g., 3x increase in brand awareness"
              />
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Detailed description of the project..."
                className="min-h-[100px]"
              />
            </div>

            <div className="space-y-2">
              <Label>Project Image</Label>
              <div className="space-y-2">
                {imagePreview && (
                  <div className="relative rounded-lg border overflow-hidden">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full aspect-video object-cover"
                    />
                    <button
                      onClick={() => {
                        setForm({ ...form, image: "" });
                        setImagePreview(null);
                      }}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    disabled={uploading}
                    className="hidden"
                    id="image-input"
                  />
                  <label
                    htmlFor="image-input"
                    className="flex items-center gap-2 px-4 py-2 rounded-md border border-input bg-background hover:bg-accent cursor-pointer text-sm"
                  >
                    <Upload className="h-4 w-4" />
                    {uploading ? "Uploading..." : "Upload Image"}
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) => setForm({ ...form, status: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-4">
              <Button onClick={handleSave} disabled={uploading}>
                {editing ? "Update" : "Create"}
              </Button>
              <Button
                variant="outline"
                onClick={() => setModalOpen(false)}
                disabled={uploading}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
