import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Save, Plus, X } from "lucide-react";

export default function ContentManagement() {
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.content.get().then((data) => {
      setContent(data);
      setLoading(false);
    });
  }, []);

  const updateSection = (section: string, data: any) => {
    setContent((prev: any) => ({ ...prev, [section]: data }));
  };

  const handleSave = async (section: string) => {
    setSaving(true);
    await api.content.updateSection(section, content[section]);
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-[200px] w-full" />)}
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up">
      <Tabs defaultValue="homepage">
        <TabsList className="mb-4">
          <TabsTrigger value="homepage">Homepage</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="training">Training</TabsTrigger>
          <TabsTrigger value="ecosystem">Ecosystem</TabsTrigger>
        </TabsList>

        <TabsContent value="homepage">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Homepage Content</CardTitle>
              <Button size="sm" onClick={() => handleSave("homepage")} disabled={saving}>
                <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save"}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Hero Headline</Label>
                <Input
                  value={content?.homepage?.heroHeadline || ""}
                  onChange={(e) => updateSection("homepage", { ...content.homepage, heroHeadline: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Hero Subtext</Label>
                <Textarea
                  value={content?.homepage?.heroSubtext || ""}
                  onChange={(e) => updateSection("homepage", { ...content.homepage, heroSubtext: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Primary CTA</Label>
                  <Input
                    value={content?.homepage?.ctaPrimary || ""}
                    onChange={(e) => updateSection("homepage", { ...content.homepage, ctaPrimary: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Secondary CTA</Label>
                  <Input
                    value={content?.homepage?.ctaSecondary || ""}
                    onChange={(e) => updateSection("homepage", { ...content.homepage, ctaSecondary: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={content?.homepage?.showTestimonials || false}
                  onCheckedChange={(v) => updateSection("homepage", { ...content.homepage, showTestimonials: v })}
                />
                <Label>Show Testimonials</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="about">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>About Page Content</CardTitle>
              <Button size="sm" onClick={() => handleSave("about")} disabled={saving}>
                <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save"}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Founder Name</Label>
                  <Input
                    value={content?.about?.founderName || ""}
                    onChange={(e) => updateSection("about", { ...content.about, founderName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Founder Title</Label>
                  <Input
                    value={content?.about?.founderTitle || ""}
                    onChange={(e) => updateSection("about", { ...content.about, founderTitle: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Founder Bio</Label>
                <Textarea
                  value={content?.about?.founderBio || ""}
                  onChange={(e) => updateSection("about", { ...content.about, founderBio: e.target.value })}
                  className="min-h-[120px]"
                />
              </div>
              <div className="space-y-2">
                <Label>Vision</Label>
                <Textarea
                  value={content?.about?.vision || ""}
                  onChange={(e) => updateSection("about", { ...content.about, vision: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Values</Label>
                {content?.about?.values?.map((v: any, i: number) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      value={v.title}
                      onChange={(e) => {
                        const vals = [...content.about.values];
                        vals[i] = { ...vals[i], title: e.target.value };
                        updateSection("about", { ...content.about, values: vals });
                      }}
                      placeholder="Title"
                    />
                    <Input
                      value={v.description}
                      onChange={(e) => {
                        const vals = [...content.about.values];
                        vals[i] = { ...vals[i], description: e.target.value };
                        updateSection("about", { ...content.about, values: vals });
                      }}
                      placeholder="Description"
                      className="flex-1"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="training">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>VA Training Content</CardTitle>
              <Button size="sm" onClick={() => handleSave("training")} disabled={saving}>
                <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save"}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Program Title</Label>
                <Input
                  value={content?.training?.title || ""}
                  onChange={(e) => updateSection("training", { ...content.training, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={content?.training?.description || ""}
                  onChange={(e) => updateSection("training", { ...content.training, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>CTA Text</Label>
                  <Input
                    value={content?.training?.ctaText || ""}
                    onChange={(e) => updateSection("training", { ...content.training, ctaText: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>CTA Link</Label>
                  <Input
                    value={content?.training?.ctaLink || ""}
                    onChange={(e) => updateSection("training", { ...content.training, ctaLink: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Modules</Label>
                {content?.training?.modules?.map((m: any, i: number) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      value={m.title}
                      onChange={(e) => {
                        const mods = [...content.training.modules];
                        mods[i] = { ...mods[i], title: e.target.value };
                        updateSection("training", { ...content.training, modules: mods });
                      }}
                      placeholder="Module title"
                    />
                    <Input
                      value={m.description}
                      onChange={(e) => {
                        const mods = [...content.training.modules];
                        mods[i] = { ...mods[i], description: e.target.value };
                        updateSection("training", { ...content.training, modules: mods });
                      }}
                      placeholder="Description"
                      className="flex-1"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ecosystem">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Brand Ecosystem</CardTitle>
              <Button size="sm" onClick={() => handleSave("ecosystem")} disabled={saving}>
                <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save"}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {content?.ecosystem?.brands?.map((b: any, i: number) => (
                <div key={i} className="rounded-lg border p-4">
                  <div className="grid gap-3">
                    <Input
                      value={b.name}
                      onChange={(e) => {
                        const brands = [...content.ecosystem.brands];
                        brands[i] = { ...brands[i], name: e.target.value };
                        updateSection("ecosystem", { ...content.ecosystem, brands });
                      }}
                      placeholder="Brand name"
                    />
                    <Input
                      value={b.tagline}
                      onChange={(e) => {
                        const brands = [...content.ecosystem.brands];
                        brands[i] = { ...brands[i], tagline: e.target.value };
                        updateSection("ecosystem", { ...content.ecosystem, brands });
                      }}
                      placeholder="Tagline"
                    />
                    <Textarea
                      value={b.description}
                      onChange={(e) => {
                        const brands = [...content.ecosystem.brands];
                        brands[i] = { ...brands[i], description: e.target.value };
                        updateSection("ecosystem", { ...content.ecosystem, brands });
                      }}
                      placeholder="Description"
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
